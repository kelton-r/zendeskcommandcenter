import { z } from "zod";
import type { ToolAdapter } from "@zdcc/orchestrator";

const chatInput = z.object({
	model: z.string().min(1).default("gpt-4o-mini"),
	messages: z
		.array(z.object({ role: z.enum(["system", "user", "assistant"]), content: z.string() }))
		.min(1),
	functions: z
		.array(
			z.object({
				name: z.string(),
				description: z.string().optional(),
				parameters: z.any().optional(),
			}),
		)
		.optional(),
	temperature: z.number().min(0).max(2).optional(),
});

export type ChatInput = z.infer<typeof chatInput>;

export const adapter: ToolAdapter = {
	async execute(action, input, ctx) {
		switch (action) {
			case "chat.completions": {
				const parsed = chatInput.parse(input);
				return { choices: [], meta: { parsed, stub: true, requestId: ctx.requestId } };
			}
			default:
				throw new Error(`Unknown openai action: ${action}`);
		}
	},
};

export default adapter;
