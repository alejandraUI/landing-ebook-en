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
  <svg className="brand-logo" viewBox="0 0 232 38" role="img" aria-label="Unlocked English">
    <title>Unlocked English</title>
    <path
      className="brand-mark"
      d="M2 3h7v16.2c0 7.2 4 11.2 10.2 11.2 6.1 0 10-4 10-11.2v-5.7h7v5.7c0 10.8-6.8 18-17 18C8.8 37.2 2 30 2 19.2V3Z"
    />
    <path className="brand-sound" d="M24 2h12v4H24zM28 8h11v4H28zM33 14h8v4h-8z" />
    <text x="54" y="20" className="brand-word">
      UNLOCKED
    </text>
    <text x="55" y="34" className="brand-descriptor">
      ENGLISH FOR FREELANCERS
    </text>
  </svg>
);

const modules = [
  {
    number: "01",
    tag: "Positioning",
    title: "Primer contacto",
    text: "Preséntate en 30 segundos y responde oportunidades sin sonar como un libreto.",
  },
  {
    number: "02",
    tag: "Discovery",
    title: "La llamada",
    text: "Diagnostica, pide aclaraciones y gana tiempo para pensar sin perder autoridad.",
  },
  {
    number: "03",
    tag: "Pricing",
    title: "Defiende tu tarifa",
    text: "Responde a “es muy caro” y explica tu valor con frases claras, no con disculpas.",
  },
  {
    number: "04",
    tag: "Delivery",
    title: "Proyectos y cobros",
    text: "Frena el scope creep, da seguimiento a pagos y pide testimonios con seguridad.",
  },
];

const faqs = [
  [
    "¿Qué nivel de inglés necesito?",
    "Un nivel básico-intermedio (A2–B1). Si puedes leer un email o entender la idea general de un video con subtítulos, ya puedes aprovecharlo.",
  ],
  [
    "¿Sirve para mi especialidad?",
    "Sí. Las estructuras para diagnosticar, cotizar y negociar aplican a diseño, desarrollo, marketing, video, traducción y asistencia virtual.",
  ],
  [
    "¿Es otro curso largo de inglés?",
    "No. Es un sistema de consulta rápida. Cada bloque toma unos 15 minutos y está diseñado para usar justo antes de una conversación real.",
  ],
  [
    "¿Puedo usarlo desde el celular?",
    "Sí. El playbook, los audios y las simulaciones están optimizados para consultarlos desde móvil o computadora.",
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
        aria-label={playing ? "Pausar muestra" : "Reproducir muestra"}
      >
        <Play pause={playing} />
      </button>
      <div className="min-w-0 flex-1">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="truncate text-sm font-semibold text-white">Handling a budget objection</p>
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
          aria-label="Controlar reproducción"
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
        <button className="modal-close" onClick={onClose} aria-label="Cerrar modal">
          ×
        </button>
        <div className="mb-8 flex items-center gap-2">
          {[1, 2, 3].map((item) => (
            <span key={item} className={`step-dot ${item <= step ? "active" : ""}`} />
          ))}
          <span className="ml-2 text-xs font-bold uppercase tracking-[0.18em] text-[#19231f]/40">
            Paso {step} de 3
          </span>
        </div>

        {step === 1 && (
          <form onSubmit={submitEmail}>
            <p className="eyebrow text-[#296e51]">Acceso fundador</p>
            <h2 id="modal-title" className="modal-title">
              Estás a tiempo de entrar primero.
            </h2>
            <p className="mt-4 leading-7 text-[#42504a]">
              Estamos terminando los audios y videos para que el kit salga impecable. Por tu interés
              hoy, te reservamos un <strong>40% de descuento:</strong> pagarás $17 USD en lugar de
              $29.
            </p>
            <label className="field-label" htmlFor="purchase-email">
              Tu mejor correo
            </label>
            <input
              id="purchase-email"
              className="field"
              type="email"
              placeholder="tu@correo.com"
              required
              autoFocus
            />
            <button className="primary-button w-full justify-center" type="submit">
              Reservar mi 40% OFF <ArrowUpRight className="size-5" />
            </button>
            <p className="mt-4 text-center text-xs leading-5 text-[#68736e]">
              Además recibes gratis la guía “20 frases para tu primera llamada + audio”. Sin cobro
              hoy.
            </p>
          </form>
        )}

        {step === 2 && (
          <div>
            <p className="eyebrow text-[#296e51]">Descuento reservado</p>
            <h2 id="modal-title" className="modal-title">
              Ayúdanos con 2 clics.
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#68736e]">
              Así priorizamos exactamente lo que necesitas.
            </p>
            <p className="survey-question">¿Dónde te frenó el inglés la última vez?</p>
            <div className="option-grid">
              {[
                "En una videollamada",
                "Al defender mi tarifa",
                "Escribiendo una propuesta",
                "No me postulé por miedo",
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
            <p className="survey-question">¿Qué te destrabaría más rápido?</p>
            <div className="option-grid grid-cols-3">
              {["Guiones", "Audios", "Videos"].map((item) => (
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
              Enviar y recibir mi guía <ArrowUpRight className="size-5" />
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="py-6 text-center">
            <div className="success-mark">
              <Check className="size-8" />
            </div>
            <p className="eyebrow mt-7 text-[#296e51]">Lugar confirmado</p>
            <h2 id="modal-title" className="modal-title mx-auto max-w-md">
              Ya estás un paso más cerca de vender sin trabarte.
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-7 text-[#68736e]">
              Te avisaremos antes que a nadie. Tu guía de 20 frases y el audio de práctica están
              listos.
            </p>
            <button className="primary-button mt-7 justify-center" onClick={onClose}>
              Descargar guía + audio <ArrowUpRight className="size-5" />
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
        <a href="#" className="brand" aria-label="Unlocked English, inicio">
          <BrandLogo />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          <a href="#metodo" className="nav-link">
            El método
          </a>
          <a href="#contenido" className="nav-link">
            Contenido
          </a>
          <a href="#faq" className="nav-link">
            Preguntas
          </a>
        </div>
        <button className="nav-cta" onClick={() => setModalOpen(true)}>
          Ver el kit <ArrowUpRight className="size-4" />
        </button>
      </nav>

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker reveal">
              <span className="live-dot" /> Inglés comercial para freelancers
            </div>
            <h1 className="reveal delay-1">
              Tu trabajo ya habla por ti.
              <br />
              <em>Ahora hazlo tú.</em>
            </h1>
            <p className="hero-description reveal delay-2">
              El playbook práctico para freelancers que entienden inglés, pero se congelan al
              presentar una tarifa, negociar el alcance o liderar una llamada.
            </p>
            <div className="reveal delay-3 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <button className="primary-button" onClick={() => setModalOpen(true)}>
                Quiero el kit — $29 USD <ArrowUpRight className="size-5" />
              </button>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/45">
                Pago único · Acceso de por vida
              </span>
            </div>
            <div className="reveal delay-4 mt-10 max-w-xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#93ffcc]">
                Escucha una respuesta real
              </p>
              <AudioDemo />
            </div>
          </div>

          <div className="hero-art reveal delay-2" aria-label="Vista previa del kit digital">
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
              <div className="book-spine">UNLOCKED ENGLISH — 2026</div>
              <div className="book-cover">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em]">
                  <span>Field guide 01</span>
                  <span>EN / ES</span>
                </div>
                <div>
                  <p className="book-label">
                    The freelancer's
                    <br />
                    commercial English
                  </p>
                  <p className="book-title">
                    SELL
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
              <span>+240</span> frases listas para usar
            </div>
          </div>
        </div>
        <div className="ticker">
          <div>
            NEGOCIA CON CALMA <span>✦</span> DEFIENDE TU VALOR <span>✦</span> COBRA EN DÓLARES{" "}
            <span>✦</span> HABLA CON CLARIDAD <span>✦</span> NEGOCIA CON CALMA <span>✦</span>{" "}
            DEFIENDE TU VALOR <span>✦</span>
          </div>
        </div>
      </section>

      <section className="section problem-section">
        <div className="section-tag">
          <span>01</span> El problema real
        </div>
        <div className="split-heading">
          <h2>
            No te falta gramática.
            <br />
            <em>Te faltan reflejos.</em>
          </h2>
          <div>
            <p>
              Entiendes documentación, series y correos. El bloqueo aparece cuando hay dinero y
              reputación en juego.
            </p>
            <p className="truth">
              Los clientes no buscan un acento nativo. Buscan claridad, criterio y confianza.
            </p>
          </div>
        </div>
        <div className="pain-grid">
          {[
            [
              "01",
              "Discovery call",
              "Sabes resolver el problema, pero traducir en vivo te hace sonar menos senior de lo que eres.",
            ],
            [
              "02",
              "Negociar el precio",
              "Bajas tu tarifa antes que atravesar la incomodidad de justificar tu valor en inglés.",
            ],
            [
              "03",
              "Enviar propuestas",
              "Reescribes un email cinco veces por miedo a sonar demasiado informal o brusco.",
            ],
            [
              "04",
              "Postular a proyectos",
              "Dejas pasar clientes ideales esperando tener un inglés “perfecto” que no necesitas.",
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
            <span>02</span> El sistema híbrido
          </div>
          <div className="method-heading">
            <h2>
              No estudies más.
              <br />
              <em>Entrena la situación.</em>
            </h2>
            <p>
              Un manual de batalla multimedia, diseñado para usar en bloques de 15 minutos antes de
              una reunión real.
            </p>
          </div>
          <div className="format-grid">
            <article className="format-card green">
              <div className="format-icon">Aa</div>
              <span>01 / READ</span>
              <h3>
                Playbook
                <br />
                editable
              </h3>
              <p>Guiones, plantillas y estructuras para adaptar a tu servicio en minutos.</p>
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
                Simuladores
                <br />
                de audio
              </h3>
              <p>Escucha objeciones reales y practica en voz alta hasta responder sin dudar.</p>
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
                Situaciones
                <br />
                en video
              </h3>
              <p>Domina pausas, tono y lenguaje corporal cuando la conversación se pone difícil.</p>
              <div className="video-window">
                <span>CLIENT</span>
                <b>“Can you lower the rate?”</b>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="lead-section">
        <div>
          <p className="eyebrow">Pruébalo antes de decidir</p>
          <h2>20 frases que pueden salvar tu próxima llamada.</h2>
          <p className="lead-copy">
            Descarga gratis la guía rápida con audio de pronunciación real. Úsala en tu próxima
            conversación.
          </p>
        </div>
        {leadSent ? (
          <div className="lead-success">
            <Check className="size-7" />
            <div>
              <strong>La guía es tuya.</strong>
              <p>Revisa tu correo para descargarla.</p>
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
            <input
              type="email"
              placeholder="Tu correo electrónico"
              required
              aria-label="Tu correo electrónico"
            />
            <select required defaultValue="" aria-label="Tu especialidad">
              <option value="" disabled>
                Tu especialidad
              </option>
              <option>Diseño</option>
              <option>Programación</option>
              <option>Marketing</option>
              <option>Video</option>
              <option>Asistencia virtual</option>
              <option>Otro</option>
            </select>
            <button type="submit">
              Enviar guía gratis <ArrowUpRight className="size-5" />
            </button>
            <small>Sin spam. Solo herramientas para vender mejor.</small>
          </form>
        )}
      </section>

      <section className="section modules-section" id="contenido">
        <div className="section-tag">
          <span>03</span> Dentro del kit
        </div>
        <div className="modules-heading">
          <h2>
            Del primer “hello”
            <br />
            al pago final.
          </h2>
          <p>
            Tu proceso comercial completo, organizado por situaciones reales. No por tiempos
            verbales.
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
            <p className="eyebrow text-[#a9ffcf]">Edición fundador</p>
            <h2>
              Un solo cliente paga este kit <em>decenas de veces.</em>
            </h2>
            <ul>
              {[
                "Playbook digital + plantillas editables",
                "Biblioteca de audios y objeciones reales",
                "Videos de llamadas comerciales",
                "Acceso de por vida y actualizaciones",
              ].map((item) => (
                <li key={item}>
                  <Check className="size-5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="price-card">
            <span>Pago único</span>
            <div className="price">
              <sup>$</sup>29 <small>USD</small>
            </div>
            <p>Menos de lo que cobrarías por una hora de trabajo internacional.</p>
            <button
              className="primary-button w-full justify-center"
              onClick={() => setModalOpen(true)}
            >
              Quiero el kit completo <ArrowUpRight className="size-5" />
            </button>
            <small>Acceso anticipado · 40% OFF reservado</small>
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div>
          <div className="section-tag">
            <span>04</span> Sin letra pequeña
          </div>
          <h2>
            Antes de
            <br />
            empezar.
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
          <a href="#" className="brand light-brand" aria-label="Unlocked English, inicio">
            <BrandLogo />
          </a>
          <p>
            Tu talento ya cruza fronteras.
            <br />
            Tu voz también puede.
          </p>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Unlocked English</span>
          <span>Hecho para freelancers sin fronteras.</span>
          <a href="#">Privacidad</a>
        </div>
      </footer>
      {modalOpen && <PurchaseModal onClose={() => setModalOpen(false)} />}
    </main>
  );
}
