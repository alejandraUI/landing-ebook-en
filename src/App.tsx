import { FormEvent, useEffect, useState } from "react";

const ArrowUpRight = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M7 17 17 7M8 7h9v9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Check = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m5 12 4.2 4.2L19 6.8"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Play = ({ pause = false }: { pause?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {pause ? <path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z" /> : <path d="m8 5 11 7-11 7z" />}
  </svg>
);

const BrandLogo = () => (
  <svg className="brand-logo" viewBox="0 0 232 38" role="img" aria-label="Unlocked Spanish">
    <title>Unlocked Spanish</title>
    <path
      className="brand-mark"
      d="M2 3h7v16.2c0 7.2 4 11.2 10.2 11.2 6.1 0 10-4 10-11.2v-5.7h7v5.7c0 10.8-6.8 18-17 18C8.8 37.2 2 30 2 19.2V3Z"
    />
    <path className="brand-sound" d="M24 2h12v4H24zM28 8h11v4H28zM33 14h8v4h-8z" />
    <text x="54" y="20" className="brand-word">
      UNLOCKED
    </text>
    <text x="55" y="34" className="brand-descriptor">
      SPANISH FOR PROFESSIONALS
    </text>
  </svg>
);

const modules = [
  {
    number: "01",
    tag: "Positioning",
    title: "First introductions",
    text: "Introduce yourself in Spanish in 30 seconds and answer opportunities without sounding like you're reading a script.",
  },
  {
    number: "02",
    tag: "Discovery",
    title: "The call",
    text: "Ask diagnostic questions, request clarification and buy time to think without losing authority, all in Spanish.",
  },
  {
    number: "03",
    tag: "Pricing",
    title: "Defend your rate",
    text: "Respond to “Es muy caro” and explain your value with clear phrases, not apologies.",
  },
  {
    number: "04",
    tag: "Delivery",
    title: "Projects & payments",
    text: "Stop scope creep, follow up on invoices and ask for testimonials with confidence.",
  },
];

const faqs = [
  [
    "What Spanish level do I need?",
    "A basic-intermediate level (A2–B1). If you can read a Spanish email or follow the general idea of a video with subtitles, you can already put it to use.",
  ],
  [
    "Does it work for my specialty?",
    "Yes. The structures for diagnosing, quoting and negotiating apply to design, development, marketing, video, translation and virtual assistance.",
  ],
  [
    "Is it another long Spanish course?",
    "No. It's a quick-reference system. Each block takes about 15 minutes and is designed to be used right before a real conversation with a Spanish-speaking client.",
  ],
  [
    "Can I use it on my phone?",
    "Yes. The playbook, the audios and the simulations are optimized to be accessed from mobile or computer.",
  ],
];

function AudioDemo() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(36);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 100) {
          setPlaying(false);
          return 0;
        }
        return value + 1;
      });
    }, 150);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="audio-demo">
      <button
        className="play-button"
        onClick={() => setPlaying(!playing)}
        aria-label={playing ? "Pause sample" : "Play sample"}
      >
        <Play pause={playing} />
      </button>
      <div className="min-w-0 flex-1">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="truncate text-sm font-semibold text-white">
            Answering a budget objection in Spanish
          </p>
          <span className="font-mono text-xs text-white/55">
            00:
            {Math.round(progress * 0.15)
              .toString()
              .padStart(2, "0")}{" "}
            / 00:15
          </span>
        </div>
        <button
          className="waveform"
          onClick={() => setPlaying(!playing)}
          aria-label="Control playback"
        >
          {[
            10, 17, 23, 13, 28, 19, 32, 15, 25, 20, 36, 18, 29, 13, 22, 31, 18, 26, 12, 19, 9, 15,
            21, 11,
          ].map((height, index) => (
            <span
              key={index}
              className={(index / 24) * 100 <= progress ? "active" : ""}
              style={{ height }}
            />
          ))}
        </button>
      </div>
    </div>
  );
}

function PurchaseModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [pain, setPain] = useState("");
  const [format, setFormat] = useState("");

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [onClose]);

  const submitEmail = (event: FormEvent) => {
    event.preventDefault();
    setStep(2);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="modal-card">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ×
        </button>
        <div className="mb-8 flex items-center gap-2">
          {[1, 2, 3].map((item) => (
            <span key={item} className={`step-dot ${item <= step ? "active" : ""}`} />
          ))}
          <span className="ml-2 text-xs font-bold uppercase tracking-[0.18em] text-[#19231f]/40">
            Step {step} of 3
          </span>
        </div>

        {step === 1 && (
          <form onSubmit={submitEmail}>
            <p className="eyebrow text-[#296e51]">Founder access</p>
            <h2 id="modal-title" className="modal-title">
              You still have time to get in first.
            </h2>
            <p className="mt-4 leading-7 text-[#42504a]">
              We're finishing the audios and videos so the kit comes out flawless. Because of your
              interest today, we're reserving a <strong>40% discount</strong> for you: you'll pay
              $17 USD instead of $29.
            </p>
            <label className="field-label" htmlFor="purchase-email">
              Your best email
            </label>
            <input
              id="purchase-email"
              className="field"
              type="email"
              placeholder="you@email.com"
              required
              autoFocus
            />
            <button className="primary-button w-full justify-center" type="submit">
              Reserve my 40% OFF <ArrowUpRight className="size-5" />
            </button>
            <p className="mt-4 text-center text-xs leading-5 text-[#68736e]">
              You'll also get the free guide “20 Spanish phrases for your first call + audio” at no
              cost. No charge today.
            </p>
          </form>
        )}

        {step === 2 && (
          <div>
            <p className="eyebrow text-[#296e51]">Discount reserved</p>
            <h2 id="modal-title" className="modal-title">
              Help us with 2 clicks.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#68736e]">
              This helps us prioritize exactly what you need.
            </p>
            <p className="survey-question">Where did Spanish hold you back last time?</p>
            <div className="option-grid">
              {[
                "On a video call",
                "When defending my rate",
                "Writing a proposal",
                "Afraid to apply",
              ].map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setPain(item)}
                  className={`option ${pain === item ? "selected" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <p className="survey-question">What would unblock you fastest?</p>
            <div className="option-grid grid-cols-3">
              {["Scripts", "Audios", "Videos"].map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setFormat(item)}
                  className={`option ${format === item ? "selected" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button
              className="primary-button mt-6 w-full justify-center disabled:opacity-40"
              disabled={!pain || !format}
              onClick={() => setStep(3)}
            >
              Submit and get my guide <ArrowUpRight className="size-5" />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="py-6 text-center">
            <div className="success-mark">
              <Check className="size-8" />
            </div>
            <p className="eyebrow mt-7 text-[#296e51]">Spot confirmed</p>
            <h2 id="modal-title" className="modal-title mx-auto max-w-md">
              You're one step closer to closing deals in Spanish.
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-7 text-[#68736e]">
              We'll let you know before anyone else. Your 20-phrase guide and practice audio are
              ready.
            </p>
            <button className="primary-button mt-7 justify-center" onClick={onClose}>
              Download guide + audio <ArrowUpRight className="size-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main>
      <nav className="nav-wrap">
        <a href="#" className="brand" aria-label="Unlocked Spanish, home">
          <BrandLogo />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          <a href="#metodo" className="nav-link">
            The method
          </a>
          <a href="#contenido" className="nav-link">
            Content
          </a>
          <a href="#faq" className="nav-link">
            Questions
          </a>
        </div>
        <button className="nav-cta" onClick={() => setModalOpen(true)}>
          See the kit <ArrowUpRight className="size-4" />
        </button>
      </nav>

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker reveal">
              <span className="live-dot" /> Business Spanish for English-speaking professionals
            </div>
            <h1 className="reveal delay-1">
              Your expertise deserves to be heard in Spanish.
              <br />
              <em>Now say it with confidence.</em>
            </h1>
            <p className="hero-description reveal delay-2">
              The practical playbook for freelancers and professionals who understand Spanish but
              freeze when quoting a rate, negotiating scope or leading a call with Spanish-speaking
              clients.
            </p>
            <div className="reveal delay-3 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <button className="primary-button" onClick={() => setModalOpen(true)}>
                I want the kit — $29 USD <ArrowUpRight className="size-5" />
              </button>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
                One-time payment · Lifetime access
              </span>
            </div>
            <div className="reveal delay-4 mt-10 max-w-xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#93ffcc]">
                Hear a real Spanish response
              </p>
              <AudioDemo />
            </div>
          </div>

          <div className="hero-art reveal delay-2" aria-label="Preview of the digital kit">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="floating-chip chip-one">
              CLIENT CALL
              <br />
              <strong>14:30</strong>
            </div>
            <div className="floating-chip chip-two">
              <span>RATE</span>
              <strong>$75/H</strong>
              <small>+32% confidence</small>
            </div>
            <div className="book">
              <div className="book-spine">UNLOCKED SPANISH — 2026</div>
              <div className="book-cover">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em]">
                  <span>Field guide 01</span>
                  <span>EN / ES</span>
                </div>
                <div>
                  <p className="book-label">
                    The professional's
                    <br />
                    business Spanish
                  </p>
                  <p className="book-title">
                    CLOSE
                    <br />
                    WITHOUT
                    <br />
                    <em>FREEZING.</em>
                  </p>
                </div>
                <div className="flex items-end justify-between">
                  <div className="book-wave">
                    {[11, 22, 15, 31, 18, 27, 13, 24].map((h, i) => (
                      <i key={i} style={{ height: h }} />
                    ))}
                  </div>
                  <p className="text-right text-[9px] font-bold uppercase leading-4 tracking-[0.15em]">
                    Scripts
                    <br />
                    Audio
                    <br />
                    Video
                  </p>
                </div>
              </div>
            </div>
            <div className="proof-pill">
              <span>+240</span> ready-to-use Spanish phrases
            </div>
          </div>
        </div>
        <div className="ticker">
          <div>
            NEGOTIATE CALMLY <span>✦</span> DEFEND YOUR VALUE <span>✦</span> CLOSE IN SPANISH{" "}
            <span>✦</span> SPEAK WITH CONFIDENCE <span>✦</span> NEGOTIATE CALMLY <span>✦</span>{" "}
            DEFEND YOUR VALUE <span>✦</span>
          </div>
        </div>
      </section>

      <section className="section problem-section">
        <div className="section-tag">
          <span>01</span> The real problem
        </div>
        <div className="split-heading">
          <h2>
            You don't need more grammar.
            <br />
            <em>You need reflexes.</em>
          </h2>
          <div>
            <p>
              You can read a Spanish email or follow a series. The freeze hits when money and
              reputation are on the line.
            </p>
            <p className="truth">
              Spanish-speaking clients don't expect perfect Spanish. They want clarity, judgment and
              confidence.
            </p>
          </div>
        </div>
        <div className="pain-grid">
          {[
            [
              "01",
              "Discovery call",
              "You know how to solve the problem, but searching for words in Spanish makes you sound less senior than you are.",
            ],
            [
              "02",
              "Negotiate your rate",
              "You drop your price rather than sit through the discomfort of justifying it in Spanish.",
            ],
            [
              "03",
              "Send proposals",
              "You rewrite a Spanish email five times, afraid it sounds too informal or too blunt.",
            ],
            [
              "04",
              "Apply for projects",
              "You skip great Spanish-speaking clients while waiting for a “perfect” Spanish you don't actually need.",
            ],
          ].map(([number, title, text]) => (
            <article className="pain-card" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="method-section" id="metodo">
        <div className="section method-inner">
          <div className="section-tag light">
            <span>02</span> The hybrid system
          </div>
          <div className="method-heading">
            <h2>
              Stop studying more.
              <br />
              <em>Train the situation.</em>
            </h2>
            <p>
              A multimedia battle manual, designed for 15-minute blocks before a real meeting in
              Spanish.
            </p>
          </div>
          <div className="format-grid">
            <article className="format-card green">
              <div className="format-icon">Aa</div>
              <span>01 / READ</span>
              <h3>
                Editable
                <br />
                playbook
              </h3>
              <p>Scripts, templates and phrases you can adapt to your service in minutes.</p>
              <div className="mini-sheet">
                <i />
                <i />
                <i />
              </div>
            </article>
            <article className="format-card cream">
              <div className="format-icon">
                <Play />
              </div>
              <span>02 / LISTEN</span>
              <h3>
                Audio
                <br />
                simulators
              </h3>
              <p>
                Hear real Spanish objections and practice out loud until you answer without
                hesitation.
              </p>
              <div className="card-wave">
                {[16, 25, 11, 31, 20, 38, 14, 28, 18, 33, 12, 23, 16].map((h, i) => (
                  <i key={i} style={{ height: h }} />
                ))}
              </div>
            </article>
            <article className="format-card violet">
              <div className="format-icon video-icon">▶</div>
              <span>03 / WATCH</span>
              <h3>
                Situations
                <br />
                on video
              </h3>
              <p>Master pauses, tone and body language when the conversation gets tough.</p>
              <div className="video-window">
                <span>CLIENT</span>
                <b>“¿Me puede bajar la tarifa?”</b>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="lead-section">
        <div>
          <p className="eyebrow">Try it before you decide</p>
          <h2>20 Spanish phrases that could save your next call.</h2>
          <p className="lead-copy">
            Download the free quick guide with native pronunciation audio. Use it in your next
            conversation with a Spanish-speaking client.
          </p>
        </div>
        {leadSent ? (
          <div className="lead-success">
            <Check className="size-7" />
            <div>
              <strong>The guide is yours.</strong>
              <p>Check your email to download it.</p>
            </div>
          </div>
        ) : (
          <form
            className="lead-form"
            onSubmit={(event) => {
              event.preventDefault();
              setLeadSent(true);
            }}
          >
            <input type="email" placeholder="Your email" required aria-label="Your email" />
            <select required defaultValue="" aria-label="Your specialty">
              <option value="" disabled>
                Your specialty
              </option>
              <option>Design</option>
              <option>Programming</option>
              <option>Marketing</option>
              <option>Video</option>
              <option>Virtual assistance</option>
              <option>Other</option>
            </select>
            <button type="submit">
              Get the free guide <ArrowUpRight className="size-5" />
            </button>
            <small>No spam. Just tools to sell better in Spanish.</small>
          </form>
        )}
      </section>

      <section className="section modules-section" id="contenido">
        <div className="section-tag">
          <span>03</span> Inside the kit
        </div>
        <div className="modules-heading">
          <h2>
            From “¡Hola!”
            <br />
            to the final payment.
          </h2>
          <p>
            Your complete sales process in Spanish, organized by real situations. Not by verb
            tenses.
          </p>
        </div>
        <div className="modules-list">
          {modules.map((item) => (
            <article key={item.number} className="module-row">
              <span className="module-number">{item.number}</span>
              <span className="module-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ArrowUpRight className="module-arrow" />
            </article>
          ))}
        </div>
      </section>

      <section className="offer-section">
        <div className="offer-card">
          <div className="offer-copy">
            <p className="eyebrow text-[#a9ffcf]">Founder's edition</p>
            <h2>
              One Spanish-speaking client pays for this kit <em>dozens of times.</em>
            </h2>
            <ul>
              {[
                "Digital playbook + editable templates",
                "Library of real audios and objections",
                "Sales call videos in Spanish",
                "Lifetime access and updates",
              ].map((item) => (
                <li key={item}>
                  <Check className="size-5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="price-card">
            <span>One-time payment</span>
            <div className="price">
              <sup>$</sup>29 <small>USD</small>
            </div>
            <p>Less than one hour of international work.</p>
            <button
              className="primary-button w-full justify-center"
              onClick={() => setModalOpen(true)}
            >
              I want the full kit <ArrowUpRight className="size-5" />
            </button>
            <small>Early access · 40% OFF reserved</small>
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div>
          <div className="section-tag">
            <span>04</span> No fine print
          </div>
          <h2>
            Before you
            <br />
            start.
          </h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={`faq-item ${openFaq === index ? "open" : ""}`} key={question}>
              <button
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                aria-expanded={openFaq === index}
              >
                <span>{question}</span>
                <i>{openFaq === index ? "−" : "+"}</i>
              </button>
              <div className="faq-answer">
                <p>{answer}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <a href="#" className="brand light-brand" aria-label="Unlocked Spanish, home">
            <BrandLogo />
          </a>
          <p>
            Your expertise already crosses borders.
            <br />
            Your Spanish can too.
          </p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Unlocked Spanish</span>
          <span>Made for professionals working with Spanish-speaking clients.</span>
          <a href="#">Privacy</a>
        </div>
      </footer>
      {modalOpen && <PurchaseModal onClose={() => setModalOpen(false)} />}
    </main>
  );
}