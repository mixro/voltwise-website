import { contact, images, whatsappLink } from '../data/site.js';
import { Link } from '../Router.jsx';
import CircuitBackground from './CircuitBackground.jsx';
import { ArrowIcon, CheckIcon } from './Icons.jsx';

export default function Hero() {
  return (
    <section className="hero">
      <CircuitBackground />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="kicker kicker-light">Electrical &amp; ICT engineering</span>
          <h1 className="hero-title">
            Power and connectivity, <span className="red">engineered.</span>
          </h1>
          <p className="hero-lead">
            Electrical installation, testing and auditing — plus networking, security and smart systems — for homes,
            businesses and industry across Tanzania.
          </p>
          <div className="hero-actions">
            <a className="btn btn-red btn-lg" href={whatsappLink('Hello VOLTWISE, I would like a free quote.')} target="_blank" rel="noreferrer">
              Get a free quote
            </a>
            <Link className="btn btn-ghost btn-lg" to="/services">
              Explore services <ArrowIcon width={18} height={18} />
            </Link>
          </div>
          <p className="hero-call">
            Or call <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-media">
            <img
              src={images.hero}
              alt="Engineer testing an electrical panel in front of network racks"
              fetchPriority="high"
            />
            <span className="hero-chip">
              <i aria-hidden="true" />
              Power + data, one team
            </span>
          </div>
          <div className="hero-badge">
            <span className="badge-tile">
              <CheckIcon width={22} height={22} />
            </span>
            <div>
              <strong>Tested before handover</strong>
              <span>Circuits, equipment &amp; network points</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
