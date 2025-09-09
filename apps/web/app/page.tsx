import Image from "next/image";
import { CommandPalette } from "../components/CommandPalette";
import { AIBar } from "../components/AIBar";
import { ToolRunPanel } from "../components/ToolRunPanel";

export default function Home() {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center p-12">
			<div className="text-center">
				<h1 className="text-2xl font-semibold">Zendesk Command Center</h1>
				<p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
					Press ⌘K to open Command Palette
				</p>
			</div>
			<div className="mt-10 grid grid-cols-2 gap-6">
				<div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
					<h2 className="mb-2 font-medium">Status</h2>
					<div className="text-sm text-zinc-600 dark:text-zinc-400">
						Adapters and Orchestrator are wired. Try the AI Bar below.
					</div>
				</div>
				<div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
					<h2 className="mb-2 font-medium">Quick Links</h2>
					<ul className="list-inside list-disc text-sm text-zinc-600 dark:text-zinc-400">
						<li>
							<a className="text-blue-600 hover:underline" href="/tickets/requester-correction">
								Requester Fixer
							</a>
						</li>
						<li>Analytics Board (coming soon)</li>
					</ul>
				</div>
			</div>
			<CommandPalette />
			<AIBar />
			<ToolRunPanel />
		</main>
	);
}
