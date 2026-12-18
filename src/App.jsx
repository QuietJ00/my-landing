import { useEffect, useState } from 'react'
import './App.css'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'

function navigateToSection(event, sectionId) {
  const section = document.getElementById(sectionId)
  if (!section) {
    return
  }

  event.preventDefault()
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`)
  section.scrollIntoView({ behavior: 'auto', block: 'start' })
}

function App() {
  const [selectedExpectation, setSelectedExpectation] = useState(null)

  useEffect(() => {
    const sectionId = window.location.hash.slice(1)
    if (!sectionId) {
      return
    }

    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'auto', block: 'start' })
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`,
      )
    }
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand"
            href="#top"
            aria-label={content.brand.ariaLabel}
            onClick={(event) => navigateToSection(event, 'top')}
          >
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397Z" />
              </svg>
            </span>
            <span>{content.brand.name}</span>
          </a>
          <nav className="site-nav" aria-label={content.navigation.label}>
            {content.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => navigateToSection(event, link.href.slice(1))}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a
              className="button button-primary"
              href="#expectations"
              onClick={(event) => navigateToSection(event, 'expectations')}
            >
              {content.hero.action}
              <span aria-hidden="true">↗</span>
            </a>
            <p className="hero-note">{content.hero.note}</p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <span className="art-sun" />
            <span className="art-leaf art-leaf-one" />
            <span className="art-leaf art-leaf-two" />
            <div className="bowl">
              <span className="bowl-rim" />
              <span className="food food-one" />
              <span className="food food-two" />
              <span className="food food-three" />
              <span className="food food-four" />
              <span className="food food-five" />
            </div>
          </div>
        </section>

        <section className="problems section-wrap section-spacing" id="problems">
          <div className="section-heading">
            <p className="eyebrow">{content.problems.eyebrow}</p>
            <h2>{content.problems.title}</h2>
          </div>
          <div className="problem-grid">
            {content.problems.cards.map((card, index) => (
              <article className="problem-card" key={card.title}>
                <span className={`card-symbol card-symbol-${index + 1}`} aria-hidden="true">
                  {card.symbol}
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="how section-spacing" id="how-it-works">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{content.process.eyebrow}</p>
              <h2>{content.process.title}</h2>
            </div>
            <ol className="steps">
              {content.process.steps.map((step, index) => (
                <li className="step-card" key={step.title}>
                  <span className="step-number">{content.process.stepLabel} 0{index + 1}</span>
                  <span className="step-icon" aria-hidden="true">{step.symbol}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="closing section-wrap" id="open-news">
          <div className="closing-decoration" aria-hidden="true">{content.brand.name}</div>
          <p className="eyebrow">{content.closing.eyebrow}</p>
          <h2>{content.closing.title}</h2>
          <p>{content.closing.description}</p>
        </section>

        <section className="expectations section-wrap section-spacing" id="expectations">
          <div className="section-heading">
            <p className="eyebrow">{content.expectations.eyebrow}</p>
            <h2>{content.expectations.title}</h2>
            <p className="section-description">{content.expectations.description}</p>
          </div>
          <ul className="expectation-list">
            {content.expectations.options.map((option, index) => (
              <li key={option.id}>
                <button
                  className={`expectation-card${selectedExpectation === option.id ? ' is-selected' : ''}`}
                  type="button"
                  aria-pressed={selectedExpectation === option.id}
                  onClick={() => setSelectedExpectation(
                    selectedExpectation === option.id ? null : option.id,
                  )}
                >
                  <span className="expectation-number">0{index + 1}</span>
                  <span>{option.label}</span>
                  <span className="expectation-spark" aria-hidden="true">✳</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <Waitlist selectedExpectation={selectedExpectation} />

        <section className="faq section-spacing" id="faq">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{content.faq.eyebrow}</p>
              <h2>{content.faq.title}</h2>
            </div>
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a
          className="brand"
          href="#top"
          aria-label={content.brand.ariaLabel}
          onClick={(event) => navigateToSection(event, 'top')}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397Z" />
            </svg>
          </span>
          <span>{content.brand.name}</span>
        </a>
        <p>{content.footer.note}</p>
      </footer>
    </>
  )
}

export default App
