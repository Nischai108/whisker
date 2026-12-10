import { useState } from 'react'
import type { FormEvent } from 'react'
import { breeds } from '../data/breeds'

export default function About() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.trim().length < 10) {
      setError('Please enter your name, a valid email, and a message of at least 10 characters.')
      return
    }
    setError('')
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">ABOUT WHISKER</span>
        <h1>
          Made for <em>curious cat people.</em>
        </h1>
        <p className="lead">
          Whisker was created to feel like an unhurried editorial magazine—combining dependable
          feline education, breed-accurate photography, interactive discovery tools, and a
          welcoming community.
        </p>
      </div>

      <div className="detail-grid">
        <section className="editorial-card">
          <span className="eyebrow">OUR MISSION</span>
          <h2>Thoughtful care starts with curiosity</h2>
          <p>
            Whether you are researching your first cat or fine-tuning a senior companion’s comfort,
            Whisker aims to make trustworthy feline knowledge easy to read and joyful to revisit.
          </p>
        </section>

        <section id="editorial" className="editorial-card">
          <span className="eyebrow">EDITORIAL STANDARDS</span>
          <h2>Clear, balanced, and honest</h2>
          <p>
            Every care article notes its last-reviewed date and references recognised feline
            welfare organisations. Breed profiles highlight both strengths and realistic care
            commitments without exaggerating temperament.
          </p>
        </section>

        <section id="disclaimer" className="editorial-card warning-card">
          <span className="eyebrow">MEDICAL DISCLAIMER</span>
          <h2>Not a substitute for a veterinarian</h2>
          <p>
            All health, nutrition, and behaviour content on Whisker is strictly educational. Never
            delay or replace professional veterinary advice based on something read online.
          </p>
        </section>

        <section className="editorial-card">
          <span className="eyebrow">PRIVACY & STORAGE</span>
          <h2>Respecting your space</h2>
          <p>
            Your saved breeds, care checklists, profile, and high scores stay in your browser’s
            local storage by default. Optional Supabase sync can be configured for shared community
            feeds.
          </p>
        </section>
      </div>

      <section id="credits" className="section-block">
        <div className="editorial-card">
          <span className="eyebrow">BREED PHOTOGRAPHY CREDITS</span>
          <h2>Creative Commons & public domain portraits</h2>
          <p className="muted-small" style={{ marginBottom: 16 }}>
            Each of Whisker’s 15 breed profiles uses a dedicated breed portrait sourced from
            Wikimedia Commons, with graceful Unsplash fallbacks.
          </p>
          <div className="credits-grid">
            {breeds.map((b) => (
              <div key={b.id} className="credit-row">
                <strong>{b.name}</strong>
                <span>{b.photoCredit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-block">
        <div className="editorial-card" style={{ maxWidth: 680 }}>
          <span className="eyebrow">CONTACT US</span>
          <h2>Say hello to the Whisker desk</h2>
          {sent ? (
            <div className="success-box">
              <strong>Message received! 🐾</strong>
              <p>Thank you for writing to Whisker. We’ll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Your email"
              />
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Suggest a breed, share a story, or ask a question..."
                aria-label="Your message"
              />
              {error && <span className="form-error">{error}</span>}
              <button type="submit" className="button button-dark">
                Send message
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
