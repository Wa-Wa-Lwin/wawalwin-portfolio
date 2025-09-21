import { ThemeProvider } from './components/ThemeProvider'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Volunteer } from './components/Volunteer'
import { Education } from './components/Education'
import { Contact } from './components/Contact'

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
        <Header />
        <main>
          <Hero />
          <Experience />
          <Volunteer />
          <Education />
          <Contact />
        </main>

        {/* Footer */}
        <footer className="bg-gray-100 dark:bg-gray-800 py-8">
          <div className="container-max text-center">
            <p className="text-gray-600 dark:text-gray-400">
              © 2024 Wa Wa Lwin. Built with React, TypeScript & Tailwind CSS.
            </p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  )
}

export default App