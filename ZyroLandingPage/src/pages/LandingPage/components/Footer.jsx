function Footer() {
	return (
		<footer className="border-t border-white/10 bg-slate-950/70">
			<div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
				<p>© 2026 Zyro Tech. Built for modern digital momentum.</p>
				<div className="flex gap-6">
					<a className="transition hover:text-white" href="#home">
						Home
					</a>
					<a className="transition hover:text-white" href="#about">
						About
					</a>
					<a className="transition hover:text-white" href="#contact">
						Contact
					</a>
				</div>
			</div>
		</footer>
	)
}

export default Footer
