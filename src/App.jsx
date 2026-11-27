import { useEffect, useState } from 'react'
import './App.css'

const slides = [
  {
    image:
      'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85',
    alt: 'Kleurrijk bruidsboeket met rozen en groen',
    title: 'Boeketten',
    description: 'Met liefde en met de hand gebonden',
  },
  {
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85',
    alt: 'Zachte roze bloemen in het zonlicht',
    title: 'Seizoensbloemen',
    description: 'Vers van de kweker, passend bij het seizoen',
  },
  {
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=85',
    alt: 'Groene kamerplant in een lichte ruimte',
    title: 'Planten',
    description: 'Een beetje groen voor thuis en op kantoor',
  },
]

function FlowerCarousel() {
  const [activeSlide, setActiveSlide] = useState(0)
  const showSlide = (index) => {
    setActiveSlide((index + slides.length) % slides.length)
  }

  return (
    <div
      id="flowerCarousel"
      className="carousel slide flower-carousel"
      aria-label="Uitgelichte bloemen"
    >
      <div className="carousel-indicators">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            className={index === activeSlide ? 'active' : ''}
            aria-current={index === activeSlide ? 'true' : undefined}
            aria-label={`Dia ${index + 1}: ${slide.title}`}
            onClick={() => showSlide(index)}
          />
        ))}
      </div>
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          <div
            className={`carousel-item${index === activeSlide ? ' active' : ''}`}
            key={slide.title}
          >
            <img className="carousel-image" src={slide.image} alt={slide.alt} />
            <div className="carousel-caption">
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        aria-label="Vorige dia"
        onClick={() => showSlide(activeSlide - 1)}
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
      </button>
      <button
        className="carousel-control-next"
        type="button"
        aria-label="Volgende dia"
        onClick={() => showSlide(activeSlide + 1)}
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
      </button>
    </div>
  )
}

function App() {
  const [categories, setCategories] = useState([])
  const [categoryStatus, setCategoryStatus] = useState('loading')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCategories() {
      try {
        const response = await fetch('/categories.json', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Ophalen van categorieën is mislukt (${response.status}).`)
        }

        const data = await response.json()

        if (!Array.isArray(data)) {
          throw new TypeError('Het categorieënbestand heeft niet het verwachte formaat.')
        }

        setCategories(data)
        setCategoryStatus('success')
      } catch (error) {
        if (error.name === 'AbortError') return

        console.error('Categorieën konden niet worden geladen:', error)
        setCategoryStatus('error')
      }
    }

    loadCategories()

    return () => controller.abort()
  }, [])

  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg bg-light">
          <div className="container">
            <a className="navbar-brand" href="#home">
              florist<span>.</span>
            </a>
            <button
              className="navbar-toggler"
              type="button"
              aria-controls="mainNavigation"
              aria-expanded={menuOpen}
              aria-label="Navigatie openen"
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div
              className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`}
              id="mainNavigation"
            >
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <a className="nav-link" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#categories" onClick={() => setMenuOpen(false)}>Rozen</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#categories" onClick={() => setMenuOpen(false)}>Boeketten</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#categories" onClick={() => setMenuOpen(false)}>Planten</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#categories" onClick={() => setMenuOpen(false)}>Cadeaus</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#location" onClick={() => setMenuOpen(false)}>Locatie</a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="container">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-12 col-md-6">
                <div className="hero-copy">
                  <p className="eyebrow">Bloemen voor ieder moment</p>
                  <h1>Verse bloemen, met aandacht samengesteld</h1>
                  <p className="hero-description">
                    Seizoensbloemen voor alledaagse momenten en bijzondere
                    gelegenheden. Verantwoord gekozen en met zorg geschikt.
                  </p>
                  <a className="btn btn-terracotta" href="#categories">
                    Bekijk bloemen
                  </a>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <FlowerCarousel />
              </div>
            </div>
          </div>
        </section>

        <section className="categories-section" id="categories">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Ontdek onze collectie</p>
              <h2>Voor elke gelegenheid</h2>
            </div>
            {categoryStatus === 'loading' && (
              <p className="category-status">Categorieën worden geladen…</p>
            )}
            {categoryStatus === 'error' && (
              <p className="category-status error" role="alert">
                De categorieën konden niet worden geladen. Probeer het later
                opnieuw.
              </p>
            )}
            {categoryStatus === 'success' && (
              <div className="row g-3">
                {categories.map((category) => (
                  <div className="col-12 col-md-6 col-lg-4" key={category.id}>
                    <article className="category-card">
                      <span className="category-mark" aria-hidden="true" />
                      <h3>{category.title}</h3>
                      <p>{category.description}</p>
                    </article>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="location-section" id="location">
          <div className="container">
            <div className="row align-items-stretch g-0 location-card">
              <div className="col-12 col-md-6">
                <img
                  className="location-image"
                  src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=85"
                  alt="Een bloemenwinkel gevuld met kleurrijke bloemen"
                  loading="lazy"
                />
              </div>
              <div className="col-12 col-md-6">
                <div className="location-copy">
                  <p className="eyebrow">Kom gerust langs</p>
                  <h2>Bezoek onze winkel</h2>
                  <address>
                    123 Flower Street
                    <br />
                    Garden District
                    <br />
                    Bloomtown, BT 45678
                  </address>
                  <p className="opening-hours">
                    <strong>Maandag tot en met zaterdag</strong>
                    <br />
                    09:00 – 18:00
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="row g-3">
            {['Instagram', 'Facebook', 'Pinterest', 'TikTok'].map((social) => (
              <div className="col-6 col-md-3" key={social}>
                <a href="#home">{social}</a>
              </div>
            ))}
          </div>
          <p className="copyright">© 2026 Florist — bloemen met aandacht</p>
        </div>
      </footer>
    </>
  )
}

export default App
