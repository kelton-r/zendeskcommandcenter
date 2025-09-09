"use client";
import { AnimatePresence, motion } from "framer-motion";

export function ConfirmModal({
	open,
	onClose,
	onConfirm,
	planned,
	noteTemplate,
}: {
	open: boolean;
	onClose: () => void;
	onConfirm: () => Promise<void> | void;
	planned: unknown;
	noteTemplate: string;
}) {
	return (
		<AnimatePresence>
			{open && (
				<motion.div
					className="fixed inset-0 z-50 bg-black/40"
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					onClick={onClose}
				>
					<motion.div
						initial={{ y: 20, opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						exit={{ y: 10, opacity: 0 }}
						transition={{ type: "spring", stiffness: 400, damping: 30 }}
						className="mx-auto mt-24 w-[min(720px,92vw)] rounded-xl bg-white p-4 shadow-2xl ring-1 ring-black/5 dark:bg-zinc-900"
						onClick={(e) => e.stopPropagation()}
					>
						<h2 className="text-base font-semibold">Confirm Apply</h2>
						<p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
							Review the planned changes, then confirm to apply live.
						</p>
						<div className="mt-3 rounded-md border border-zinc-200 bg-zinc-50 p-2 text-xs dark:border-zinc-800 dark:bg-zinc-900/50">
							<div className="mb-1 font-medium text-zinc-700 dark:text-zinc-300">
								Internal note template
							</div>
							<pre className="max-h-28 overflow-auto whitespace-pre-wrap break-words text-[11px] text-zinc-700 dark:text-zinc-300">
								{noteTemplate}
							</pre>
						</div>
						<div className="mt-3 rounded-md bg-zinc-950 p-2 text-xs text-zinc-100">
							<pre className="max-h-64 overflow-auto">{JSON.stringify(planned, null, 2)}</pre>
						</div>
						<div className="mt-4 flex justify-end gap-2">
							<button
								onClick={onClose}
								className="rounded-md bg-zinc-200 px-3 py-2 text-sm dark:bg-zinc-800"
							>
								Cancel
							</button>
							<button
								onClick={() => void onConfirm()}
								className="rounded-md bg-green-600 px-3 py-2 text-sm text-white"
							>
								Apply
							</button>
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
