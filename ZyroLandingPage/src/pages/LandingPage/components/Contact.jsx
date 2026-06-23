import { Button } from '@/components/ui/button'

function Contact() {
	return (
		<section id="contact" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
			<div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
				<div>
					<p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Contact</p>
					<h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
						Tell us what you are building, and we will shape the next step.
					</h2>
					<p className="mt-5 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
						Use the form to share your project goals, timeline, or the kind of landing page experience you want for Zyro Tech.
					</p>

					<div className="mt-8 space-y-4 text-sm text-slate-300">
						<p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
							Email: hello@zyrotech.com
						</p>
						<p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
							Response time: within 1 business day
						</p>
					</div>
				</div>

				<form className="rounded-[1.75rem] border border-white/10 bg-slate-950/75 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl sm:p-8">
					<div className="grid gap-4 sm:grid-cols-2">
						<label className="space-y-2 text-sm font-medium text-slate-200">
							<span>Name</span>
							<input
								type="text"
								placeholder="Your name"
								className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:bg-white/10"
							/>
						</label>
						<label className="space-y-2 text-sm font-medium text-slate-200">
							<span>Email</span>
							<input
								type="email"
								placeholder="you@example.com"
								className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:bg-white/10"
							/>
						</label>
					</div>

					<label className="mt-4 block space-y-2 text-sm font-medium text-slate-200">
						<span>Project details</span>
						<textarea
							rows="5"
							placeholder="Tell us about your launch, product, or campaign goals"
							className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:bg-white/10"
						/>
					</label>

					<Button
						type="submit"
						className="mt-6 w-full rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300 font-bold px-6 py-3 h-auto cursor-pointer"
					>
						Send message
					</Button>
				</form>
			</div>
		</section>
	)
}

export default Contact
