import { NextRequest } from "next/server";
import { Orchestrator } from "@zdcc/orchestrator";
import zendeskAdapter from "@zdcc/adapter-zendesk";
import mixpanelAdapter from "@zdcc/adapter-mixpanel-mcp";
import openaiAdapter from "@zdcc/adapter-openai";
import requesterFixerAdapter from "@zdcc/adapter-zd-requester-fixer";

export async function POST(req: NextRequest) {
	const body = await req.json();
	const orchestrator = new Orchestrator();
	orchestrator.register("zendesk", zendeskAdapter as any);
	orchestrator.register("mixpanel", mixpanelAdapter as any);
	orchestrator.register("openai", openaiAdapter as any);
	orchestrator.register("requesterFixer", requesterFixerAdapter as any);

	const ctrl = new AbortController();
	const res = await orchestrator.invoke(body.tool, body.action, body.input, {
		requestId: crypto.randomUUID(),
		abortSignal: ctrl.signal,
	});
	return new Response(JSON.stringify(res), {
		status: 200,
		headers: { "content-type": "application/json" },
	});
}
