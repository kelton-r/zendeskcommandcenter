"use client";

export type Candidate = {
	id: number;
	status?: string;
	currentRequester?: string;
	parsedEmail?: string;
	previewNote?: string;
};

export function DiffTable({ rows }: { rows: Candidate[] }) {
	if (!rows?.length) return <div className="text-sm text-zinc-500">No candidates</div>;
	return (
		<div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
			<table className="w-full text-left text-sm">
				<thead className="bg-zinc-50 text-zinc-600 dark:bg-zinc-900/60 dark:text-zinc-400">
					<tr>
						<th className="px-3 py-2">Ticket</th>
						<th className="px-3 py-2">Status</th>
						<th className="px-3 py-2">Current</th>
						<th className="px-3 py-2">Proposed</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((r) => (
						<tr key={r.id} className="border-t border-zinc-200 dark:border-zinc-800">
							<td className="px-3 py-2">#{r.id}</td>
							<td className="px-3 py-2">{r.status ?? ""}</td>
							<td className="px-3 py-2 text-zinc-500">
								{r.currentRequester ?? "donotreply@rapsodo.com"}
							</td>
							<td className="px-3 py-2">
								<span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
									{r.parsedEmail ?? "(parsed@example.com)"}
								</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
