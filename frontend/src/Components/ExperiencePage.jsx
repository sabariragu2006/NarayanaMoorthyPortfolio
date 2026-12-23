import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/* ---------------------------------- DATA ---------------------------------- */

const jobs = [
  {
    role: "IoT Developer",
    company: "Moiterworkz STT Paytech",
    period: "Apr 2026 – Nov 2026",
    icon: "📟",
    color: "navy",
    latest: true,
    points: [
      "Supported IoT and embedded product development activities, including firmware development, device integration, testing and deployment.",
      "Collaborated with cross-functional teams on connected-device solutions.",
    ],
    tags: ["Firmware Development", "Device Integration", "Testing", "Deployment"],
  },
  {
    role: "IoT Developer",
    company: "Freedom Software Solutions",
    period: "May 2024 – Apr 2026",
    icon: "🏭",
    color: "royal",
    points: [
      "Developed ESP32 and ESP8266 firmware for industrial IoT products.",
      "Implemented MQTT, Ethernet, RS232, RS485 and Modbus RTU communication for connected devices.",
      "Developed supporting backend applications using ASP.NET MVC, C#, Python Flask, SQL Server and MongoDB.",
      "Performed firmware debugging, hardware validation, testing, deployment and customer support.",
    ],
    tags: ["ESP32", "ESP8266", "MQTT", "Ethernet", "RS232", "RS485", "Modbus RTU", "ASP.NET MVC", "C#", "Flask", "SQL Server", "MongoDB"],
  },
  {
    role: "Embedded Developer",
    company: "Polenza Tech Solutions",
    period: "Dec 2022 – Apr 2024",
    icon: "🔧",
    color: "azure",
    points: [
      "Developed embedded firmware using Embedded C for ESP32 and STM32 platforms, integrating microcontroller peripherals and external hardware as required by project specifications.",
      "Implemented and debugged UART, SPI and I2C interfaces; integrated sensors and Ethernet modules and validated hardware–firmware communication.",
      "Performed hardware validation, firmware troubleshooting, device testing and field-deployment support.",
    ],
    tags: ["Embedded C", "ESP32", "STM32", "UART", "SPI", "I2C", "Ethernet", "Sensors"],
  },
];

const education = [
  { degree: "Diploma", field: "Electronics and Communication Engineering", school: "Bhakthavatsalam Polytechnic College", years: "2014 – 2017", color: "azure" },
  { degree: "B.E.", field: "Electronics and Communication Engineering", school: "Shri Andal Alagar College of Engineering", years: "2017 – 2020", color: "royal" },
  { degree: "M.E.", field: "Embedded System Technologies", school: "Saveetha Engineering College", years: "2021 – 2023", color: "navy" },
];

const strengths = [
  { icon: "🐞", label: "Firmware debugging" },
  { icon: "🧪", label: "Hardware validation" },
  { icon: "✅", label: "Testing & deployment" },
  { icon: "🛰️", label: "Field & customer support" },
  { icon: "🤝", label: "Cross-functional teamwork" },
];

/* --------------------------------- HOOKS ---------------------------------- */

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
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// from: "up" | "left" | "right"
function Reveal({ children, delay = 0, className = "", from = "up" }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal reveal--${from} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

// 0 -> 1 as the timeline scrolls through the viewport
function useScrollProgress(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      setP(Math.min(1, Math.max(0, (mid - r.top) / r.height)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return p;
}

/* -------------------------------- COMPONENT -------------------------------- */

export default function ExperiencePage() {
  const tlRef = useRef(null);
  const progress = useScrollProgress(tlRef);

  return (
    <main className="exp-page" data-bs-theme="light">
      <style>{css}</style>

      <div className="blob blob--one" />
      <div className="blob blob--two" />
      <div className="blob blob--three" />

      {/* ------------------------------ HEADER ----------------------------- */}
      <section className="container ep-header text-center">
        <span className="pill pop-in" style={{ animationDelay: "0.05s" }}>
          💼 Experience
        </span>
        <h1 className="display-4 fw-bold mt-3 pop-in" style={{ animationDelay: "0.15s" }}>
          My <span className="grad-text">journey</span> so far
        </h1>
        <p className="lead text-secondary mx-auto mt-3 pop-in" style={{ animationDelay: "0.3s", maxWidth: 660 }}>
          3.5+ years building firmware and connected devices, from STM32 and ESP32 bring-up to
          industrial IoT products running in the field.
        </p>

        <div className="ep-counts pop-in" style={{ animationDelay: "0.45s" }}>
          <div>
            <strong>3.5+</strong>
            <span>Years of experience</span>
          </div>
          <div>
            <strong>{jobs.length}</strong>
            <span>Companies</span>
          </div>
          <div>
            <strong>{education.length}</strong>
            <span>Qualifications</span>
          </div>
        </div>
      </section>

      {/* ------------------------------ TIMELINE --------------------------- */}
      <section className="container ep-section">
        <div className="tl" ref={tlRef}>
          <div className="tl__line">
            <div className="tl__fill" style={{ height: `${progress * 100}%` }} />
          </div>

          {jobs.map((j, idx) => (
            <div className={`tl-item tl-item--${idx % 2 === 0 ? "left" : "right"} job--${j.color}`} key={j.company}>
              <span className="tl-dot" />
              <Reveal from={idx % 2 === 0 ? "left" : "right"} delay={80}>
                <article className="job-card">
                  <div className="d-flex align-items-start justify-content-between gap-3 mb-2">
                    <div className="job-card__icon">{j.icon}</div>
                    <div className="d-flex flex-wrap justify-content-end gap-2">
                      {j.latest && <span className="badge-latest">★ Latest</span>}
                      <span className="job-card__period">{j.period}</span>
                    </div>
                  </div>

                  <h2 className="h4 fw-bold mb-0">{j.role}</h2>
                  <p className="job-card__company">@ {j.company}</p>

                  <ul className="job-card__list">
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>

                  <div className="d-flex flex-wrap gap-2">
                    {j.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* ----------------------------- STRENGTHS --------------------------- */}
      <section className="container ep-section">
        <Reveal>
          <h2 className="section-title mb-4">What I bring to every role</h2>
        </Reveal>
        <div className="strength-row">
          {strengths.map((s, idx) => (
            <Reveal key={s.label} delay={idx * 80}>
              <div className="strength">
                <span>{s.icon}</span>
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ----------------------------- EDUCATION --------------------------- */}
      <section className="container ep-section">
        <Reveal>
          <h2 className="section-title mb-4">Education</h2>
        </Reveal>
        <div className="edu-row">
          {education.map((e, idx) => (
            <div className="edu-wrap" key={e.degree}>
              <Reveal delay={idx * 140} className="h-100">
                <div className={`edu-card edu--${e.color} h-100`}>
                  <span className="edu-card__step">Step {idx + 1}</span>
                  <div className="edu-card__degree">{e.degree}</div>
                  <h3 className="h6 fw-bold">{e.field}</h3>
                  <p className="text-secondary small mb-2">{e.school}</p>
                  <span className="edu-card__years">{e.years}</span>
                </div>
              </Reveal>
              {idx < education.length - 1 && <span className="edu-arrow">→</span>}
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------- */}
      <section className="container ep-section pb-5">
        <Reveal>
          <div className="cta text-center">
            <h3 className="display-6 fw-bold mb-2">Let's work together</h3>
            <p className="mb-4 opacity-75">See what I've built, or get in touch about your next device.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/projects" className="btn btn-light btn-lg fw-semibold">
                View Projects 🚀
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-lg fw-semibold">
                Contact Me ✉️
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

/* --------------------------------- STYLES ---------------------------------- */

const css = `
.exp-page {
  --bg: #ffffff; --surface: #ffffff; --tint: #eef4ff; --line: #dbe7ff; --ink: #0b1f4d; --muted: #46577d;
  --navy: #1e3a8a; --royal: #1d4ed8; --azure: #0369a1; --cobalt: #3451c6; --sky: #38bdf8;
  position: relative;
  overflow-x: hidden;
  background: var(--bg);
  color: var(--ink);
  min-height: calc(100vh - 72px);
}
.exp-page .text-secondary { color: var(--muted) !important; }
.exp-page > section { position: relative; z-index: 1; }

/* ---- Background glows ---- */
.exp-page .blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .22; z-index: 0; pointer-events: none; }
.exp-page .blob--one   { width: 420px; height: 420px; background: var(--sky);   top: -120px; right: -100px; animation: drift 14s ease-in-out infinite; }
.exp-page .blob--two   { width: 360px; height: 360px; background: #93c5fd;      top: 700px;  left: -140px; animation: drift 17s ease-in-out infinite reverse; }
.exp-page .blob--three { width: 380px; height: 380px; background: var(--royal); top: 1500px; right: -160px; animation: drift 19s ease-in-out infinite; }
@keyframes drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-50px) scale(1.12); } }

/* ---- Animations ---- */
.pop-in { opacity: 0; transform: translateY(24px); animation: popIn .7s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes popIn { to { opacity: 1; transform: none; } }
.reveal { opacity: 0; transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
.reveal--up    { transform: translateY(36px); }
.reveal--left  { transform: translateX(-48px); }
.reveal--right { transform: translateX(48px); }
.reveal.in { opacity: 1; transform: none; }

/* ---- Header ---- */
.ep-header { padding-top: 4rem; padding-bottom: 1rem; }
.ep-section { padding-top: 2.5rem; padding-bottom: 1rem; }
.exp-page .pill {
  display: inline-block; padding: .4rem 1rem; border-radius: 999px; font-weight: 600; font-size: .85rem;
  background: var(--surface); color: var(--ink); border: 2px solid var(--royal); box-shadow: 4px 4px 0 var(--royal);
}
.exp-page .grad-text {
  background: linear-gradient(90deg, var(--navy), var(--royal), var(--azure), var(--cobalt), var(--navy));
  background-size: 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { to { background-position: 300% 0; } }

.ep-counts { display: flex; justify-content: center; gap: 2.5rem; flex-wrap: wrap; margin-top: 2rem; }
.ep-counts div { display: flex; flex-direction: column; }
.ep-counts strong { font-size: 2rem; font-weight: 800; line-height: 1; color: var(--royal); }
.ep-counts span { font-size: .8rem; color: var(--muted); font-weight: 600; margin-top: .3rem; }

.exp-page .section-title { font-weight: 800; font-size: 1.9rem; margin: 0; position: relative; display: inline-block; color: var(--ink); }
.exp-page .section-title::after {
  content: ""; position: absolute; left: 0; bottom: -6px; height: 5px; width: 60%;
  border-radius: 5px; background: linear-gradient(90deg, var(--royal), var(--sky));
}

/* ---- Timeline ---- */
.tl { position: relative; padding: 1rem 0; }
.tl__line { position: absolute; top: 0; bottom: 0; left: 22px; width: 4px; border-radius: 4px; background: var(--line); }
.tl__fill {
  width: 100%; border-radius: 4px; background: linear-gradient(var(--navy), var(--royal), var(--sky));
  box-shadow: 0 0 14px rgba(29, 78, 216, .4); transition: height .15s linear;
}
.tl-item { position: relative; padding: 0 0 2.5rem 3.4rem; }
.job--navy  { --c: var(--navy); }
.job--royal { --c: var(--royal); }
.job--azure { --c: var(--azure); }
.tl-dot {
  position: absolute; left: 11px; top: 28px; width: 26px; height: 26px; border-radius: 50%;
  background: var(--bg); border: 5px solid var(--c); z-index: 2; animation: pulse 2.4s ease-out infinite;
}
@keyframes pulse {
  0%   { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 60%, transparent); }
  70%, 100% { box-shadow: 0 0 0 16px transparent; }
}

.job-card {
  background: var(--surface); border: 2px solid var(--c); border-radius: 22px; padding: 1.6rem;
  box-shadow: 6px 6px 0 var(--c); transition: transform .25s ease, box-shadow .25s ease;
}
.job-card:hover { transform: translate(-4px,-4px); box-shadow: 10px 10px 0 var(--c); }
.job-card__icon {
  width: 54px; height: 54px; display: grid; place-items: center; font-size: 1.7rem; border-radius: 15px;
  background: var(--tint); border: 2px solid var(--c); animation: wiggle 3.5s ease-in-out infinite;
}
@keyframes wiggle { 0%,100% { transform: rotate(0); } 10% { transform: rotate(-10deg); } 20% { transform: rotate(10deg); } 30% { transform: rotate(0); } }
.job-card__period { font-size: .78rem; font-weight: 800; padding: .3rem .75rem; border-radius: 8px; background: var(--c); color: #fff; white-space: nowrap; }
.badge-latest { font-size: .72rem; font-weight: 800; padding: .3rem .65rem; border-radius: 8px; letter-spacing: .04em; color: var(--c); border: 1.5px solid var(--c); }
.job-card__company { font-weight: 700; color: var(--c); margin-bottom: 1rem; }
.job-card__list { padding-left: 1.2rem; margin-bottom: 1.2rem; }
.job-card__list li { margin-bottom: .5rem; color: var(--muted); font-size: .95rem; }
.job-card__list li::marker { color: var(--c); }
.exp-page .tag { font-size: .72rem; font-weight: 700; padding: .25rem .65rem; border-radius: 999px; background: var(--tint); color: var(--navy); }

/* ---- Desktop: centre line, alternating sides ---- */
@media (min-width: 992px) {
  .tl__line { left: 50%; transform: translateX(-50%); }
  .tl-item { width: 50%; padding: 0 3rem 2.5rem 0; }
  .tl-item--right { margin-left: 50%; padding: 0 0 2.5rem 3rem; }
  .tl-dot { left: auto; right: -13px; }
  .tl-item--right .tl-dot { right: auto; left: -13px; }
}

/* ---- Strengths ---- */
.strength-row { display: flex; flex-wrap: wrap; gap: .9rem; }
.strength {
  display: inline-flex; align-items: center; gap: .6rem; font-weight: 700; padding: .75rem 1.2rem;
  background: var(--tint); color: var(--navy); border: 2px solid var(--line); border-radius: 16px;
  transition: transform .2s ease, border-color .2s ease;
}
.strength span { font-size: 1.3rem; }
.strength:hover { transform: translateY(-4px) rotate(-1.5deg); border-color: var(--royal); }

/* ---- Education ---- */
.edu-row { display: flex; flex-direction: column; gap: 1rem; }
.edu-wrap { display: flex; flex-direction: column; align-items: stretch; gap: 1rem; flex: 1; }
.edu-arrow { align-self: center; font-size: 1.8rem; font-weight: 800; color: var(--royal); transform: rotate(90deg); animation: nudge 1.6s ease-in-out infinite; }
@keyframes nudge { 0%,100% { translate: 0 0; } 50% { translate: 0 6px; } }
.edu--azure { --c: var(--azure); }
.edu--royal { --c: var(--royal); }
.edu--navy  { --c: var(--navy); }
.edu-card { background: var(--surface); border: 2px solid var(--c); border-radius: 20px; padding: 1.5rem; position: relative; transition: transform .25s ease, background .25s ease; }
.edu-card:hover { transform: translateY(-6px); background: var(--tint); }
.edu-card__step { font-size: .7rem; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: var(--c); }
.edu-card__degree { font-size: 2.4rem; font-weight: 800; line-height: 1.1; margin: .3rem 0 .5rem; color: var(--c); }
.edu-card__years { display: inline-block; font-size: .75rem; font-weight: 800; padding: .2rem .65rem; border-radius: 6px; background: var(--c); color: #fff; }

@media (min-width: 768px) {
  .edu-row { flex-direction: row; align-items: stretch; }
  .edu-wrap { flex-direction: row; align-items: stretch; }
  .edu-wrap > .reveal { flex: 1; }
  .edu-arrow { transform: none; animation: nudgeX 1.6s ease-in-out infinite; align-self: center; }
}
@keyframes nudgeX { 0%,100% { translate: 0 0; } 50% { translate: 6px 0; } }

/* ---- CTA ---- */
.exp-page .cta {
  color: #fff; padding: 3.5rem 1.5rem; border-radius: 30px; position: relative; overflow: hidden;
  background: linear-gradient(120deg, var(--navy), var(--royal), var(--azure), var(--navy));
  background-size: 300% 300%; animation: gradMove 12s ease infinite;
  box-shadow: 0 24px 60px rgba(29, 78, 216, .28);
}
@keyframes gradMove { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

/* ---- Accessibility: respect reduced motion ---- */
@media (prefers-reduced-motion: reduce) {
  .exp-page *, .exp-page *::before, .exp-page *::after { animation: none !important; transition: none !important; }
  .pop-in, .reveal { opacity: 1 !important; transform: none !important; }
}
`;