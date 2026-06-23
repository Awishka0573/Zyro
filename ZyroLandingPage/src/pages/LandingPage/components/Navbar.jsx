import { Button } from '@/components/ui/button'

const navItems = [
	{ label: 'Home', href: '#home' },
	{ label: 'About', href: '#about' },
	{ label: 'Contact', href: '#contact' },
]

function Navbar() {
	return (
		<header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
			<div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
				<a href="#home" className="flex items-center gap-3">
					<span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-bold text-cyan-200 shadow-lg shadow-cyan-950/30">
						ZT
					</span>
					<div>
						<p className="font-['Space_Grotesk'] text-lg font-bold tracking-wide text-white">
							Zyro Tech
						</p>
						<p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
							Future-ready digital systems
						</p>
					</div>
				</a>

				<nav className="hidden items-center gap-8 md:flex">
					{navItems.map((item) => (
						<a
							key={item.label}
							href={item.href}
							className="text-sm font-medium text-slate-300 transition hover:text-white"
						>
							{item.label}
						</a>
					))}
				</nav>

				<Button
					render={<a href="#contact" />}
					variant="outline"
					className="rounded-full border-cyan-400/30 bg-white/5 text-white transition hover:border-cyan-300/60 hover:bg-white/10"
				>
					Let&apos;s talk
				</Button>
			</div>
		</header>
	)
}

export default Navbar
