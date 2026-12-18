import './App.css'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5" />
    </svg>
  )
}

function FeatureIcon({ name }) {
  if (name === 'mask') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none">
        <path d="M8 11.5c5.4-3.1 10.7-4.7 16-4.7s10.6 1.6 16 4.7v11.2c0 10.2-6.7 17.1-16 21.1C14.7 39.8 8 32.9 8 22.7V11.5Z" />
        <path d="M15.5 21.5h.1m16.8 0h.1M16 30c2.4 2.4 5.1 3.6 8 3.6s5.6-1.2 8-3.6" />
      </svg>
    )
  }

  if (name === 'voice') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none">
        <path d="M24 7v34m-8-27v20m16-20v20M8 16v16m32-16v16" />
        <path d="M4 20v8m40-8v8" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none">
      <path d="M9 8.5h20a7 7 0 0 1 7 7v24H16a7 7 0 0 1-7-7v-24Z" />
      <path d="M16 8.5v24a7 7 0 0 0 7 7m-9-23h15m-15 7h15m-15 7h9" />
      <path d="M36 17.5h3a2 2 0 0 1 2 2v20h-8" />
    </svg>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function StageArtwork() {
  return (
    <div className="stage-artwork" role="img" aria-label={content.hero.visualLabel}>
      <div className="stage-artwork-glow" />
      <div className="stage-curtain stage-curtain-left" />
      <div className="stage-curtain stage-curtain-right" />
      <div className="stage-arch stage-arch-outer" />
      <div className="stage-arch stage-arch-inner" />
      <div className="stage-floor" />
      <div className="stage-person stage-person-left" />
      <div className="stage-person stage-person-right" />
      <div className="stage-caption stage-caption-top">
        <span className="caption-star">{content.hero.visualStar}</span>
        <span>{content.hero.visualQuote}</span>
      </div>
      <div className="stage-caption stage-caption-bottom">
        <span>{content.hero.visualReply}</span>
        <span className="caption-dot" />
      </div>
      <div className="stage-number">{content.hero.visualNumber}</div>
    </div>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={content.brand.name}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-copy">
            <span className="brand-name">{content.brand.name}</span>
            <span className="brand-english">{content.brand.englishName}</span>
          </span>
        </a>
        <nav className="primary-navigation" aria-label={content.brand.navigationLabel}>
          {content.navigation.map((item, index) => (
            <a
              className={index === 0 ? 'navigation-home' : ''}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="primary-button" href="#waitlist">
              <span>{content.hero.action}</span>
              <ArrowIcon />
            </a>
            <div className="hero-footnote">
              <span className="footnote-line" />
              <span>{content.brand.tagline}</span>
            </div>
          </div>
          <StageArtwork />
          <a className="hero-scroll" href="#questions">
            <span>{content.hero.scrollLabel}</span>
            <span className="scroll-line" />
          </a>
        </section>

        <section className="section concerns-section" id={content.concerns.id}>
          <div className="section-inner">
            <SectionHeading
              eyebrow={content.concerns.eyebrow}
              title={content.concerns.title}
              centered
            />
            <div className="concern-grid">
              {content.concerns.cards.map((card) => (
                <article className={`concern-card concern-card-${card.ornament}`} key={card.number}>
                  <div className="card-topline">
                    <span className="card-number">{card.number}</span>
                    <span className="card-marker" aria-hidden="true">
                      {card.marker}
                    </span>
                  </div>
                  <h3>{card.label}</h3>
                  <p>{card.text}</p>
                  <span className="card-rule" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" id={content.experience.id}>
          <div className="section-inner">
            <SectionHeading
              eyebrow={content.experience.sectionEyebrow}
              title={content.experience.title}
              centered
            />
            <div className="experience-grid">
              {content.experience.cards.map((card, index) => (
                <article className={`experience-card experience-card-${index + 1}`} key={card.marker}>
                  <div className="experience-card-head">
                    <span className="experience-marker">{card.marker}</span>
                    <span className="experience-orbit" aria-hidden="true">{card.index}</span>
                  </div>
                  <div className="experience-content">
                    <span className="experience-index">{card.index}</span>
                    <h3>{card.label}</h3>
                    <p>{card.text}</p>
                  </div>
                  <span className="experience-line" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id={content.faq.id}>
          <div className="section-inner">
            <SectionHeading
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
              centered
            />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.number}>
                  <summary>
                    <span className="faq-number">{item.number}</span>
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section conversation-section" id={content.conversation.id}>
          <div className="section-inner">
            <SectionHeading
              eyebrow={content.conversation.eyebrow}
              title={content.conversation.title}
              description={content.conversation.description}
              centered
            />
            <div className="feature-grid">
              {content.conversation.cards.map((card) => (
                <article className="feature-card" key={card.label}>
                  <span className="feature-index">{card.index}</span>
                  <div className="feature-icon">
                    <FeatureIcon name={card.icon} />
                  </div>
                  <h3>{card.label}</h3>
                  <p>{card.text}</p>
                  <span className="feature-arrow" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label={content.brand.name}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-copy">
            <span className="brand-name">{content.brand.name}</span>
            <span className="brand-english">{content.brand.englishName}</span>
          </span>
        </a>
        <p>{content.footer.note}</p>
        <span className="footer-copyright">{content.footer.copyright}</span>
      </footer>
    </>
  )
}

export default App
