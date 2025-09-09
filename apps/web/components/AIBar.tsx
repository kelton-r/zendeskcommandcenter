"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { invokeTool } from "../lib/api/tool";

export function AIBar() {
	const [prompt, setPrompt] = useState("");
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState<unknown>(null);
	return (
		<div className="fixed bottom-6 left-1/2 z-40 w-[min(720px,92vw)] -translate-x-1/2">
			<motion.div
				initial={{ y: 20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				className="rounded-2xl border border-zinc-200 bg-white/80 p-2 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80"
			>
				<div className="flex items-center gap-2">
					<div className="text-xs text-zinc-500">AI</div>
					<input
						value={prompt}
						onChange={(e) => setPrompt(e.target.value)}
						placeholder="Ask anything…"
						className="flex-1 rounded-md bg-zinc-100 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[--accent] dark:bg-zinc-800"
					/>
					<button
						onClick={async () => {
							setLoading(true);
							try {
								const res = await invokeTool({
									tool: "openai",
									action: "chat.completions",
									input: { messages: [{ role: "user", content: prompt }] },
								});
								setResult(res);
							} finally {
								setLoading(false);
							}
						}}
						className="rounded-md bg-[--accent] px-3 py-2 text-sm text-white disabled:opacity-50"
						disabled={loading || !prompt.trim()}
					>
						Run
					</button>
				</div>
				{result && (
					<pre className="mt-2 max-h-56 overflow-auto rounded-md bg-zinc-950 p-2 text-xs text-zinc-100">
						{JSON.stringify(result, null, 2)}
					</pre>
				)}
			</motion.div>
		</div>
	);
}
