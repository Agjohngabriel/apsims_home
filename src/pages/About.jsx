import { Link } from 'react-router-dom';
import { trackOutboundClick } from '../analytics';
import { WHATSAPP_URL, TELEGRAM_URL, TELEGRAM_WEB_URL, WEB_APP_URL, FOUNDER } from '../data/links';
import SEO from '../components/SEO';
import './About.css';
import apsimsLogo from '../assets/apsims-logo.svg';

export default function About() {
  return (
    <div className="ab-page">
      <SEO
        title="About & Team"
        description="APSIMS is a live inventory-management product for Nigerian SMEs, running on WhatsApp and Telegram. Meet the founder and see how to reach the product today."
        path="/about"
      />
      <nav className="ab-nav">
        <div className="ab-nav-inner">
          <Link to="/" className="brand">
            <img src={apsimsLogo} alt="APSIMS" className="brand-logo" />
          </Link>
        </div>
      </nav>

      <div className="ab-body">
        <header className="ab-hero">
          <div className="section-label" style={{ color: 'var(--ap-green)' }}>About APSIMS</div>
          <h1>Bookkeeping without the learning curve. Built in Nigeria.</h1>
          <p>
            APSIMS is a working inventory-management tool that runs inside WhatsApp and
            Telegram — the apps Nigerian traders already use every day. Log sales in plain
            language, track stock, manage customer credit, and get PDF reports. There's a
            web portal too. It's live and you can use it right now.
          </p>
          <div className="ab-cta-row">
            <a className="ab-btn wa" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('whatsapp', 'about')}>
              <i className="ti ti-brand-whatsapp" /> Open on WhatsApp
            </a>
            <a className="ab-btn tg" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('telegram', 'about')}>
              <i className="ti ti-brand-telegram" /> Open on Telegram
            </a>
            <a className="ab-btn ghost" href={WEB_APP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('web_app', 'about')}>
              <i className="ti ti-browser" /> Open web app
            </a>
          </div>
          <p className="ab-cta-fallback">
            No Telegram app?{' '}
            <a href={TELEGRAM_WEB_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('telegram_web', 'about')}>
              Open the bot in your browser →
            </a>
          </p>
        </header>

        <section className="ab-team">
          <div className="section-label" style={{ color: 'var(--ap-green)' }}>The team</div>
          <h2>Who's building this</h2>

          <div className="ab-founder-card">
            <div className="ab-founder-avatar">{FOUNDER.name.charAt(0)}</div>
            <div className="ab-founder-info">
              <div className="ab-founder-name">{FOUNDER.name}</div>
              <div className="ab-founder-role">{FOUNDER.role}</div>
              <p className="ab-founder-bio">
                Building APSIMS to give Nigerian SMEs real bookkeeping without the learning
                curve — inside the chat apps they already use.
              </p>
              <div className="ab-founder-links">
                <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('linkedin', 'about_founder')}>
                  <i className="ti ti-brand-linkedin" /> LinkedIn
                </a>
                <a href={FOUNDER.github} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('github', 'about_founder')}>
                  <i className="ti ti-brand-github" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="ab-company">
          <div className="section-label" style={{ color: 'var(--ap-green)' }}>Company</div>
          <h2>Nacoderiel Limited</h2>
          <p>
            APSIMS is a product of Nacoderiel Limited. Questions, partnerships, or press —
            reach us on the <Link to="/contact">contact page</Link>.
          </p>
        </section>
      </div>

      <footer className="ab-footer">
        <div className="ab-footer-inner">
          <Link to="/" className="ab-back">
            <i className="ti ti-arrow-left" /> Back to home
          </Link>
          <span>© 2026 Nacoderiel Limited.</span>
        </div>
      </footer>
    </div>
  );
}
