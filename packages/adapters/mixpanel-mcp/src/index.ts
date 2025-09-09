import { z } from "zod";
import type { ToolAdapter } from "@zdcc/orchestrator";

const eventsQueryInput = z.object({
	projectId: z.string().min(1),
	event: z.string().min(1),
	from: z.string().min(1),
	to: z.string().min(1),
	where: z.string().optional(),
});

const retentionCohortInput = z.object({
	projectId: z.string().min(1),
	cohortId: z.string().min(1),
	from: z.string().min(1),
	to: z.string().min(1),
});

const funnelsRunInput = z.object({
	projectId: z.string().min(1),
	funnelId: z.string().min(1),
	from: z.string().min(1),
	to: z.string().min(1),
});

export type EventsQueryInput = z.infer<typeof eventsQueryInput>;
export type RetentionCohortInput = z.infer<typeof retentionCohortInput>;
export type FunnelsRunInput = z.infer<typeof funnelsRunInput>;

export const adapter: ToolAdapter = {
	async execute(action, input, ctx) {
		switch (action) {
			case "events.query": {
				const parsed = eventsQueryInput.parse(input);
				return { rows: [], meta: { parsed, stub: true, requestId: ctx.requestId } };
			}
			case "retention.cohort": {
				const parsed = retentionCohortInput.parse(input);
				return { retention: [], meta: { parsed, stub: true } };
			}
			case "funnels.run": {
				const parsed = funnelsRunInput.parse(input);
				return { steps: [], meta: { parsed, stub: true } };
			}
			default:
				throw new Error(`Unknown mixpanel-mcp action: ${action}`);
		}
	},
};

export default adapter;
