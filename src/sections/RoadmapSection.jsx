import { CHANNELS } from '../data/content';
import './RoadmapSection.css';

export default function RoadmapSection() {
  return (
    <section className="section tight" data-screen-label="Channels">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="section-label">Where you can use it</div>
            <h2 className="section-title">
              Use APSIMS wherever <em>you</em> work.
            </h2>
          </div>
          <p className="section-sub">
            Pick the channel that fits your workflow. WhatsApp, Telegram and the web portal are live
            today and share the same data. The mobile app is on the way.
          </p>
        </div>

        <div className="channels-grid">
          {CHANNELS.map((c, i) => (
            <div key={i} className={`channel-card ${c.color === 'blue' ? 'tg' : ''}`}>
              <div className="channel-icon">
                <i className={`ti ${c.icon}`} />
              </div>
              <div className="channel-tag">{c.tag}</div>
              <h4>{c.title}</h4>
              <p>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
