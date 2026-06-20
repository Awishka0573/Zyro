import { Link } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'

const metrics = [
	{ label: 'Active projects', value: '12' },
	{ label: 'Tasks in progress', value: '34' },
	{ label: 'Launches this month', value: '5' },
	{ label: 'Client satisfaction', value: '98%' },
]

const workItems = [
	{
		title: 'Brand refresh for Zyro Tech',
		status: 'In review',
		detail: 'Homepage, dashboard shell, and conversion flow updates',
	},
	{
		title: 'Landing page launch prep',
		status: 'On track',
		detail: 'Final content pass and responsive QA',
	},
	{
		title: 'Analytics integration',
		status: 'Queued',
		detail: 'Event tracking and reporting setup',
	},
]

function Dashboard() {
	return (
		<div className="min-h-screen bg-slate-950 text-slate-100">
			<div className="mx-auto grid min-h-screen max-w-[1600px] lg:grid-cols-[280px_1fr]">
				<Sidebar />

				<div className="flex min-w-0 flex-col">
					<Header />

					<main className="flex-1 space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
						<section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl lg:p-8">
							<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
								<div>
									<p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Dashboard</p>
									<h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Welcome back to Zyro Tech</h1>
									<p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
										This is the first pass of your dashboard area. It gives you a clean base to redesign later without changing the route or app structure.
									</p>
								</div>

								<Link
									to="/"
									className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
								>
									Back to site
									</Link>
							</div>
						</section>

						<section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
							{metrics.map((metric) => (
								<article
									key={metric.label}
									className="rounded-[1.5rem] border border-white/10 bg-slate-900/80 p-5 shadow-lg shadow-slate-950/20"
								>
									<p className="text-sm text-slate-400">{metric.label}</p>
									<p className="mt-3 text-3xl font-bold text-white">{metric.value}</p>
								</article>
							))}
						</section>

						<section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
							<article className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
								<div className="flex items-center justify-between">
									<div>
										<p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Work queue</p>
										<h2 className="mt-2 text-2xl font-bold text-white">Current priorities</h2>
									</div>
									<span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
										Live
									</span>
								</div>

								<div className="mt-6 space-y-4">
									{workItems.map((item) => (
										<div key={item.title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
											<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
												<div>
													<h3 className="text-lg font-semibold text-white">{item.title}</h3>
													<p className="mt-2 text-sm leading-6 text-slate-300">{item.detail}</p>
												</div>
												<span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">
													{item.status}
												</span>
											</div>
										</div>
									))}
								</div>
							</article>

							<article className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/20">
								<p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Notes</p>
								<h2 className="mt-2 text-2xl font-bold text-white">Redesign later</h2>
								<p className="mt-4 text-sm leading-7 text-slate-300">
									This dashboard is intentionally simple. You can replace these cards with charts, tables, activity feeds, or workflow controls after the redesign.
								</p>

								<div className="mt-6 space-y-3">
									{['Keep the route stable', 'Swap sections without rewriting the app', 'Add auth and data later'].map((note) => (
										<div key={note} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
											{note}
										</div>
									))}
								</div>
							</article>
						</section>
					</main>
				</div>
			</div>
		</div>
	)
}

export default Dashboard
