
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Breeds from './pages/Breeds'
import BreedDetail from './pages/BreedDetail'
import Favourites from './pages/Favourites'
import Games from './pages/Games'
import Care from './pages/Care'
import About from './pages/About'

import './App.css'
import './styles/premium.css'

function App() {
  const [savedBreeds, setSavedBreeds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('whisker-favourites')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(
      'whisker-favourites',
      JSON.stringify(savedBreeds),
    )
  }, [savedBreeds])

  const toggleSaved = (id: string) => {
    setSavedBreeds((current) =>
      current.includes(id)
        ? current.filter((breed) => breed !== id)
        : [...current, id],
    )
  }

  return (
    <BrowserRouter>
      <div className="website">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/breeds"
              element={
                <Breeds
                  savedBreeds={savedBreeds}
                  onToggleSaved={toggleSaved}
                />
              }
            />

            <Route
              path="/breeds/:id"
              element={<BreedDetail />}
            />

            <Route
              path="/favourites"
              element={
                <Favourites
                  savedBreeds={savedBreeds}
                  onToggleSaved={toggleSaved}
                />
              }
            />

            <Route path="/games" element={<Games />} />
            <Route path="/care" element={<Care />} />
            <Route path="/about" element={<About />} />

            <Route
              path="*"
              element={
                <section className="section">
                  <h2>Oops! Page not found.</h2>
                </section>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
