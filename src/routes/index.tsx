import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  MailWarning,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VISION Cyber Solutions | Think Before You Click" },
      {
        name: "description",
        content: "Build safer digital habits through practical cybersecurity learning and play.",
      },
      { property: "og:title", content: "VISION Cyber Solutions | Think Before You Click" },
      {
        property: "og:description",
        content: "Build safer digital habits through practical cybersecurity learning and play.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-orbit hero-orbit--one" />
        <div className="hero-orbit hero-orbit--two" />
        <div className="site-container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> AWARENESS THAT STICKS</p>
            <h1>Think before<br />you <span className="text-primary">click.</span></h1>
            <p className="hero-lede">
              Cyber threats are getting harder to spot. Learn to recognise suspicious messages,
              protect sensitive information, and make safer choices online.
            </p>
            <div className="hero-actions">
              <Link to="/game" className="button button-primary">
                Start playing <ArrowRight size={17} />
              </Link>
              <Link to="/resources" className="button button-outline">Explore learning resources</Link>
            </div>
            <div className="hero-proof">
              <div className="proof-icon"><CheckCircle2 size={17} /></div>
              <span>Practical skills for safer workplaces</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Illustration of a protected digital workspace">
            <div className="art-grid" />
            <div className="art-orbit art-orbit--outer" />
            <div className="art-orbit art-orbit--inner" />
            <div className="art-shield"><ShieldCheck size={86} strokeWidth={1.4} /></div>
            <div className="art-node art-node--mail"><MailWarning size={21} /><span>Check the sender</span></div>
            <div className="art-node art-node--phone"><Smartphone size={20} /><span>Pause before replying</span></div>
            <div className="art-node art-node--lock"><LockKeyhole size={20} /><span>Protect your access</span></div>
            <div className="art-spark"><Sparkles size={18} /></div>
            <span className="art-caption">TRUST, VERIFIED</span>
          </div>
        </div>
        <div className="hero-bottom site-container">
          <span>Building safer digital habits, one employee at a time.</span>
          <span className="hero-index">01 <i /> 04</span>
        </div>
      </section>

      <section className="section-block site-container">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">A smarter way to stay safe</p>
            <h2>Make awareness a daily habit.</h2>
          </div>
          <p className="section-intro">
            Real-world examples and short, useful lessons help good security decisions feel natural.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon feature-icon-blue"><Sparkles size={22} /></span>
            <p className="card-index">01 / LEARN</p>
            <h3>Interactive training</h3>
            <p>Practise with realistic workplace scenarios and a game built to make every move count.</p>
            <Link to="/game" className="text-link">Try the game <ArrowRight size={15} /></Link>
          </article>
          <article className="feature-card">
            <span className="feature-icon feature-icon-orange"><MailWarning size={22} /></span>
            <p className="card-index">02 / RECOGNISE</p>
            <h3>Spot the warning signs</h3>
            <p>Learn how phishing emails, suspicious SMS messages, and social engineering work.</p>
            <Link to="/videos" className="text-link">Watch and learn <ArrowRight size={15} /></Link>
          </article>
          <article className="feature-card">
            <span className="feature-icon feature-icon-green"><LockKeyhole size={22} /></span>
            <p className="card-index">03 / PROTECT</p>
            <h3>Build safer habits</h3>
            <p>Use strong passwords, multi-factor authentication, and careful information sharing.</p>
            <Link to="/resources" className="text-link">Explore the guide <ArrowRight size={15} /></Link>
          </article>
        </div>
      </section>

      <section className="why-section">
        <div className="site-container why-layout">
          <div>
            <p className="eyebrow">Small checks. Safer outcomes.</p>
            <h2>Why cybersecurity<br />awareness matters.</h2>
          </div>
          <div className="why-copy">
            <p>
              Employees are often targeted through phishing, impersonation, weak passwords, and
              social engineering. A moment to pause, verify a request, or report a concern can help
              prevent a much larger incident.
            </p>
            <ul className="why-list">
              <li><CheckCircle2 size={17} /> Verify unexpected requests using a known channel.</li>
              <li><CheckCircle2 size={17} /> Report suspicious activity early—mistakes happen.</li>
              <li><CheckCircle2 size={17} /> Protect workplace and customer information.</li>
            </ul>
            <Link to="/faq" className="text-link">Get quick answers <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="site-container final-cta">
        <div className="cta-mark"><ShieldCheck size={26} /></div>
        <div>
          <p className="eyebrow">Ready to put your instincts to the test?</p>
          <h2>Climb safely. Spot the traps.</h2>
        </div>
        <Link to="/game" className="button button-primary">Play the game <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}
