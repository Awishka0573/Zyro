import { Link } from 'react-router-dom'

const items = ['Overview', 'Projects', 'Messages', 'Settings']

function Sidebar() {
	return (
		<aside className="border-b border-white/10 bg-slate-950/90 px-4 py-6 lg:min-h-screen lg:border-b-0 lg:border-r lg:px-6">
			<Link to="/" className="flex items-center gap-3">
				<span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-bold text-cyan-100">
					ZT
				</span>
				<div>
					<p className="text-lg font-bold text-white">Zyro Tech</p>
					<p className="text-xs uppercase tracking-[0.28em] text-slate-400">Dashboard</p>
				</div>
		</Link>

			<nav className="mt-8 space-y-2">
				{items.map((item, index) => (
					<button
						key={item}
						type="button"
						className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition ${
							index === 0
								? 'border-cyan-400/30 bg-cyan-400/10 text-white'
								: 'border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:bg-white/8'
						}`}
					>
						<span>{item}</span>
						<span className="text-xs uppercase tracking-[0.2em] text-slate-500">{index + 1}</span>
					</button>
				))}
			</nav>
		</aside>
	)
}

export default Sidebar
