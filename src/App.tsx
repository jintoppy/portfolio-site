import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Experience } from './components/sections/Experience'
import { Training } from './components/sections/Training'
import { Projects } from './components/sections/Projects'
import { BlogPosts } from './components/sections/BlogPosts'
import { Contact } from './components/sections/Contact'

function App() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Training />
        <Projects />
        <BlogPosts />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
