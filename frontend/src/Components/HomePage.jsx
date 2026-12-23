import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/* ---------------------------------- DATA ---------------------------------- */

const profile = {
  name: "Narayanamoorthy R",
  initials: "NR",
  title: "Embedded Systems | Firmware Engineer",
  location: "Kanchipuram, Tamil Nadu, India",
  pitch:
    "I build firmware and connected-device solutions, from register-level STM32 drivers to MQTT-based industrial IoT products.",
  email: "rnarayanamoorthy13@gmail.com",
  linkedin: "https://linkedin.com/in/narayana-moorthy-613b6b1b2",
  photo: "/Banner.jpeg", // put the owner photo at public/Banner.jpeg
  roles: [
    "Embedded Systems Engineer",
    "Firmware Developer",
    "Industrial IoT Builder",
    "STM32 & ESP32 Specialist",
  ],
};

const stats = [
  { value: 3.5, suffix: "+", decimals: 1, label: "Years of experience", color: "navy" },
  { value: 3, suffix: "", decimals: 0, label: "Companies", color: "royal" },
  { value: 6, suffix: "+", decimals: 0, label: "Firmware & IoT projects", color: "azure" },
  { text: "M.E.", label: "Embedded System Technologies", color: "cobalt" },
];

const featuredProjects = [
  {
    title: "STM32F446RE Register-Level Development",
    icon: "🔬",
    color: "navy",
    tags: ["Embedded C", "CMSIS", "I2C", "ADC", "PWM"],
    summary:
      "Bare-metal peripheral drivers without HAL. Validated I2C by reading the BMP280 chip-ID register (0xD0) and receiving 0x58.",
  },
  {
    title: "ESP32 MQTT Smart Locker",
    icon: "🔐",
    color: "royal",
    tags: ["ESP32", "MQTT", "ENC28J60", "Ethernet"],
    summary:
      "Remote locker control over Ethernet using MQTT, relay multiplexing and device-control logic.",
  },
  {
    title: "Smart Energy Monitoring",
    icon: "⚡",
    color: "azure",
    tags: ["RS485", "Modbus RTU", "Flask", "MongoDB"],
    summary:
      "Selec MFM383A energy meters through USR-M100 gateways, with MQTT-based consumption analytics.",
  },
];

const skillGroups = [
  { group: "Microcontrollers", color: "navy", items: ["STM32F103", "STM32F446RE", "ESP32", "ESP8266", "PIC16F877A"] },
  { group: "Peripherals", color: "royal", items: ["GPIO", "UART", "SPI", "I2C", "ADC", "PWM"] },
  { group: "Protocols", color: "azure", items: ["MQTT", "TCP/IP", "Ethernet", "RS232", "RS485", "Modbus RTU"] },
  { group: "Tools & Backend", color: "cobalt", items: ["STM32CubeIDE", "MPLAB IDE", "FreeRTOS", "C#", "Flask", "ASP.NET MVC"] },
];

const experience = [
  { role: "IoT Developer", company: "Moiterworkz STT Paytech", period: "Apr 2026 – Nov 2026" },
  { role: "IoT Developer", company: "Freedom Software Solutions", period: "May 2024 – Apr 2026" },
  { role: "Embedded Developer", company: "Polenza Tech Solutions", period: "Dec 2022 – Apr 2024" },
];

/* --------------------------------- HOOKS ---------------------------------- */

// Adds the "in" class once an element scrolls into view
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

// Types and deletes a rotating list of phrases
function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!deleting) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDeleting(true), pause);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDeleting(false);
            setI((n) => n + 1);
          }
        }
      },
      deleting ? speed / 2 : speed
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

// Counts up from 0 when scrolled into view
function Counter({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ---------------------------- OWNER PHOTO SPACE ---------------------------- */

function OwnerPhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="photo-stage pop-in" style={{ animationDelay: "0.3s" }}>
      <div className="photo-spot" />

      <div className="photo-frame">
        {!failed ? (
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            className="photo-img"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="photo-fallback" aria-label="Owner photo placeholder">
            <span>{profile.initials}</span>
            <small>Add your photo at public{profile.photo}</small>
          </div>
        )}
        <i className="corner corner--tl" />
        <i className="corner corner--tr" />
        <i className="corner corner--bl" />
        <i className="corner corner--br" />
      </div>

      <div className="photo-plate">
        <strong>{profile.name}</strong>
        <span>{profile.title}</span>
      </div>

      <span className="chip chip--1">STM32</span>
      <span className="chip chip--2">ESP32</span>
      <span className="chip chip--3">MQTT</span>
      <span className="chip chip--4">Modbus</span>
    </div>
  );
}

/* -------------------------------- COMPONENT -------------------------------- */

export default function HomePage() {
  const role = useTypewriter(profile.roles);

  return (
    <main className="home" data-bs-theme="light">
      <style>{css}</style>

      {/* Floating background glows */}
      <div className="blob blob--one" />
      <div className="blob blob--two" />
      <div className="blob blob--three" />

      {/* ------------------------------ HERO ------------------------------ */}
      <section className="container hero">
        <div className="row align-items-center g-5">
          <div className="col-lg-7 order-2 order-lg-1">
            <span className="pill pop-in" style={{ animationDelay: "0.1s" }}>
              📍 {profile.location}
            </span>
            <h1 className="display-3 fw-bold mt-3 pop-in" style={{ animationDelay: "0.25s" }}>
              Hi, I'm <span className="grad-text">{profile.name}</span>
            </h1>
            <h2 className="h3 typed pop-in" style={{ animationDelay: "0.4s" }}>
              {role}
              <span className="caret" />
            </h2>
            <p className="lead text-secondary my-4 pop-in" style={{ animationDelay: "0.55s" }}>
              {profile.pitch}
            </p>
            <div className="d-flex flex-wrap gap-3 pop-in" style={{ animationDelay: "0.7s" }}>
              <Link to="/projects" className="btn btn-grad btn-lg">
                View Projects 🚀
              </Link>
              <Link to="/contact" className="btn btn-outline-bright btn-lg">
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="col-lg-5 order-1 order-lg-2 d-flex justify-content-center">
            <OwnerPhoto />
          </div>
        </div>
      </section>

      {/* ------------------------------ STATS ----------------------------- */}
      <section className="container py-4">
        <div className="row g-3">
          {stats.map((s, idx) => (
            <Reveal key={s.label} delay={idx * 100} className="col-6 col-md-3">
              <div className={`stat stat--${s.color}`}>
                <div className="stat__value">
                  {s.text ? s.text : <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />}
                </div>
                <div className="stat__label">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------ ABOUT ----------------------------- */}
      <section className="container section">
        <Reveal>
          <SectionHead title="About Me" to="/about" cta="Read more" />
          <p className="lead text-secondary col-lg-9 px-0">
            Embedded Systems and Firmware Engineer with hands-on experience in Embedded C, 8-bit PIC and
            32-bit STM32 firmware, industrial IoT, sensor integration, and hardware–firmware debugging.
            Education runs from a Diploma and B.E. in Electronics and Communication to an M.E. in
            Embedded System Technologies.
          </p>
        </Reveal>
      </section>

      {/* ----------------------------- PROJECTS --------------------------- */}
      <section className="container section">
        <Reveal>
          <SectionHead title="Featured Projects" to="/projects" cta="All projects" />
        </Reveal>
        <div className="row g-4">
          {featuredProjects.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 130} className="col-md-6 col-lg-4">
              <article className={`card-bright h-100 card--${p.color}`}>
                <div className="card-bright__icon">{p.icon}</div>
                <h3 className="h5 fw-bold">{p.title}</h3>
                <p className="text-secondary small">{p.summary}</p>
                <div className="d-flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------ SKILLS ---------------------------- */}
      <section className="container section">
        <Reveal>
          <SectionHead title="Skills Snapshot" to="/skills" cta="Full skill set" />
        </Reveal>
        <div className="row g-4">
          {skillGroups.map((g, idx) => (
            <Reveal key={g.group} delay={idx * 110} className="col-sm-6 col-lg-3">
              <div className={`skill-card skill--${g.color} h-100`}>
                <h3 className="skill-card__title">{g.group}</h3>
                <div className="d-flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span className="tag tag--solid" key={i}>
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------- EXPERIENCE -------------------------- */}
      <section className="container section">
        <Reveal>
          <SectionHead title="Experience" to="/experience" cta="Full timeline" />
        </Reveal>
        <ol className="timeline">
          {experience.map((e, idx) => (
            <Reveal as="li" key={e.company} delay={idx * 120}>
              <span className="timeline__period">{e.period}</span>
              <div className="fw-bold">
                {e.role} <span className="text-secondary fw-normal">@ {e.company}</span>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ------------------------------- CTA ------------------------------ */}
      <section className="container section pb-5">
        <Reveal>
          <div className="cta text-center">
            <h3 className="display-6 fw-bold mb-2">Have a firmware or IoT project in mind?</h3>
            <p className="mb-4 opacity-75">Let's build something that talks to the real world.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <a className="btn btn-light btn-lg fw-semibold" href={`mailto:${profile.email}`}>
                ✉️ Email Me
              </a>
              <a
                className="btn btn-outline-light btn-lg fw-semibold"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

function SectionHead({ title, to, cta }) {
  return (
    <div className="d-flex align-items-end justify-content-between mb-4">
      <h2 className="section-title">{title}</h2>
      <Link to={to} className="more-link">
        {cta} <span>→</span>
      </Link>
    </div>
  );
}

/* --------------------------------- STYLES ---------------------------------- */

const css = `
.home {
  --bg: #ffffff;
  --surface: #ffffff;
  --tint: #eef4ff;
  --line: #dbe7ff;
  --ink: #0b1f4d;
  --muted: #46577d;
  --navy: #1e3a8a;
  --royal: #1d4ed8;
  --azure: #0369a1;
  --cobalt: #3451c6;
  --sky: #38bdf8;
  position: relative;
  overflow-x: hidden;
  background: var(--bg);
  color: var(--ink);
  min-height: 100vh;
}
.home .text-secondary { color: var(--muted) !important; }

/* ---- Background glows ---- */
.blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .22; z-index: 0; pointer-events: none; }
.blob--one   { width: 420px; height: 420px; background: var(--sky);   top: -120px; right: -100px; animation: drift 14s ease-in-out infinite; }
.blob--two   { width: 360px; height: 360px; background: #93c5fd;      top: 520px;  left: -140px; animation: drift 17s ease-in-out infinite reverse; }
.blob--three { width: 380px; height: 380px; background: var(--royal); top: 1500px; right: -160px; animation: drift 19s ease-in-out infinite; }
@keyframes drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-50px) scale(1.12); } }

.home > section { position: relative; z-index: 1; }
.section { padding-top: 3.5rem; padding-bottom: 1rem; }

/* ---- Entry + scroll animations ---- */
.pop-in { opacity: 0; transform: translateY(24px); animation: popIn .7s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes popIn { to { opacity: 1; transform: none; } }

.reveal { opacity: 0; transform: translateY(36px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
.reveal.in { opacity: 1; transform: none; }

/* ---- Hero ---- */
.hero { padding-top: 4.5rem; padding-bottom: 2rem; }
.pill {
  display: inline-block; padding: .4rem 1rem; border-radius: 999px; font-weight: 600; font-size: .85rem;
  background: var(--surface); color: var(--ink); border: 2px solid var(--royal); box-shadow: 4px 4px 0 var(--royal);
}
.grad-text {
  background: linear-gradient(90deg, var(--navy), var(--royal), var(--azure), var(--cobalt), var(--navy));
  background-size: 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { to { background-position: 300% 0; } }

.typed { color: var(--royal); font-weight: 700; min-height: 2.2rem; }
.caret { display: inline-block; width: 3px; height: 1.6rem; margin-left: 4px; background: var(--sky); vertical-align: middle; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }

/* ---- Buttons ---- */
.btn-grad {
  color: #fff; border: 0; font-weight: 700; border-radius: 14px; padding: .8rem 1.6rem;
  background: linear-gradient(135deg, var(--royal), var(--navy));
  box-shadow: 0 10px 28px rgba(29, 78, 216, .3);
  transition: transform .2s ease, box-shadow .2s ease;
}
.btn-grad:hover, .btn-grad:active { color: #fff; transform: translateY(-3px) scale(1.03); box-shadow: 0 16px 34px rgba(29, 78, 216, .42); }
.btn-grad:active { background: var(--navy); }
.btn-outline-bright {
  font-weight: 700; border-radius: 14px; padding: .8rem 1.6rem; color: var(--royal);
  border: 2px solid var(--royal); background: transparent; transition: all .2s ease;
}
.btn-outline-bright:hover, .btn-outline-bright:active { background: var(--royal); border-color: var(--royal); color: #fff; transform: translateY(-3px); }

/* ---- Owner photo space ---- */
.photo-stage { position: relative; width: 100%; max-width: 360px; padding-bottom: 36px; }
.photo-spot {
  position: absolute; inset: -40px; z-index: 0; pointer-events: none;
  background: radial-gradient(closest-side, rgba(29,78,216,.28), rgba(56,189,248,.16) 55%, transparent 75%);
  animation: breathe 5s ease-in-out infinite;
}
@keyframes breathe { 0%,100% { transform: scale(1); opacity: .85; } 50% { transform: scale(1.08); opacity: 1; } }

.photo-frame {
  position: relative; z-index: 2; padding: 6px; border-radius: 30px; overflow: hidden; isolation: isolate;
  box-shadow: 0 30px 60px rgba(30,58,138,.25);
}
/* spinning gradient border */
.photo-frame::before {
  content: ""; position: absolute; left: 50%; top: 50%; width: 200%; aspect-ratio: 1; z-index: 0;
  transform: translate(-50%, -50%);
  background: conic-gradient(var(--navy), var(--royal), var(--sky), #bfdbfe, var(--cobalt), var(--navy));
  animation: spinFrame 9s linear infinite;
}
@keyframes spinFrame { to { transform: translate(-50%, -50%) rotate(360deg); } }
/* white inner mat */
.photo-frame::after {
  content: ""; position: absolute; inset: 6px; z-index: 1; border-radius: 24px; background: var(--surface);
}
.photo-img, .photo-fallback {
  position: relative; z-index: 2; display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover;
  border-radius: 24px;
}
.photo-img { transition: transform .6s ease; clip-path: inset(0 round 24px); }
.photo-frame:hover .photo-img { transform: scale(1.04); }

.photo-fallback {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .6rem;
  background: linear-gradient(160deg, #dbeafe, var(--tint)); color: var(--ink);
}
.photo-fallback span { font-size: 4.5rem; font-weight: 800; letter-spacing: .05em;
  background: linear-gradient(135deg, var(--royal), var(--navy)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.photo-fallback small { color: var(--muted); font-size: .75rem; }

/* viewfinder corners */
.corner { position: absolute; z-index: 3; width: 26px; height: 26px; border: 3px solid #fff; opacity: .9; pointer-events: none; }
.corner--tl { top: 20px; left: 20px; border-right: 0; border-bottom: 0; border-radius: 8px 0 0 0; }
.corner--tr { top: 20px; right: 20px; border-left: 0; border-bottom: 0; border-radius: 0 8px 0 0; }
.corner--bl { bottom: 20px; left: 20px; border-right: 0; border-top: 0; border-radius: 0 0 0 8px; }
.corner--br { bottom: 20px; right: 20px; border-left: 0; border-top: 0; border-radius: 0 0 8px 0; }

/* name plate under the photo */
.photo-plate {
  position: absolute; z-index: 4; left: 50%; bottom: 0; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; text-align: center; white-space: nowrap;
  padding: .6rem 1.3rem; border-radius: 16px; background: var(--surface); border: 2px solid var(--royal);
  box-shadow: 4px 4px 0 var(--royal);
}
.photo-plate strong { font-size: .95rem; }
.photo-plate span { font-size: .72rem; color: var(--muted); }

.chip {
  position: absolute; z-index: 5; padding: .35rem .8rem; font-weight: 700; font-size: .8rem; color: #fff;
  border-radius: 999px; box-shadow: 0 8px 18px rgba(30,58,138,.25); animation: float 4s ease-in-out infinite;
}
.chip--1 { background: var(--navy);   top: 6%;  left: -6%; }
.chip--2 { background: var(--azure);  top: 22%; right: -8%; animation-delay: -1s; }
.chip--3 { background: var(--royal);  top: 58%; left: -10%; animation-delay: -2s; }
.chip--4 { background: var(--cobalt); top: 74%; right: -6%; animation-delay: -3s; }
@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }

/* ---- Stats ---- */
.stat {
  text-align: center; padding: 1.4rem 1rem; border-radius: 20px; color: #fff; height: 100%;
  transition: transform .25s ease; box-shadow: 0 12px 28px rgba(30,58,138,.2);
}
.stat:hover { transform: translateY(-6px) rotate(-1.5deg); }
.stat--navy   { background: linear-gradient(135deg, var(--navy), #172554); }
.stat--royal  { background: linear-gradient(135deg, var(--royal), var(--navy)); }
.stat--azure  { background: linear-gradient(135deg, var(--azure), #075985); }
.stat--cobalt { background: linear-gradient(135deg, var(--cobalt), #273c96); }
.stat__value { font-size: 2.2rem; font-weight: 800; line-height: 1.1; }
.stat__label { font-size: .85rem; font-weight: 600; opacity: .92; }

/* ---- Section heads ---- */
.section-title { font-weight: 800; font-size: 1.9rem; margin: 0; position: relative; display: inline-block; color: var(--ink); }
.section-title::after {
  content: ""; position: absolute; left: 0; bottom: -6px; height: 5px; width: 60%;
  border-radius: 5px; background: linear-gradient(90deg, var(--royal), var(--sky));
}
.more-link { font-weight: 700; color: var(--royal); text-decoration: none; }
.more-link span { display: inline-block; transition: transform .2s ease; }
.more-link:hover { color: var(--navy); }
.more-link:hover span { transform: translateX(6px); }

/* ---- Project cards ---- */
.card-bright {
  position: relative; background: var(--surface); color: var(--ink); border-radius: 22px; padding: 1.6rem;
  border: 2px solid var(--accent, var(--royal));
  box-shadow: 6px 6px 0 var(--accent, var(--royal)); transition: transform .25s ease, box-shadow .25s ease;
}
.card-bright:hover { transform: translate(-4px,-4px); box-shadow: 10px 10px 0 var(--accent, var(--royal)); }
.card--navy  { --accent: var(--navy); }
.card--royal { --accent: var(--royal); }
.card--azure { --accent: var(--azure); }
.card-bright__icon {
  width: 52px; height: 52px; display: grid; place-items: center; font-size: 1.6rem; border-radius: 14px;
  background: var(--tint); border: 2px solid var(--accent); margin-bottom: 1rem; animation: wiggle 3s ease-in-out infinite;
}
@keyframes wiggle { 0%,100% { transform: rotate(0); } 10% { transform: rotate(-10deg); } 20% { transform: rotate(10deg); } 30% { transform: rotate(0); } }

.tag { font-size: .72rem; font-weight: 700; padding: .25rem .65rem; border-radius: 999px; background: var(--tint); color: var(--navy); }

/* ---- Skills ---- */
.skill-card { border-radius: 20px; padding: 1.4rem; background: var(--surface); border: 2px solid var(--c); transition: transform .25s ease, background .25s ease; }
.skill-card:hover { transform: translateY(-6px); background: var(--tint); }
.skill--navy   { --c: var(--navy); }
.skill--royal  { --c: var(--royal); }
.skill--azure  { --c: var(--azure); }
.skill--cobalt { --c: var(--cobalt); }
.skill-card__title { font-size: .85rem; text-transform: uppercase; letter-spacing: .08em; font-weight: 800; color: var(--c); margin-bottom: 1rem; }
.tag--solid { background: var(--c); color: #fff; transition: transform .15s ease; }
.tag--solid:hover { transform: scale(1.12) rotate(-3deg); }

/* ---- Timeline ---- */
.timeline { list-style: none; margin: 0; padding: 0 0 0 28px; position: relative; }
.timeline::before {
  content: ""; position: absolute; left: 7px; top: 6px; bottom: 6px; width: 4px; border-radius: 4px;
  background: linear-gradient(var(--navy), var(--royal), var(--sky));
}
.timeline li { position: relative; padding-bottom: 1.6rem; }
.timeline li::before {
  content: ""; position: absolute; left: -28px; top: 6px; width: 18px; height: 18px; border-radius: 50%;
  background: var(--bg); border: 4px solid var(--navy); animation: pulse 2.4s ease-out infinite;
}
.timeline li:nth-child(2)::before { border-color: var(--royal); }
.timeline li:nth-child(3)::before { border-color: var(--azure); }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(29,78,216,.45); } 70%,100% { box-shadow: 0 0 0 14px rgba(29,78,216,0); } }
.timeline__period { display: inline-block; font-size: .78rem; font-weight: 700; padding: .15rem .6rem; border-radius: 6px; background: var(--tint); border: 1px solid var(--line); color: var(--navy); margin-bottom: .3rem; }

/* ---- CTA ---- */
.cta {
  color: #fff; padding: 3.5rem 1.5rem; border-radius: 30px; position: relative; overflow: hidden;
  background: linear-gradient(120deg, var(--navy), var(--royal), var(--azure), var(--navy));
  background-size: 300% 300%; animation: gradMove 12s ease infinite;
  box-shadow: 0 24px 60px rgba(29, 78, 216, .28);
}
@keyframes gradMove { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

/* ---- Small screens ---- */
@media (max-width: 575px) {
  .chip--1 { left: 0; } .chip--2 { right: 0; } .chip--3 { left: 0; } .chip--4 { right: 0; }
}

/* ---- Accessibility: respect reduced motion ---- */
@media (prefers-reduced-motion: reduce) {
  .home *, .home *::before, .home *::after { animation: none !important; transition: none !important; }
  .pop-in, .reveal { opacity: 1 !important; transform: none !important; }
}
`;