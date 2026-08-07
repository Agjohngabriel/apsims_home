import { Link } from 'react-router-dom';
import { trackOutboundClick } from '../analytics';
import { WHATSAPP_URL, TELEGRAM_URL, WEB_APP_URL } from '../data/links';
import './Footer.css';
import apsimsLogo from '../assets/apsims-logo.svg';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="brand">
              <img src={apsimsLogo} alt="APSIMS" className="brand-logo" />
            </div>
            <p className="footer-blurb">
              Inventory management on WhatsApp and Telegram.
              Built for the way Nigerian traders actually work.
            </p>
          </div>

          <div>
            <h5>Product</h5>
            <ul>
              <li><a href="#how">How it works</a></li>
              <li><a href="#try">Try it live</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h5>Company</h5>
            <ul>
              <li><Link to="/about">About &amp; team</Link></li>
              <li><Link to="/investors">For investors</Link></li>
              <li><Link to="/privacy">Privacy policy</Link></li>
              <li><Link to="/contact">Contact us</Link></li>
            </ul>
          </div>

          <div>
            <h5>Get APSIMS</h5>
            <ul>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('whatsapp', 'footer')}>
                  <i className="ti ti-brand-whatsapp" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('telegram', 'footer')}>
                  <i className="ti ti-brand-telegram" /> Telegram
                </a>
              </li>
              <li>
                <a href={WEB_APP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackOutboundClick('web_app', 'footer')}>
                  <i className="ti ti-browser" /> Web app
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 Nacoderiel Limited. All rights reserved.</div>
          <div className="made-in">
            <span className="ng-flag" />
            Made for Nigeria's markets.
          </div>
        </div>
      </div>
    </footer>
  );
}
