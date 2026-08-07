import { Link } from 'react-router-dom';
import { SUPPORT_EMAIL } from '../data/links';
import SEO from '../components/SEO';
import './Privacy.css';
import apsimsLogo from '../assets/apsims-logo.svg';

export default function Privacy() {
  return (
    <div className="lg-page">
      <SEO
        title="Privacy Policy"
        description="How APSIMS (Nacoderiel Limited) collects, uses, and protects your data when you use our WhatsApp, Telegram, and web services."
        path="/privacy"
      />
      <nav className="lg-nav">
        <div className="lg-nav-inner">
          <Link to="/" className="brand">
            <img src={apsimsLogo} alt="APSIMS" className="brand-logo" />
          </Link>
        </div>
      </nav>

      <div className="lg-body">
        <div className="section-label" style={{ color: 'var(--ap-green)' }}>Legal</div>
        <h1>Privacy Policy</h1>
        <p className="lg-updated">Last updated: 23 July 2026</p>

        <div className="lg-prose">
          <p>
            APSIMS is operated by <strong>Nacoderiel Limited</strong> ("we", "us", "our").
            This policy explains what information we collect when you use APSIMS through
            WhatsApp, Telegram, or our web application, and how we handle it. By using
            APSIMS, you agree to the practices described here.
          </p>

          <h2>Information we collect</h2>
          <ul>
            <li><strong>Account information:</strong> your phone number, business name, and — if you use the web portal — your email address.</li>
            <li><strong>Business data you enter:</strong> the sales, stock, expenses, customer credit records, and reports you create while using APSIMS.</li>
            <li><strong>Usage data:</strong> basic technical logs (timestamps, message metadata, and error logs) needed to operate and secure the service.</li>
          </ul>

          <h2>How we use your information</h2>
          <ul>
            <li>To provide the core service — recording your sales, tracking inventory, and generating reports.</li>
            <li>To secure your account (PIN verification, encryption, and account recovery).</li>
            <li>To respond to your support requests.</li>
            <li>To improve reliability and fix problems.</li>
          </ul>
          <p>We do not sell your personal information or your business data to third parties.</p>

          <h2>Messaging platforms</h2>
          <p>
            When you use APSIMS on WhatsApp or Telegram, your messages are also subject to
            those platforms' own privacy policies. WhatsApp messages are routed through an
            approved WhatsApp Business Solution Provider. We only process the message content
            you send to the APSIMS bot.
          </p>

          <h2>Data storage and security</h2>
          <p>
            Your inventory, sales, and credit data are encrypted at rest and keyed to your
            account. Access to sensitive operations requires a PIN. We take reasonable
            technical and organisational measures to protect your data, though no method of
            transmission or storage is completely secure.
          </p>

          <h2>Data retention</h2>
          <p>
            We keep your business data for as long as your account is active. You can request
            deletion of your account and associated data at any time by contacting us.
          </p>

          <h2>Your rights</h2>
          <p>
            You may request access to, correction of, or deletion of your personal data. You
            can also export your records (CSV/PDF) at any time from the web portal. To make a
            request, email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            We may update this policy from time to time. Material changes will be reflected by
            the "last updated" date above.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or
            use our <Link to="/contact">contact page</Link>.
          </p>
        </div>
      </div>

      <footer className="lg-footer">
        <div className="lg-footer-inner">
          <Link to="/" className="lg-back">
            <i className="ti ti-arrow-left" /> Back to home
          </Link>
          <span>© 2026 Nacoderiel Limited.</span>
        </div>
      </footer>
    </div>
  );
}
