import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const stats = [
	{ value: '24/7', label: 'Operational support' },
	{ value: '99.9%', label: 'Platform uptime' },
	{ value: '3x', label: 'Faster delivery cycles' },
]

function Hero() {
	return (
		<section
			id="home"
			className="mx-auto flex min-h-[calc(100dvh-4.5rem)] max-w-6xl items-center px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
		>
			<div className="grid w-full items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
				<div>
					<span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100">
						Zyro Tech
					</span>
					<h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-5xl xl:text-6xl">
						Build sharp digital experiences that move at the speed of your ideas.
					</h1>
					<p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
						Zyro Tech creates focused product experiences, dependable systems, and clean interfaces for teams that want modern software without the noise.
					</p>

					<div className="mt-6 flex flex-col gap-4 sm:flex-row">
						<Button
							render={<Link to="/login" />}
							className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300 font-bold px-6 py-3 h-auto cursor-pointer"
						>
							Start a project
						</Button>
						<Button
							render={<a href="#about" />}
							variant="outline"
							className="rounded-full border-white/15 bg-white/5 text-white hover:border-white/30 hover:bg-white/10 font-bold px-6 py-3 h-auto cursor-pointer"
						>
							Learn more
						</Button>
					</div>

					<div className="mt-6 grid gap-3 sm:grid-cols-3">
						{stats.map((item) => (
							<div
								key={item.label}
								className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-slate-950/20 backdrop-blur"
							>
								<p className="font-['Space_Grotesk'] text-xl font-bold text-white sm:text-2xl">{item.value}</p>
								<p className="mt-2 text-sm text-slate-300">{item.label}</p>
							</div>
						))}
					</div>
				</div>

				<div className="relative">
					<div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rounded-[2rem] bg-cyan-400/20 blur-3xl" />
					<div className="rounded-[2rem] border border-white/10 bg-slate-950/75 p-4 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl sm:p-5 lg:p-5">
						<div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-4 sm:p-5">
							<div className="flex items-center justify-between border-b border-white/10 pb-4">
								<div>
									<p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Launch panel</p>
									<h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold text-white">Zyro Tech</h2>
								</div>
								<span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
									Online
								</span>
							</div>

							<div className="mt-4 space-y-3">
								{[
									'Product pages with strong conversion focus',
									'Fast-loading interfaces for every screen size',
									'Reliable layouts ready for launch and iteration',
								].map((line) => (
									<div key={line} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
										<span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
										<p className="text-sm leading-6 text-slate-200">{line}</p>
									</div>
								))}
							</div>

							<div className="mt-4 grid gap-3 sm:grid-cols-2">
								<div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
									<p className="text-xs uppercase tracking-[0.28em] text-cyan-100/70">Ready in</p>
									<p className="mt-2 font-['Space_Grotesk'] text-3xl font-bold text-white">2 weeks</p>
								</div>
								<div className="rounded-2xl border border-white/10 bg-white/5 p-4">
									<p className="text-xs uppercase tracking-[0.28em] text-slate-300">Best for</p>
									<p className="mt-2 font-['Space_Grotesk'] text-3xl font-bold text-white">Modern brands</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Hero
