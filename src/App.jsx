import { useState } from 'react'
import brownieOnPlate from './assets/brownie-on-plate.jpeg'
import bakeryBreads from './assets/bakery-breads.jpeg'

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

export default function App() {
  const [email, setEmail] = useState('')
  const [notice, setNotice] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      setNotice('Enter a valid email to join the early-access list.')
      return
    }
    setNotice(`You’re on the list, ${email}. We’ll share the first drop soon.`)
    setEmail('')
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <main>
      <section className="hero" id="top">
        <nav className="nav wrap" aria-label="Primary navigation">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="The Grain Lab home">
            <span className="brand-mark">TGL</span>
            <span>The Grain Lab</span>
          </a>
          <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <div className={`nav-links ${menuOpen ? 'is-open' : ''}`} id="menu">
            <a href="#why-us" onClick={closeMenu}>Why us</a>
            <a href="#preview" onClick={closeMenu}>Preview</a>
            <a href="#waitlist" onClick={closeMenu}>Launch list</a>
          </div>
        </nav>

        <div className="hero-grid wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />Launching soon · Lahore</p>
            <h1>Cravings, <em>calculated.</em></h1>
            <p className="intro">A new fitness-first bakery for people who want the joy of dessert and the clarity of real nutrition.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#waitlist">Get launch access <Arrow /></a>
              <a className="text-link" href="#preview">Explore the first drop <Arrow /></a>
            </div>
            <div className="hero-notes" aria-label="Brand promises">
              <span>Lab-verified macros</span>
              <span>Made for your routine</span>
              <span>Never boring</span>
            </div>
          </div>

          <div className="hero-art">
            <img src={brownieOnPlate} alt="Chocolate brownie on a rustic plate" />
            <div className="macro-label">
              <span className="label-top">The Grain Lab</span>
              <strong>Protein<br />Brownie</strong>
              <div className="label-stats"><span><b>12g</b> protein</span><span><b>4g</b> net carbs</span></div>
            </div>
            <p className="art-caption">The first batch is in the lab.</p>
          </div>
        </div>
      </section>

      <section className="promise wrap" id="why-us">
        <div className="section-heading">
          <p className="eyebrow">The new standard for sweet</p>
          <h2>Know what’s in every <em>bite.</em></h2>
        </div>
        <div className="promise-grid">
          <article>
            <span className="number">01</span>
            <h3>Macros in plain sight</h3>
            <p>Protein, net carbs and calories belong on the front—not hidden in fine print.</p>
          </article>
          <article>
            <span className="number">02</span>
            <h3>Recipe-tested for taste</h3>
            <p>We are making functional desserts that still feel like a proper treat.</p>
          </article>
          <article>
            <span className="number">03</span>
            <h3>Built around your day</h3>
            <p>For the post-workout run, the afternoon reset and every craving in between.</p>
          </article>
        </div>
      </section>

      <section className="preview" id="preview">
        <div className="wrap">
          <div className="preview-heading">
            <div>
              <p className="eyebrow">In the lab</p>
              <h2>Real food, <em>better numbers.</em></h2>
            </div>
            <p>The images come from the project presentation. Final recipes and verified nutrition will be revealed at launch.</p>
          </div>
          <div className="product-grid">
            <article className="photo-card brownie-card">
              <img src={brownieOnPlate} alt="A rich chocolate brownie served on a rustic plate" />
              <div className="photo-card-copy">
                <span className="product-index">01</span>
                <p className="product-tag">Chocolate study</p>
                <h3>Brownie, reworked.</h3>
                <p>Indulgent texture, with every macro made clear before the first bite.</p>
              </div>
            </article>
            <article className="photo-card bread-card">
              <img src={bakeryBreads} alt="Assortment of artisan breads in woven baskets" />
              <div className="photo-card-copy">
                <span className="product-index">02</span>
                <p className="product-tag">Grain inspiration</p>
                <h3>Better ingredients, thoughtfully used.</h3>
                <p>We build familiar bakery moments around our fitness-first approach.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="routine wrap">
        <div className="routine-panel">
          <p className="eyebrow">More than a bakery</p>
          <h2>Made for people who<br /><em>track—and still live.</em></h2>
          <p>Follow the launch journey: ingredient tests, recipe experiments and the numbers behind every product.</p>
          <a className="text-link" href="#waitlist">Follow the first batch <Arrow /></a>
        </div>
        <div className="routine-list" aria-label="The launch journey">
          <div><span>01</span><strong>The recipe</strong><p>Tested until it earns a repeat bite.</p></div>
          <div><span>02</span><strong>The label</strong><p>Clear, verified and easy to read.</p></div>
          <div><span>03</span><strong>The drop</strong><p>Fresh to your door in Lahore.</p></div>
        </div>
      </section>

      <section className="waitlist" id="waitlist">
        <div className="waitlist-inner wrap">
          <p className="eyebrow">Be first in line</p>
          <h2>Get the first <em>drop.</em></h2>
          <p>Join the early-access list for launch updates, tasting opportunities and first-dib rewards.</p>
          <form onSubmit={handleSubmit} noValidate>
            <label className="sr-only" htmlFor="email">Email address</label>
            <input id="email" type="email" inputMode="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} />
            <button className="button button-dark" type="submit">Join the list <Arrow /></button>
          </form>
          <p className={`form-notice ${notice ? 'is-visible' : ''}`} role="status">{notice || 'No spam. Just the good stuff.'}</p>
        </div>
      </section>

      <footer className="footer wrap">
        <a className="brand" href="#top"><span className="brand-mark">TGL</span><span>The Grain Lab</span></a>
        <p>Your calculated cravings · Lahore</p>
        <a href="mailto:hello@thegrainlab.pk">hello@thegrainlab.pk</a>
      </footer>
    </main>
  )
}
