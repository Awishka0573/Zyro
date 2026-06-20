function Header() {
	return (
		<header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
			<div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
				<div>
					<p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">Zyro Tech</p>
					<h2 className="mt-1 text-lg font-semibold text-white">Dashboard</h2>
				</div>

				<div className="flex items-center gap-3">
					<span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 sm:inline-flex">
						Ready for redesign
					</span>
					<div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-bold text-cyan-100">
						ZT
					</div>
				</div>
			</div>
		</header>
	)
}

export default Header
