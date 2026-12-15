import SignupForm from "./SignupForm";

const FLOW = [
  ["Build", "Cheap now. A weekend gets you a working product."],
  ["Get seen", "Posts, launches, a portfolio. People arrive knowing you."],
  ["Reach out", "A list of people who matter. Every CRM is built for this step."],
  ["Send", "The step every tool assumes happens. It's where things stall."],
  ["Close", "A reply becomes a dated next step, every time."],
];

const HOW = [
  [
    "Your people, from where they already are",
    "Your LinkedIn export, your email, your calendar. No typing contacts in.",
  ],
  [
    "Drafts written overnight",
    "Each one with a reason to write now: a promise you made, a job change, a birthday, a post of theirs.",
  ],
  [
    "A ten-minute morning queue",
    "Ten drafts. Send, edit or skip each one. Nothing ever sends without you.",
  ],
  [
    "Open loops, with their age in days",
    'Every "let me send that over" you said and didn\'t. Every yes with no next step.',
  ],
];

export default function Home() {
  return (
    <main>
      <header className="hero">
        <p className="kicker">Builder CRM · waitlist</p>
        <h1>Everyone can build now. Few people press send.</h1>
        <p className="lede">
          Builder CRM is a closer, not a CRM. Every morning it hands you ten messages, already
          drafted, to the people who matter: the user you promised to follow up with, the recruiter
          who said keep in touch, the friend whose birthday is Thursday. You send, edit or skip. Ten
          minutes.
        </p>
        <a className="cta" href="#join">
          Join the waitlist
        </a>
      </header>

      <section>
        <h2>Tracking was never the problem</h2>
        <p className="sub">Most tools help with step three. The work dies at step four.</p>
        <ol className="flow">
          {FLOW.map(([t, d], i) => (
            <li key={t} className={i === 3 ? "gap" : ""}>
              <span className="n">{i + 1}</span>
              <b>{t}</b>
              <span>{d}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>How it will work</h2>
        <div className="how">
          {HOW.map(([t, d]) => (
            <div key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Who it&apos;s for</h2>
        <ul className="who">
          <li>
            People shipping with AI tools who now need their first users, clients or partners.
          </li>
          <li>Anyone switching jobs, where the next role comes from a message, not a form.</li>
          <li>Anyone whose drafts folder is full of good intentions.</li>
        </ul>
      </section>

      <section id="join" className="join">
        <h2>Get early access</h2>
        <SignupForm />
      </section>

      <footer>
        Built by Angshuman Rudra, who built two CRMs for himself this year and learned that tracking
        was solved. Sending wasn&apos;t.
      </footer>
    </main>
  );
}
