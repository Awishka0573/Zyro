import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

function LandingPage() {
	return (
		<div className="page-shell min-h-screen bg-transparent text-slate-100">
			<Navbar />
			<main>
				<Hero />
				<About />
				<Contact />
			</main>
			<Footer />
		</div>
	)
}

export default LandingPage
