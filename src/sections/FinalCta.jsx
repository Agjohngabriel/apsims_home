import { trackOutboundClick } from '../analytics';
import { WHATSAPP_URL, TELEGRAM_URL } from '../data/links';
import './FinalCta.css';

export default function FinalCta() {
  return (
    <section className="section tight" data-screen-label="Final CTA">
      <div className="shell">
        <div className="final-cta">
          <h2>Get started. <em>Start free.</em></h2>
          <p>
            APSIMS is live today. Open it in the chat app you already use —
            no download, no training. Log your first sale in the next two minutes.
          </p>
          <div className="cta-row final-cta-row">
            <a
              className="cta-btn wa"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick('whatsapp', 'final_cta')}
            >
              <i className="ti ti-brand-whatsapp" /> Start on WhatsApp
            </a>
            <a
              className="cta-btn tg"
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackOutboundClick('telegram', 'final_cta')}
            >
              <i className="ti ti-brand-telegram" /> Start on Telegram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
