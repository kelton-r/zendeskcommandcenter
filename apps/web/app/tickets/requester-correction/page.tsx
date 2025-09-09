"use client";
import { useState } from "react";
import { searchCandidates, dryRun, liveRun } from "../../../lib/api/requesterFixer";
import { DiffTable } from "../../../components/requester-fixer/DiffTable";
import { ConfirmModal } from "../../../components/requester-fixer/ConfirmModal";

export default function RequesterCorrectionPage() {
	const [candidates, setCandidates] = useState<any[]>([]);
	const [loading, setLoading] = useState(false);
	const [dry, setDry] = useState<any>(null);
	const [applied, setApplied] = useState<any>(null);
	const [noteTemplate, setNoteTemplate] = useState("Requester corrected via app. RunID: {runId}");
	const [confirmOpen, setConfirmOpen] = useState(false);

	return (
		<div className="mx-auto max-w-5xl p-6">
			<h1 className="text-xl font-semibold">Requester Fixer</h1>
			<p className="mt-1 text-sm text-zinc-500">
				Find and correct tickets created by donotreply by parsing the true requester.
			</p>
			<div className="mt-4 flex flex-wrap items-center gap-2">
				<button
					onClick={async () => {
						setLoading(true);
						try {
							const res = await searchCandidates({ pageSize: 25, limit: 100 });
							// @ts-expect-error stub shape
							setCandidates(res.candidates ?? []);
						} finally {
							setLoading(false);
						}
					}}
					className="rounded-md bg-zinc-900 px-3 py-2 text-white disabled:opacity-50"
					disabled={loading}
				>
					Search Candidates
				</button>
				<input
					value={noteTemplate}
					onChange={(e) => setNoteTemplate(e.target.value)}
					className="min-w-[320px] flex-1 rounded-md bg-zinc-100 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[--accent] dark:bg-zinc-800"
					placeholder="Internal note template"
				/>
				<button
					onClick={async () => {
						setLoading(true);
						try {
							const res = await dryRun({
								limit: 25,
								tags: ["requester_corrected", "source_in_app"],
								noteTemplate,
							});
							setDry(res);
							setConfirmOpen(true);
						} finally {
							setLoading(false);
						}
					}}
					className="rounded-md bg-amber-600 px-3 py-2 text-white disabled:opacity-50"
					disabled={loading}
				>
					Dry Run
				</button>
				<button
					onClick={() => setConfirmOpen(true)}
					className="rounded-md bg-green-600 px-3 py-2 text-white disabled:opacity-50"
					disabled={loading || !dry}
				>
					Apply Live
				</button>
			</div>
			<div className="mt-6 grid grid-cols-2 gap-6">
				<div>
					<h2 className="mb-2 font-medium">Candidates</h2>
					<DiffTable rows={candidates as any} />
				</div>
				<div>
					<h2 className="mb-2 font-medium">Dry Run / Applied</h2>
					<pre className="max-h-80 overflow-auto rounded-md bg-zinc-950 p-3 text-xs text-zinc-100">
						{JSON.stringify({ dry, applied }, null, 2)}
					</pre>
				</div>
			</div>
			<ConfirmModal
				open={confirmOpen}
				onClose={() => setConfirmOpen(false)}
				noteTemplate={noteTemplate}
				planned={dry}
				onConfirm={async () => {
					setConfirmOpen(false);
					setLoading(true);
					try {
						const res = await liveRun({
							limit: 10,
							tags: ["requester_corrected", "source_in_app"],
							noteTemplate,
						});
						setApplied(res);
					} finally {
						setLoading(false);
					}
				}}
			/>
		</div>
	);
}
