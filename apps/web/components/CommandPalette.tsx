"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CommandPalette() {
	const [open, setOpen] = useState(false);
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setOpen((v) => !v);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	return (
		<>
			<AnimatePresence>
				{open && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="fixed inset-0 z-50 bg-black/40"
						onClick={() => setOpen(false)}
					>
						<motion.div
							initial={{ y: 20, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							exit={{ y: 10, opacity: 0 }}
							transition={{ type: "spring", stiffness: 400, damping: 30 }}
							className="mx-auto mt-24 w-full max-w-xl rounded-xl bg-white p-4 shadow-2xl ring-1 ring-black/5 dark:bg-zinc-900"
							onClick={(e) => e.stopPropagation()}
						>
							<input
								placeholder="Ask or search (⌘K)"
								className="w-full rounded-md bg-zinc-100 px-3 py-2 outline-none focus:ring-2 focus:ring-[--accent] dark:bg-zinc-800"
							/>
							<div className="mt-3 text-xs text-zinc-500">Type to search actions and tools…</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
