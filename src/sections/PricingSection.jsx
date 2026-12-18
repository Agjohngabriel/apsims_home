import { PLANS } from '../data/pricing';
import { WHATSAPP_URL } from '../data/links';
import { trackOutboundClick } from '../analytics';
import './PricingSection.css';

export default function PricingSection() {
  return (
    <section id="pricing" className="section" data-screen-label="Pricing">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="section-label">Pricing</div>
            <h2 className="section-title">
              Keep your books <em>free</em>. Pay only for heavy chat days.
            </h2>
          </div>
          <p className="section-sub">
            The web app is free for one shop, with no limit on what you record. Chat comes with
            free entries every day, and you top up only when you need more.
          </p>
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan) => (
            <div key={plan.name} className={`price-card ${plan.highlight ? 'featured' : ''}`}>
              <h3 className="price-name">{plan.name}</h3>
              <div className="price-amount">{plan.price}</div>
              <div className="price-period">{plan.period}</div>
              <p className="price-blurb">{plan.blurb}</p>
              <ul className="price-points">
                {plan.points.map((point) => (
                  <li key={point}>
                    <i className="ti ti-check" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {plan.cta === 'Talk to us' ? (
                <a className="price-cta ghost" href="/contact">{plan.cta}</a>
              ) : (
                <a
                  className="price-cta"
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackOutboundClick('whatsapp', 'pricing')}
                >
                  {plan.cta}
                </a>
              )}
            </div>
          ))}
        </div>
        <p className="pricing-footnote">Prices in naira. Bundle sizes can change; the app always shows the current offer before you pay.</p>
      </div>
    </section>
  );
}
