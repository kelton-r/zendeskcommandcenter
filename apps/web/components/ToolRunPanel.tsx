"use client";
import { useState } from "react";

export function ToolRunPanel() {
	const [logs] = useState<string[]>([]);
	return (
		<div className="fixed right-4 top-20 z-30 w-80 rounded-xl border border-zinc-200 bg-white p-3 text-sm shadow-md dark:border-zinc-800 dark:bg-zinc-900">
			<div className="mb-2 font-medium">Tool Run</div>
			<div className="max-h-60 overflow-auto text-xs text-zinc-600 dark:text-zinc-400">
				{logs.length === 0 ? (
					<div className="italic">No runs yet</div>
				) : (
					logs.map((l, i) => <div key={i}>{l}</div>)
				)}
			</div>
		</div>
	);
}
