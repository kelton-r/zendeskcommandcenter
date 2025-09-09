import { invokeTool } from "./tool";

export async function searchCandidates(params: {
	statuses?: string[];
	pageSize?: number;
	limit?: number;
}) {
	return invokeTool({ tool: "requesterFixer", action: "searchCandidates", input: params });
}

export async function dryRun(params: { limit?: number; tags?: string[]; noteTemplate?: string }) {
	return invokeTool({ tool: "requesterFixer", action: "dryRun", input: params });
}

export async function liveRun(params: { limit?: number; tags?: string[]; noteTemplate?: string }) {
	return invokeTool({ tool: "requesterFixer", action: "liveRun", input: params });
}
