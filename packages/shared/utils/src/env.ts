import { z } from "zod";

const envSchema = z.object({
	ZENDESK_API_TOKEN: z.string().min(10),
	ZENDESK_EMAIL: z.string().email(),
	ZENDESK_DOMAIN: z.string().min(1),
	OPENAI_API_KEY: z.string().startsWith("sk-"),
	OPENAI_RESPONSES_SCHEMA_PATH: z.string().min(1),
	MIXPANEL_SERVICE_USER: z.string().min(1),
	MIXPANEL_SERVICE_SECRET: z.string().min(1),
	MIXPANEL_PROJECT_ID: z.string().min(1),
	MIXPANEL_API_SECRET: z.string().min(1),
	MIXPANEL_PROJECT_TOKEN: z.string().min(1),
});

export type AppEnv = z.infer<typeof envSchema>;

export function getEnv(): AppEnv {
	const parsed = envSchema.safeParse(process.env);
	if (!parsed.success) {
		const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(", ");
		throw new Error(`Invalid environment: ${issues}`);
	}
	return parsed.data;
}
