import HeroChatScene from '../components/HeroChatScene';
import { HEADLINES } from '../data/content';
import { trackOutboundClick } from '../analytics';
import { WHATSAPP_URL, TELEGRAM_URL, TELEGRAM_WEB_URL, WEB_APP_URL } from '../data/links';
import './Hero.css';

export default function Hero({ tweaks }) {
  const head = HEADLINES[tweaks.headline] || HEADLINES.ledger;

  return (
    <section className="hero" data-screen-label="Hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pip" />
            Live now on WhatsApp &amp; Telegram · Built for Nigerian SMEs
          </div>

          <h1 className="hero-h1">{head.h1}</h1>
          <p className="hero-lede">{head.lede}</p>

          <div id="try" className="cta-row">
            <a
              className="cta-btn wa"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick('whatsapp', 'hero')}
            >
              <i className="ti ti-brand-whatsapp" /> Start on WhatsApp
            </a>
            <a
              className="cta-btn tg"
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick('telegram', 'hero')}
            >
              <i className="ti ti-brand-telegram" /> Start on Telegram
            </a>
            <a
              className="cta-btn ghost"
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick('web_app', 'hero')}
            >
              <i className="ti ti-browser" /> Open web app
            </a>
          </div>

          <p className="cta-fallback">
            No Telegram app?{' '}
            <a
              href={TELEGRAM_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick('telegram_web', 'hero')}
            >
              Open the bot in your browser →
            </a>
          </p>

          <div className="waitlist-meta">
            <span className="stat">Free to start</span>
            <span className="dot-sep" />
            <span>Free for one shop · no app to install</span>
            <span className="dot-sep" />
            <a href="#pricing" style={{ color: 'var(--ap-green)', fontWeight: 600 }}>Full pricing →</a>
          </div>
        </div>

        <div className="hero-stage">
          <div className="blob blob-1" />
          <div className="blob blob-2" />

          {tweaks.floatCards && (
            <>
              <div className="float-card fc-1">
                <div className="fc-label">Today's revenue</div>
                <div className="fc-num">₦184k</div>
                <div className="fc-delta up">↑ +12.4% vs last week</div>
              </div>
              <div className="float-card fc-2">
                <div className="fc-label">Stock alert</div>
                <div className="fc-num" style={{ color: 'var(--ap-amber-deep)' }}>Rice · 12 bags</div>
                <div className="fc-delta warn">⚠ Reorder threshold hit</div>
              </div>
              <div className="float-card fc-3">
                <div className="fc-label">Credit owed to you</div>
                <div className="fc-num">₦47,500</div>
                <div className="fc-delta" style={{ color: 'var(--ap-ink-mid)' }}>5 customers · 2 overdue</div>
              </div>
            </>
          )}

          <HeroChatScene />
        </div>
      </div>
    </section>
  );
}
