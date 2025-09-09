import { z } from "zod";
import type { ToolAdapter } from "@zdcc/orchestrator";

// Schemas
export const ticketsSearchInput = z.object({
	query: z.string().optional(),
	statuses: z.array(z.string()).optional(),
	pageSize: z.number().int().positive().max(100).default(25),
	page: z.number().int().nonnegative().default(0),
});

export const updateRequesterInput = z.object({
	ticketId: z.number().int().positive(),
	requesterEmail: z.string().email(),
	dryRun: z.boolean().default(true),
});

export const addTagsInput = z.object({
	ticketId: z.number().int().positive(),
	tags: z.array(z.string()).min(1),
});

export const internalNoteInput = z.object({
	ticketId: z.number().int().positive(),
	body: z.string().min(1),
});

export type TicketsSearchInput = z.infer<typeof ticketsSearchInput>;
export type UpdateRequesterInput = z.infer<typeof updateRequesterInput>;
export type AddTagsInput = z.infer<typeof addTagsInput>;
export type InternalNoteInput = z.infer<typeof internalNoteInput>;

export const adapter: ToolAdapter = {
	async execute(action, input, ctx) {
		switch (action) {
			case "tickets.search": {
				const parsed = ticketsSearchInput.parse(input);
				return { candidates: [], meta: { parsed, stub: true, requestId: ctx.requestId } };
			}
			case "tickets.updateRequester": {
				const parsed = updateRequesterInput.parse(input);
				return { changed: parsed.dryRun ? false : true, meta: { parsed, stub: true } };
			}
			case "tags.add": {
				const parsed = addTagsInput.parse(input);
				return { ok: true, meta: { parsed, stub: true } };
			}
			case "internalNote.post": {
				const parsed = internalNoteInput.parse(input);
				return { ok: true, meta: { parsed, stub: true } };
			}
			default:
				throw new Error(`Unknown zendesk action: ${action}`);
		}
	},
};

export default adapter;
