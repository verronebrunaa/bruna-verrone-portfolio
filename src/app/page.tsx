import Header from '@/components/layout/Header'
import Hero from '@/components/sections/Hero'
import Footer from '@/components/layout/Footer'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import TechStack from '@/components/sections/TechStack'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <TechStack />
      </main>
      <Footer />
    </>
  )
}
