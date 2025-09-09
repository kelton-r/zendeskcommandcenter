export type InvokePayload = {
	tool: "zendesk" | "mixpanel" | "openai" | "requesterFixer" | "custom";
	action: string;
	input: unknown;
};

export async function invokeTool(payload: InvokePayload) {
	const res = await fetch("/api/tool", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (!res.ok) throw new Error(`Tool invoke failed: ${res.status}`);
	return (await res.json()) as unknown;
}
