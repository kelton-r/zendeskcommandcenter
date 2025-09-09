import { z } from "zod";
import type { ToolAdapter } from "@zdcc/orchestrator";

const searchCandidatesInput = z.object({
	statuses: z.array(z.enum(["new", "open", "pending", "on-hold"]).optional()).optional(),
	pageSize: z.number().int().positive().max(100).default(50),
	limit: z.number().int().positive().max(1000).default(200),
});

const dryRunInput = z.object({
	limit: z.number().int().positive().max(500).default(100),
	tags: z.array(z.string()).default(["requester_corrected", "source_in_app"]),
	noteTemplate: z.string().optional(),
});

const liveRunInput = z.object({
	limit: z.number().int().positive().max(200).default(50),
	tags: z.array(z.string()).default(["requester_corrected", "source_in_app"]),
	noteTemplate: z.string().optional(),
});

export type SearchCandidatesInput = z.infer<typeof searchCandidatesInput>;
export type DryRunInput = z.infer<typeof dryRunInput>;
export type LiveRunInput = z.infer<typeof liveRunInput>;

export const adapter: ToolAdapter = {
	async execute(action, input, ctx) {
		switch (action) {
			case "searchCandidates": {
				const parsed = searchCandidatesInput.parse(input);
				return { tickets: [], meta: { parsed, stub: true, requestId: ctx.requestId } };
			}
			case "dryRun": {
				const parsed = dryRunInput.parse(input);
				return { planned: [], meta: { parsed, stub: true } };
			}
			case "liveRun": {
				const parsed = liveRunInput.parse(input);
				return { applied: [], meta: { parsed, stub: true } };
			}
			default:
				throw new Error(`Unknown requesterFixer action: ${action}`);
		}
	},
};

export default adapter;
