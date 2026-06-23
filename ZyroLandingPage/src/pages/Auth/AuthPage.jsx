import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const socialButtons = [
	{ label: 'Google' },
	{ label: 'Microsoft' },
]

function AuthPage({ mode = 'login' }) {
	const navigate = useNavigate()
	const isSignup = mode === 'signup'
	const title = isSignup ? 'Create your account' : 'Sign in'
	const eyebrow = isSignup ? 'Join Zyro Tech' : 'Welcome back to Zyro Tech'
	const subtitle = isSignup
		? 'Create your workspace account and start managing your projects in one place.'
		: 'Enter your details to access the Zyro Tech workspace and dashboard.'
	const primaryCta = isSignup ? 'Create account' : 'Sign in'
	const alternateHref = isSignup ? '/login' : '/signup'
	const alternateLabel = isSignup ? 'Already have an account? Sign in' : 'Don\'t have an account? Sign up'
	const sideTitle = isSignup
		? 'Build faster with one clean workspace.'
		: 'Welcome to your workplace of the future.'
	const sideCopy = isSignup
		? 'Set up your account, organize your team, and keep every project in one focused place.'
		: 'Experience the next generation of project management with a clean, intuitive workflow.'

	return (
		<div className="min-h-screen bg-[#eef3fb] px-4 py-4 text-slate-900 sm:px-6 lg:px-8">
			<div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1400px] overflow-hidden rounded-[2rem] border border-cyan-300/70 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.18)]">
				<section className="relative hidden w-[42%] flex-col justify-between bg-[linear-gradient(180deg,#0b66c3_0%,#084f9d_45%,#07386f_100%)] p-10 text-white lg:flex xl:w-[46%] xl:p-14">
					<div className="flex items-center gap-3">
						<div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
							<svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
								<path d="M3 3h8v8H3V3Zm10 0h8v5h-8V3ZM3 13h8v8H3v-8Zm10 3h8v5h-8v-5Zm0-8h8v5h-8V8Z" />
							</svg>
						</div>
						<div>
							<p className="text-lg font-bold tracking-wide">Zyro Tech</p>
							<p className="text-xs uppercase tracking-[0.28em] text-white/70">Employee portal</p>
						</div>
					</div>

					<div className="max-w-md">
						<h1 className="font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white xl:text-5xl">
							{sideTitle}
						</h1>
						<p className="mt-6 text-base leading-8 text-white/78 xl:text-lg">
							{sideCopy}
						</p>
					</div>

					<div className="flex items-center gap-3">
						<span className="h-1.5 w-8 rounded-full bg-white" />
						<span className="h-1.5 w-3 rounded-full bg-white/35" />
						<span className="h-1.5 w-3 rounded-full bg-white/20" />
					</div>
				</section>

				<section className="flex flex-1 flex-col bg-[#f7f9fe]">
					<div className="flex-1 px-4 py-8 sm:px-10 lg:px-14 lg:py-16">
						<div className="mx-auto flex h-full max-w-xl flex-col justify-center">
							<div className="mx-auto w-full max-w-[420px] rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] sm:p-8">
								<p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-700">{eyebrow}</p>
								<h2 className="mt-3 text-3xl font-semibold text-slate-900">{title}</h2>
								<p className="mt-3 text-sm leading-6 text-slate-500">{subtitle}</p>

								<form
									className="mt-8 space-y-4"
									onSubmit={(event) => {
										event.preventDefault()
										navigate('/dashboard')
									}}
								>
									{isSignup && (
										<div className="grid gap-4 sm:grid-cols-2">
											<label className="space-y-2 text-sm font-medium text-slate-700">
												<span>First name</span>
												<input
													type="text"
													placeholder="First name"
													className="w-full rounded-lg border border-slate-300 bg-[#f5f7ff] px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
												/>
											</label>
											<label className="space-y-2 text-sm font-medium text-slate-700">
												<span>Last name</span>
												<input
													type="text"
													placeholder="Last name"
													className="w-full rounded-lg border border-slate-300 bg-[#f5f7ff] px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
												/>
											</label>
										</div>
									)}

									<label className="block space-y-2 text-sm font-medium text-slate-700">
										<span>Email</span>
										<input
											type="email"
											placeholder="name@company.com"
											className="w-full rounded-lg border border-slate-300 bg-[#f5f7ff] px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
										/>
									</label>

									<label className="block space-y-2 text-sm font-medium text-slate-700">
										<div className="flex items-center justify-between gap-3">
											<span>Password</span>
											{!isSignup && (
												<a href="#" className="text-xs font-semibold text-blue-700 hover:text-blue-800">
													Forgot Password?
												</a>
											)}
										</div>
										<input
											type="password"
											placeholder={isSignup ? 'Create a password' : '••••••••'}
											className="w-full rounded-lg border border-slate-300 bg-[#f5f7ff] px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
										/>
									</label>

									{isSignup && (
										<label className="block space-y-2 text-sm font-medium text-slate-700">
											<span>Confirm password</span>
											<input
												type="password"
												placeholder="Repeat your password"
												className="w-full rounded-lg border border-slate-300 bg-[#f5f7ff] px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
											/>
										</label>
									)}

									<Button
										type="submit"
										className="mt-2 w-full rounded-lg bg-[#0a66c2] hover:bg-[#0856a3] px-4 py-3 h-auto text-sm font-semibold text-white cursor-pointer"
									>
										{primaryCta}
									</Button>
								</form>

								<div className="my-6 flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-slate-400">
									<span className="h-px flex-1 bg-slate-200" />
									<span>or continue with</span>
									<span className="h-px flex-1 bg-slate-200" />
								</div>

								<div className="grid gap-3 sm:grid-cols-2">
									{socialButtons.map((button) => (
										<Button
											key={button.label}
											type="button"
											variant="outline"
											className="inline-flex items-center justify-center gap-2 rounded-lg border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50 text-slate-700 px-4 py-2.5 h-auto cursor-pointer"
										>
											<span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-700">
												{button.label.slice(0, 1)}
											</span>
											{button.label}
										</Button>
									))}
								</div>

								<div className="mt-6 border-t border-slate-200 pt-5 text-center text-sm text-slate-500">
									<Link to={alternateHref} className="font-semibold text-blue-700 hover:text-blue-800">
										{alternateLabel}
									</Link>
								</div>
							</div>

							<div className="mx-auto mt-6 grid w-full max-w-[420px] grid-cols-2 gap-4 text-xs text-slate-500 sm:flex sm:flex-wrap sm:justify-between">
								<p>© 2026, All rights reserved.</p>
								<div className="flex gap-4 sm:gap-5">
									<a href="#" className="hover:text-slate-700">Privacy Policy</a>
									<a href="#" className="hover:text-slate-700">Terms</a>
									<a href="#" className="hover:text-slate-700">Security</a>
								</div>
							</div>
						</div>
					</div>
				</section>
			</div>
		</div>
	)
}

export default AuthPage