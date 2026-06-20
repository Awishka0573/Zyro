const features = [
	{
		title: 'Focused product strategy',
		description:
			'We shape clean landing pages and digital touchpoints that make the offer obvious and the next step effortless.',
	},
	{
		title: 'Modern visual language',
		description:
			'The interface uses strong contrast, glass surfaces, and clear hierarchy to feel premium without becoming noisy.',
	},
	{
		title: 'Built for momentum',
		description:
			'Everything is organized for rapid iteration, so your team can adjust messaging, structure, and campaigns quickly.',
	},
]

function About() {
	return (
		<section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
			<div className="max-w-3xl">
				<p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">About Zyro Tech</p>
				<h2 className="mt-4 font-['Space_Grotesk'] text-3xl font-bold text-white sm:text-4xl">
					A landing page that feels deliberate, fast, and ready for real users.
				</h2>
				<p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
					Zyro Tech is positioned as a modern digital partner for teams that want clean product storytelling, trustworthy execution, and a site that looks built on purpose.
				</p>
			</div>

			<div className="mt-10 grid gap-6 lg:grid-cols-3">
				{features.map((feature) => (
					<article
						key={feature.title}
						className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/20 backdrop-blur"
					>
						<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-100">
							<span className="h-3 w-3 rounded-full bg-cyan-300" />
						</div>
						<h3 className="mt-5 font-['Space_Grotesk'] text-2xl font-bold text-white">{feature.title}</h3>
						<p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
					</article>
				))}
			</div>
		</section>
	)
}

export default About
