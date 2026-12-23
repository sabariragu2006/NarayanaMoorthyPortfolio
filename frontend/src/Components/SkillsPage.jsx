import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/* ---------------------------------- DATA ---------------------------------- */

const filters = ["All", "Languages", "Hardware", "Firmware", "Connectivity", "Tools", "Backend"];

const skillGroups = [
  {
    title: "Programming",
    filter: "Languages",
    icon: "💻",
    color: "navy",
    blurb: "From bare-metal firmware to backend services.",
    items: ["Embedded C", "C", "C#", "Python"],
  },
  {
    title: "Microcontrollers",
    filter: "Hardware",
    icon: "🧠",
    color: "royal",
    blurb: "8-bit and 32-bit platforms, plus Wi-Fi capable SoCs.",
    items: ["PIC16F877A", "STM32F103", "STM32F446RE", "ESP32", "ESP8266"],
  },
  {
    title: "Peripherals",
    filter: "Hardware",
    icon: "🔌",
    color: "azure",
    blurb: "Configured and debugged through real project work.",
    items: ["GPIO", "UART", "SPI", "I2C", "ADC", "PWM"],
  },
  {
    title: "Firmware Development",
    filter: "Firmware",
    icon: "⚙️",
    color: "cobalt",
    blurb: "HAL-level and register-level, down to status flags.",
    items: ["STM32 HAL", "CMSIS", "Bare-metal / Register-level", "Peripheral Configuration", "Firmware Debugging", "FreeRTOS"],
  },
  {
    title: "Communication",
    filter: "Connectivity",
    icon: "📡",
    color: "navy",
    blurb: "Wired and wireless protocols for connected devices.",
    items: ["MQTT", "TCP/IP", "Ethernet", "RS232", "RS485", "Modbus RTU"],
  },
  {
    title: "IDEs & Tools",
    filter: "Tools",
    icon: "🛠️",
    color: "royal",
    blurb: "The everyday toolbox for building and shipping firmware.",
    items: ["MPLAB IDE", "STM32CubeIDE", "Arduino IDE", "Visual Studio", "Git", "Linux"],
  },
  {
    title: "Backend & Data",
    filter: "Backend",
    icon: "🗄️",
    color: "azure",
    blurb: "Supporting services that collect and store device data.",
    items: ["ASP.NET MVC", "Python Flask", "REST APIs", "SQL Server", "MongoDB"],
  },
];

const inAction = [
  {
    skill: "I2C",
    title: "Sensor bring-up on STM32F446RE",
    text: "Register-level I2C validated by reading the BMP280 chip-ID register (0xD0) and receiving 0x58.",
    color: "navy",
  },
  {
    skill: "MQTT + Ethernet",
    title: "ESP32 Smart Locker",
    text: "Remote locker control through an ENC28J60 Ethernet module, relay multiplexing and MQTT messaging.",
    color: "royal",
  },
  {
    skill: "RS485 / Modbus RTU",
    title: "Smart Energy Monitoring",
    text: "Selec MFM383A energy meters read through USR-M100 gateways, with Flask and MongoDB analytics.",
    color: "azure",
  },
  {
    skill: "Sensor + ESP32",
    title: "Thermal Occupancy Detection",
    text: "AMG8833 readings processed on an ESP32 to detect occupied or unoccupied rooms, reported over MQTT.",
    color: "cobalt",
  },
];

const focus = [
  { label: "Firmware Coding", icon: "⌨️" },
  { label: "Peripheral Configuration", icon: "🎛️" },
  { label: "Communication Timing", icon: "⏱️" },
  { label: "Hardware Troubleshooting", icon: "🔎" },
  { label: "Testing & Deployment", icon: "🚀" },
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
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* -------------------------------- COMPONENT -------------------------------- */

export default function SkillsPage() {
  const [active, setActive] = useState("All");

  const visible = skillGroups.filter((g) => active === "All" || g.filter === active);
  const totalSkills = skillGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <main className="skills-page" data-bs-theme="light">
      <style>{css}</style>

      <div className="blob blob--one" />
      <div className="blob blob--two" />
      <div className="blob blob--three" />

      {/* ------------------------------ HEADER ----------------------------- */}
      <section className="container sp-header text-center">
        <span className="pill pop-in" style={{ animationDelay: "0.05s" }}>
          🧰 Skills & Tech Stack
        </span>
        <h1 className="display-4 fw-bold mt-3 pop-in" style={{ animationDelay: "0.15s" }}>
          What I <span className="grad-text">work with</span>
        </h1>
        <p className="lead text-secondary mx-auto mt-3 pop-in" style={{ animationDelay: "0.3s", maxWidth: 640 }}>
          From register-level STM32 firmware to MQTT and Modbus connected devices, these are the tools,
          chips and protocols I use to take hardware from the bench to the field.
        </p>

        <div className="sp-counts pop-in" style={{ animationDelay: "0.45s" }}>
          <div>
            <strong>{totalSkills}</strong>
            <span>Skills & tools</span>
          </div>
          <div>
            <strong>{skillGroups.length}</strong>
            <span>Categories</span>
          </div>
          <div>
            <strong>5</strong>
            <span>Microcontroller families</span>
          </div>
        </div>
      </section>

      {/* ------------------------------ FILTERS ---------------------------- */}
      <section className="container">
        <div className="filters pop-in" style={{ animationDelay: "0.55s" }} role="tablist" aria-label="Filter skills">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={active === f}
              className={`filter-btn ${active === f ? "active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* ------------------------------ GRID ------------------------------- */}
      <section className="container sp-section">
        {/* key forces the cards to replay their entrance when the filter changes */}
        <div className="row g-4" key={active}>
          {visible.map((g, idx) => (
            <div key={g.title} className="col-md-6 col-lg-4">
              <article
                className={`skill-card skill--${g.color} h-100`}
                style={{ animationDelay: `${idx * 90}ms` }}
              >
                <div className="skill-card__head">
                  <span className="skill-card__icon">{g.icon}</span>
                  <div>
                    <h3 className="skill-card__title">{g.title}</h3>
                    <span className="skill-card__count">{g.items.length} skills</span>
                  </div>
                </div>
                <p className="text-secondary small mb-3">{g.blurb}</p>
                <div className="d-flex flex-wrap gap-2">
                  {g.items.map((item, i) => (
                    <span
                      className="chip-skill"
                      key={item}
                      style={{ animationDelay: `${idx * 90 + 250 + i * 60}ms` }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------- IN ACTION ---------------------------- */}
      <section className="container sp-section">
        <Reveal>
          <h2 className="section-title mb-2">Skills in action</h2>
          <p className="text-secondary mb-4">Where these skills show up in real project work.</p>
        </Reveal>
        <div className="row g-4">
          {inAction.map((a, idx) => (
            <div className="col-md-6" key={a.title}>
              <Reveal delay={idx * 110} className="h-100">
                <div className={`action-card action--${a.color} h-100`}>
                  <span className="action-card__skill">{a.skill}</span>
                  <h3 className="h5 fw-bold mt-3">{a.title}</h3>
                  <p className="text-secondary small mb-0">{a.text}</p>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------ FOCUS ------------------------------ */}
      <section className="container sp-section">
        <Reveal>
          <h2 className="section-title mb-4">Where I focus</h2>
        </Reveal>
        <div className="focus-row">
          {focus.map((f, idx) => (
            <Reveal key={f.label} delay={idx * 90}>
              <div className="focus-item">
                <span>{f.icon}</span>
                {f.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------- */}
      <section className="container sp-section pb-5">
        <Reveal>
          <div className="cta text-center">
            <h3 className="display-6 fw-bold mb-2">See these skills in real projects</h3>
            <p className="mb-4 opacity-75">Or tell me about the device you want to build.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/projects" className="btn btn-light btn-lg fw-semibold">
                View Projects 🚀
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-lg fw-semibold">
                Contact Me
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
.skills-page {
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
  min-height: calc(100vh - 72px);
}
.skills-page .text-secondary { color: var(--muted) !important; }
.skills-page > section { position: relative; z-index: 1; }

/* ---- Background glows ---- */
.skills-page .blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .22; z-index: 0; pointer-events: none; }
.skills-page .blob--one   { width: 420px; height: 420px; background: var(--sky);   top: -120px; right: -100px; left: auto; animation: drift 14s ease-in-out infinite; }
.skills-page .blob--two   { width: 360px; height: 360px; background: #93c5fd;      top: 700px;  left: -140px; right: auto; animation: drift 17s ease-in-out infinite reverse; }
.skills-page .blob--three { width: 380px; height: 380px; background: var(--royal); top: 1500px; right: -160px; left: auto; animation: drift 19s ease-in-out infinite; }
@keyframes drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-50px) scale(1.12); } }

/* ---- Animations ---- */
.pop-in { opacity: 0; transform: translateY(24px); animation: popIn .7s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes popIn { to { opacity: 1; transform: none; } }
.reveal { opacity: 0; transform: translateY(36px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
.reveal.in { opacity: 1; transform: none; }

/* ---- Header ---- */
.sp-header { padding-top: 4rem; padding-bottom: 2rem; }
.skills-page .pill {
  display: inline-block; padding: .4rem 1rem; border-radius: 999px; font-weight: 600; font-size: .85rem;
  background: var(--surface); color: var(--ink); border: 2px solid var(--royal); box-shadow: 4px 4px 0 var(--royal);
}
.skills-page .grad-text {
  background: linear-gradient(90deg, var(--navy), var(--royal), var(--azure), var(--cobalt), var(--navy));
  background-size: 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { to { background-position: 300% 0; } }

.sp-counts { display: flex; justify-content: center; gap: 2.5rem; flex-wrap: wrap; margin-top: 2rem; }
.sp-counts div { display: flex; flex-direction: column; }
.sp-counts strong { font-size: 2rem; font-weight: 800; line-height: 1; color: var(--royal); }
.sp-counts span { font-size: .8rem; color: var(--muted); font-weight: 600; margin-top: .3rem; }

/* ---- Filters ---- */
.filters { display: flex; flex-wrap: wrap; justify-content: center; gap: .6rem; padding: 1rem 0 .5rem; }
.filter-btn {
  border: 2px solid var(--line); background: var(--surface); color: var(--muted); font-weight: 700; font-size: .9rem;
  padding: .5rem 1.15rem; border-radius: 999px; cursor: pointer; transition: all .2s ease;
}
.filter-btn:hover { color: var(--navy); border-color: var(--royal); transform: translateY(-2px); }
.filter-btn.active, .filter-btn.active:hover {
  color: #fff; border-color: transparent;
  background: linear-gradient(135deg, var(--royal), var(--navy));
  box-shadow: 0 10px 28px rgba(29, 78, 216, .3);
}

.sp-section { padding-top: 2.5rem; padding-bottom: 1rem; }
.skills-page .section-title { font-weight: 800; font-size: 1.9rem; margin: 0; position: relative; display: inline-block; color: var(--ink); }
.skills-page .section-title::after {
  content: ""; position: absolute; left: 0; bottom: -6px; height: 5px; width: 60%;
  border-radius: 5px; background: linear-gradient(90deg, var(--royal), var(--sky));
}

/* ---- Accent colors ---- */
.skills-page .skill--navy,   .skills-page .action--navy   { --c: var(--navy); }
.skills-page .skill--royal,  .skills-page .action--royal  { --c: var(--royal); }
.skills-page .skill--azure,  .skills-page .action--azure  { --c: var(--azure); }
.skills-page .skill--cobalt, .skills-page .action--cobalt { --c: var(--cobalt); }

/* ---- Skill cards ---- */
.skills-page .skill-card {
  background: var(--surface); border: 2px solid var(--c); border-radius: 22px; padding: 1.5rem;
  box-shadow: 6px 6px 0 var(--c); opacity: 0; transform: translateY(26px) scale(.96);
  animation: cardIn .6s cubic-bezier(.2,.8,.2,1) forwards;
  transition: transform .25s ease, box-shadow .25s ease;
}
@keyframes cardIn { to { opacity: 1; transform: none; } }
.skills-page .skill-card:hover { transform: translate(-4px,-4px); box-shadow: 10px 10px 0 var(--c); }

.skills-page .skill-card__head { display: flex; align-items: center; gap: .9rem; margin-bottom: .9rem; }
.skills-page .skill-card__icon {
  width: 52px; height: 52px; display: grid; place-items: center; font-size: 1.6rem; border-radius: 14px;
  background: var(--tint); border: 2px solid var(--c); animation: wiggle 3.5s ease-in-out infinite;
}
@keyframes wiggle { 0%,100% { transform: rotate(0); } 10% { transform: rotate(-10deg); } 20% { transform: rotate(10deg); } 30% { transform: rotate(0); } }
.skills-page .skill-card__title { font-size: 1.05rem; font-weight: 800; margin: 0; color: var(--ink); text-transform: none; letter-spacing: normal; }
.skills-page .skill-card__count { font-size: .72rem; font-weight: 700; color: var(--c); text-transform: uppercase; letter-spacing: .06em; }

.chip-skill {
  font-size: .78rem; font-weight: 700; padding: .3rem .8rem; border-radius: 999px;
  background: var(--tint); color: var(--navy); border: 1px solid var(--line);
  opacity: 0; transform: scale(.7); animation: chipPop .45s cubic-bezier(.3,1.6,.5,1) forwards;
  transition: background .2s ease, color .2s ease, transform .2s ease;
}
@keyframes chipPop { to { opacity: 1; transform: scale(1); } }
.chip-skill:hover { background: var(--c); color: #fff; transform: translateY(-2px) rotate(-3deg) !important; }

/* ---- Skills in action ---- */
.action-card {
  background: var(--surface); border-radius: 20px; padding: 1.5rem; border: 2px solid var(--line);
  border-left: 6px solid var(--c); transition: transform .25s ease, border-color .25s ease, background .25s ease;
}
.action-card:hover { transform: translateY(-5px); border-color: var(--c); background: var(--tint); }
.action-card__skill {
  display: inline-block; font-size: .75rem; font-weight: 800; padding: .25rem .75rem; border-radius: 8px;
  background: var(--c); color: #fff; letter-spacing: .03em;
}

/* ---- Focus ---- */
.focus-row { display: flex; flex-wrap: wrap; gap: .9rem; }
.focus-item {
  display: inline-flex; align-items: center; gap: .6rem; font-weight: 700; padding: .75rem 1.2rem;
  background: var(--tint); color: var(--navy); border: 2px solid var(--line); border-radius: 16px;
  transition: transform .2s ease, border-color .2s ease;
}
.focus-item span { font-size: 1.3rem; }
.focus-item:hover { transform: translateY(-4px) rotate(-1.5deg); border-color: var(--royal); }

/* ---- CTA ---- */
.skills-page .cta {
  color: #fff; padding: 3.5rem 1.5rem; border-radius: 30px; position: relative; overflow: hidden;
  background: linear-gradient(120deg, var(--navy), var(--royal), var(--azure), var(--navy));
  background-size: 300% 300%; animation: gradMove 12s ease infinite;
  box-shadow: 0 24px 60px rgba(29, 78, 216, .28);
}
@keyframes gradMove { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

/* ---- Accessibility: respect reduced motion ---- */
@media (prefers-reduced-motion: reduce) {
  .skills-page *, .skills-page *::before, .skills-page *::after { animation: none !important; transition: none !important; }
  .skills-page .pop-in, .skills-page .reveal, .skills-page .skill-card, .skills-page .chip-skill { opacity: 1 !important; transform: none !important; }
}
`;