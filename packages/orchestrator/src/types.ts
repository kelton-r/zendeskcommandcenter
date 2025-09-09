export type ToolName = "zendesk" | "mixpanel" | "openai" | "requesterFixer" | "custom";

export interface ToolInvocation<I = unknown, O = unknown> {
	id: string;
	tool: ToolName;
	action: string;
	input: I;
	output?: O;
	status: "queued" | "running" | "succeeded" | "failed";
	startedAt?: string;
	finishedAt?: string;
	logs?: string[];
	error?: { code: string; message: string; retryable: boolean };
	meta?: Record<string, unknown>;
}

export interface ToolContext {
	requestId: string;
	traceId?: string;
	abortSignal?: AbortSignal;
}

export interface ToolAdapter {
	execute: (action: string, input: unknown, ctx: ToolContext) => Promise<unknown>;
}
