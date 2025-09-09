import { randomUUID } from "node:crypto";
import type { ToolAdapter, ToolContext, ToolInvocation, ToolName } from "./types";

export interface OrchestratorOptions {
	maxRetries?: number;
	initialBackoffMs?: number;
	maxBackoffMs?: number;
	logger?: (level: "info" | "error" | "warn", message: string, meta?: unknown) => void;
}

export class Orchestrator {
	private adapters: Map<ToolName, ToolAdapter> = new Map();
	private options: Required<OrchestratorOptions>;

	constructor(options?: OrchestratorOptions) {
		this.options = {
			maxRetries: options?.maxRetries ?? 3,
			initialBackoffMs: options?.initialBackoffMs ?? 250,
			maxBackoffMs: options?.maxBackoffMs ?? 4000,
			logger: options?.logger ?? (() => {}),
		};
	}

	register(tool: ToolName, adapter: ToolAdapter) {
		this.adapters.set(tool, adapter);
	}

	async invoke<I, O>(
		tool: ToolName,
		action: string,
		input: I,
		ctx: ToolContext,
	): Promise<ToolInvocation<I, O>> {
		const adapter = this.adapters.get(tool);
		if (!adapter) throw new Error(`Adapter not registered for tool: ${tool}`);

		const invocation: ToolInvocation<I, O> = {
			id: randomUUID(),
			tool,
			action,
			input,
			status: "queued",
			startedAt: new Date().toISOString(),
			logs: [],
		};

		invocation.status = "running";
		const { maxRetries, initialBackoffMs, maxBackoffMs } = this.options;
		let attempt = 0;
		let backoff = initialBackoffMs;
		while (attempt <= maxRetries) {
			try {
				// Respect cancellation
				if (ctx.abortSignal?.aborted) throw new AbortError("Operation aborted");
				const output = (await adapter.execute(action, input, ctx)) as O;
				invocation.output = output;
				invocation.status = "succeeded";
				return invocation;
			} catch (err) {
				const error = normalizeError(err);
				invocation.logs?.push(`attempt ${attempt + 1} failed: ${error.message}`);
				this.options.logger("error", `orchestrator invoke failed`, {
					tool,
					action,
					attempt: attempt + 1,
					error,
				});
				if (!error.retryable || attempt === maxRetries) {
					invocation.status = "failed";
					invocation.error = error;
					return invocation;
				}
				// jittered exponential backoff
				const jitter = Math.floor(Math.random() * 100);
				const delay = Math.min(backoff + jitter, maxBackoffMs);
				await sleep(delay, ctx.abortSignal);
				backoff = Math.min(backoff * 2, maxBackoffMs);
				attempt += 1;
			}
		}
		invocation.status = "failed";
		invocation.error = { code: "unknown", message: "Exhausted retries", retryable: false };
		return invocation;
	}
}

class AbortError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "AbortError";
	}
}

function normalizeError(err: unknown): { code: string; message: string; retryable: boolean } {
	if (err instanceof AbortError) return { code: "aborted", message: err.message, retryable: false };
	if (err instanceof Error)
		return { code: err.name || "error", message: err.message, retryable: isRetryable(err) };
	return { code: "error", message: String(err), retryable: false };
}

function isRetryable(err: Error): boolean {
	const msg = err.message.toLowerCase();
	return (
		msg.includes("timeout") ||
		msg.includes("rate limit") ||
		msg.includes("429") ||
		msg.includes("econnreset")
	);
}

async function sleep(ms: number, signal?: AbortSignal) {
	if (!signal) return new Promise((r) => setTimeout(r, ms));
	return new Promise<void>((resolve, reject) => {
		const t = setTimeout(() => {
			cleanup();
			resolve();
		}, ms);
		const onAbort = () => {
			cleanup();
			reject(new AbortError("Sleep aborted"));
		};
		const cleanup = () => {
			clearTimeout(t);
			signal.removeEventListener("abort", onAbort);
		};
		signal.addEventListener("abort", onAbort);
	});
}
