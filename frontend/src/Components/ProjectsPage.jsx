import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/* ---------------------------------- DATA ---------------------------------- */

const filters = ["All", "Firmware", "IoT", "Industrial", "Backend"];

const projects = [
  {
    id: "stm32-register-level",
    title: "STM32F446RE Register-Level Development",
    icon: "🔬",
    color: "navy",
    featured: true,
    categories: ["Firmware"],
    summary:
      "Bare-metal firmware for the 32-bit STM32F446RE, written against CMSIS device definitions with direct peripheral-register access instead of HAL peripheral APIs.",
    highlights: [
      "Wrote and debugged Embedded C firmware in STM32CubeIDE using direct register access.",
      "Configured and troubleshot GPIO, ADC, PWM, UART and I2C, inspecting status flags and communication sequences while debugging.",
      "Validated I2C hardware–firmware communication with a BMP280 sensor by reading chip-ID register 0xD0 and receiving 0x58.",
      "Focus areas: firmware coding, peripheral configuration, communication timing and sequencing, and hardware-level troubleshooting.",
    ],
    hardware: ["STM32F446RE", "BMP280"],
    stack: ["Embedded C", "CMSIS", "STM32CubeIDE", "GPIO", "ADC", "PWM", "UART", "I2C"],
  },
  {
    id: "esp32-smart-locker",
    title: "ESP32 MQTT Smart Locker System",
    icon: "🔐",
    color: "royal",
    featured: true,
    categories: ["IoT"],
    summary:
      "ESP32-based smart-locker firmware with MQTT messaging over Ethernet for remote locker control.",
    highlights: [
      "Developed Embedded C/C++ firmware for the ESP32 smart-locker system.",
      "Integrated MQTT communication, an ENC28J60 Ethernet module, relay multiplexing and device-control logic.",
      "Integrated and debugged the firmware with connected hardware to support remote locker control and communication.",
    ],
    hardware: ["ESP32", "ENC28J60", "Relay multiplexer"],
    stack: ["Embedded C/C++", "MQTT", "Ethernet"],
  },
  {
    id: "energy-monitoring",
    title: "Smart Energy Monitoring",
    icon: "⚡",
    color: "azure",
    featured: true,
    categories: ["Industrial", "Backend"],
    summary:
      "Energy meters read over RS485 Modbus RTU, with MQTT-based monitoring and consumption analytics.",
    highlights: [
      "Integrated Selec MFM383A energy meters through USR-M100 gateways using RS485 Modbus RTU.",
      "Developed Python Flask and MongoDB components for MQTT-based energy monitoring and consumption analytics.",
    ],
    hardware: ["Selec MFM383A", "USR-M100 gateway"],
    stack: ["RS485", "Modbus RTU", "MQTT", "Python Flask", "MongoDB"],
  },
  {
    id: "esp8266-smart-plug",
    title: "ESP8266 MQTT Smart Plug Automation",
    icon: "🔌",
    color: "cobalt",
    categories: ["IoT"],
    summary:
      "ESP8266 firmware for MQTT-based smart-plug monitoring and remote ON/OFF control.",
    highlights: [
      "Developed the ESP8266 embedded firmware using the Arduino IDE.",
      "Implemented MQTT-based monitoring and remote ON/OFF control.",
      "Tested device communication and switching behavior.",
    ],
    hardware: ["ESP8266"],
    stack: ["Arduino IDE", "Embedded C/C++", "MQTT"],
  },
  {
    id: "thermal-occupancy",
    title: "AMG8833 Thermal Occupancy Detection",
    icon: "🌡️",
    color: "navy",
    categories: ["IoT"],
    summary:
      "Thermal-sensor firmware that detects whether a space is occupied and reports the status over MQTT.",
    highlights: [
      "Integrated the AMG8833 thermal sensor with ESP32 firmware.",
      "Processed sensor readings to classify a space as occupied or unoccupied.",
      "Transmitted the detected status through MQTT.",
    ],
    hardware: ["ESP32", "AMG8833"],
    stack: ["Embedded C/C++", "MQTT", "Sensor data processing"],
  },
  {
    id: "cnc-vmc-monitoring",
    title: "Industrial CNC/VMC Machine Monitoring",
    icon: "🏭",
    color: "royal",
    categories: ["Industrial", "Backend"],
    summary:
      "Machine monitoring that connects modern and legacy CNC/VMC machines to a production analytics backend.",
    highlights: [
      "Integrated FANUC CNC/VMC machines over Ethernet and legacy machines over RS232.",
      "Developed C# .NET backend services and SQL Server database components for machine monitoring and production analytics.",
    ],
    hardware: ["FANUC CNC/VMC", "Legacy CNC machines"],
    stack: ["C#", ".NET", "SQL Server", "Ethernet", "RS232"],
  },
  {
    id: "biometric-attendance",
    title: "Biometric Attendance Device Integration",
    icon: "🪪",
    color: "azure",
    categories: ["IoT", "Backend"],
    summary:
      "Backend services for MQTT-enabled biometric attendance devices with database-driven attendance management.",
    highlights: [
      "Developed ASP.NET MVC backend services for MQTT-enabled biometric attendance devices.",
      "Built SQL Server-based attendance management.",
    ],
    hardware: ["MQTT-enabled biometric devices"],
    stack: ["ASP.NET MVC", "C#", "MQTT", "SQL Server"],
  },
  {
    id: "pic16f877a",
    title: "PIC16F877A MPLAB Development",
    icon: "🧠",
    color: "cobalt",
    categories: ["Firmware"],
    summary:
      "8-bit PIC16F877A embedded application development, complementing the 32-bit STM32 firmware work.",
    highlights: [
      "Worked with the 8-bit PIC16F877A microcontroller in MPLAB IDE for embedded application development.",
      "Complements hands-on 32-bit STM32 firmware experience.",
    ],
    hardware: ["PIC16F877A"],
    stack: ["Embedded C", "MPLAB IDE"],
  },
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

/* ---------------------------------- MODAL --------------------------------- */

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="pm-backdrop" onClick={onClose}>
      <div
        className={`pm-panel pm--${project.color}`}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="pm-close" onClick={onClose} aria-label="Close details">
          ✕
        </button>

        <div className="pm-icon">{project.icon}</div>
        <div className="d-flex flex-wrap gap-2 mb-2">
          {project.categories.map((c) => (
            <span className="pm-cat" key={c}>{c}</span>
          ))}
        </div>
        <h2 className="pm-title">{project.title}</h2>
        <p className="text-secondary">{project.summary}</p>

        <h3 className="pm-label">What I did</h3>
        <ul className="pm-list">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="row g-3 mt-1">
          <div className="col-sm-6">
            <h3 className="pm-label">Hardware</h3>
            <div className="d-flex flex-wrap gap-2">
              {project.hardware.map((h) => (
                <span className="tag tag--hw" key={h}>{h}</span>
              ))}
            </div>
          </div>
          <div className="col-sm-6">
            <h3 className="pm-label">Tech stack</h3>
            <div className="d-flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span className="tag" key={s}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-3 mt-4">
          <Link to="/contact" className="btn btn-grad" onClick={onClose}>
            Discuss a similar project ✉️
          </Link>
          <button className="btn btn-outline-bright" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- COMPONENT -------------------------------- */

export default function ProjectsPage() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const visible = projects.filter((p) => active === "All" || p.categories.includes(active));
  const platforms = new Set(projects.flatMap((p) => p.hardware)).size;

  return (
    <main className="projects-page" data-bs-theme="light">
      <style>{css}</style>

      <div className="blob blob--one" />
      <div className="blob blob--two" />
      <div className="blob blob--three" />

      {/* ------------------------------ HEADER ----------------------------- */}
      <section className="container pp-header text-center">
        <span className="pill pop-in" style={{ animationDelay: "0.05s" }}>
          🚀 Projects
        </span>
        <h1 className="display-4 fw-bold mt-3 pop-in" style={{ animationDelay: "0.15s" }}>
          Things I've <span className="grad-text">built</span>
        </h1>
        <p className="lead text-secondary mx-auto mt-3 pop-in" style={{ animationDelay: "0.3s", maxWidth: 660 }}>
          Firmware, connected devices and industrial integrations, from register-level STM32 drivers to
          machine monitoring backends. Open any card for the full details.
        </p>

        <div className="pp-counts pop-in" style={{ animationDelay: "0.45s" }}>
          <div>
            <strong>{projects.length}</strong>
            <span>Projects</span>
          </div>
          <div>
            <strong>{platforms}</strong>
            <span>Hardware platforms</span>
          </div>
          <div>
            <strong>{filters.length - 1}</strong>
            <span>Focus areas</span>
          </div>
        </div>
      </section>

      {/* ------------------------------ FILTERS ---------------------------- */}
      <section className="container">
        <div className="filters pop-in" style={{ animationDelay: "0.55s" }} role="tablist" aria-label="Filter projects">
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

      {/* ------------------------------- GRID ------------------------------ */}
      <section className="container pp-section">
        <div className="row g-4" key={active}>
          {visible.map((p, idx) => (
            <div className="col-md-6 col-lg-4" key={p.id}>
              <article
                className={`proj-card proj--${p.color} h-100`}
                style={{ animationDelay: `${idx * 90}ms` }}
                onClick={() => setSelected(p)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(p);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${p.title}`}
              >
                <div className="d-flex align-items-start justify-content-between mb-3">
                  <div className="proj-card__icon">{p.icon}</div>
                  <span className="proj-card__num">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
                </div>

                <div className="d-flex flex-wrap gap-2 mb-2">
                  {p.featured && <span className="badge-featured">★ Featured</span>}
                  {p.categories.map((c) => (
                    <span className="proj-card__cat" key={c}>{c}</span>
                  ))}
                </div>

                <h3 className="proj-card__title">{p.title}</h3>
                <p className="text-secondary small">{p.summary}</p>

                <div className="d-flex flex-wrap gap-2 mb-3">
                  {p.stack.slice(0, 4).map((s) => (
                    <span className="tag" key={s}>{s}</span>
                  ))}
                  {p.stack.length > 4 && <span className="tag tag--more">+{p.stack.length - 4}</span>}
                </div>

                <span className="proj-card__more">
                  View details <span>→</span>
                </span>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------- */}
      <section className="container pp-section pb-5">
        <Reveal>
          <div className="cta text-center">
            <h3 className="display-6 fw-bold mb-2">Have a device or product to build?</h3>
            <p className="mb-4 opacity-75">Firmware, connectivity and backend, from prototype to deployment.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/contact" className="btn btn-light btn-lg fw-semibold">
                Contact Me ✉️
              </Link>
              <Link to="/skills" className="btn btn-outline-light btn-lg fw-semibold">
                See My Skills
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}

/* --------------------------------- STYLES ---------------------------------- */

const css = `
.projects-page {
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
.projects-page .text-secondary { color: var(--muted) !important; }
.projects-page > section { position: relative; z-index: 1; }

/* ---- Background glows ---- */
.projects-page .blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .22; z-index: 0; pointer-events: none; }
.projects-page .blob--one   { width: 420px; height: 420px; background: var(--sky);   top: -120px; right: -100px; left: auto; animation: drift 14s ease-in-out infinite; }
.projects-page .blob--two   { width: 360px; height: 360px; background: #93c5fd;      top: 700px;  left: -140px; right: auto; animation: drift 17s ease-in-out infinite reverse; }
.projects-page .blob--three { width: 380px; height: 380px; background: var(--royal); top: 1500px; right: -160px; left: auto; animation: drift 19s ease-in-out infinite; }
@keyframes drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-50px) scale(1.12); } }

/* ---- Animations ---- */
.pop-in { opacity: 0; transform: translateY(24px); animation: popIn .7s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes popIn { to { opacity: 1; transform: none; } }
.reveal { opacity: 0; transform: translateY(36px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
.reveal.in { opacity: 1; transform: none; }

/* ---- Header ---- */
.pp-header { padding-top: 4rem; padding-bottom: 2rem; }
.projects-page .pill {
  display: inline-block; padding: .4rem 1rem; border-radius: 999px; font-weight: 600; font-size: .85rem;
  background: var(--surface); color: var(--ink); border: 2px solid var(--royal); box-shadow: 4px 4px 0 var(--royal);
}
.projects-page .grad-text {
  background: linear-gradient(90deg, var(--navy), var(--royal), var(--azure), var(--cobalt), var(--navy));
  background-size: 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { to { background-position: 300% 0; } }

.pp-counts { display: flex; justify-content: center; gap: 2.5rem; flex-wrap: wrap; margin-top: 2rem; }
.pp-counts div { display: flex; flex-direction: column; }
.pp-counts strong { font-size: 2rem; font-weight: 800; line-height: 1; color: var(--royal); }
.pp-counts span { font-size: .8rem; color: var(--muted); font-weight: 600; margin-top: .3rem; }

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

.pp-section { padding-top: 2.5rem; padding-bottom: 1rem; }

/* ---- Buttons ---- */
.projects-page .btn-grad {
  color: #fff; border: 0; font-weight: 700; border-radius: 14px; padding: .7rem 1.4rem;
  background: linear-gradient(135deg, var(--royal), var(--navy));
  box-shadow: 0 10px 28px rgba(29, 78, 216, .3);
  transition: transform .2s ease, box-shadow .2s ease;
}
.projects-page .btn-grad:hover { color: #fff; transform: translateY(-3px) scale(1.03); box-shadow: 0 16px 34px rgba(29, 78, 216, .4); }
.projects-page .btn-outline-bright {
  font-weight: 700; border-radius: 14px; padding: .7rem 1.4rem; color: var(--navy);
  border: 2px solid var(--navy); background: transparent; transition: all .2s ease;
}
.projects-page .btn-outline-bright:hover { background: var(--navy); color: #fff; transform: translateY(-3px); }

/* ---- Accent colors ---- */
.projects-page .proj--navy,   .projects-page .pm--navy   { --c: var(--navy); }
.projects-page .proj--royal,  .projects-page .pm--royal  { --c: var(--royal); }
.projects-page .proj--azure,  .projects-page .pm--azure  { --c: var(--azure); }
.projects-page .proj--cobalt, .projects-page .pm--cobalt { --c: var(--cobalt); }

/* ---- Project cards ---- */
.projects-page .proj-card {
  position: relative; display: flex; flex-direction: column; cursor: pointer; outline: none;
  background: var(--surface); border: 2px solid var(--c); border-radius: 22px; padding: 1.5rem;
  box-shadow: 6px 6px 0 var(--c); opacity: 0; transform: translateY(26px) scale(.96);
  animation: cardIn .6s cubic-bezier(.2,.8,.2,1) forwards;
  transition: transform .25s ease, box-shadow .25s ease;
}
@keyframes cardIn { to { opacity: 1; transform: none; } }
.projects-page .proj-card:hover, .projects-page .proj-card:focus-visible { transform: translate(-4px,-4px); box-shadow: 10px 10px 0 var(--c); }
.projects-page .proj-card:focus-visible { outline: 3px solid var(--sky); outline-offset: 3px; }

.proj-card__icon {
  width: 54px; height: 54px; display: grid; place-items: center; font-size: 1.7rem; border-radius: 15px;
  background: var(--tint); border: 2px solid var(--c); animation: wiggle 3.5s ease-in-out infinite;
}
@keyframes wiggle { 0%,100% { transform: rotate(0); } 10% { transform: rotate(-10deg); } 20% { transform: rotate(10deg); } 30% { transform: rotate(0); } }
.proj-card__num { font-size: 2.2rem; font-weight: 800; line-height: 1; color: transparent; -webkit-text-stroke: 1.5px var(--c); opacity: .7; }
.projects-page .proj-card__title { font-size: 1.15rem; font-weight: 800; color: var(--ink); text-transform: none; letter-spacing: normal; }

.proj-card__cat, .pm-cat {
  font-size: .68rem; font-weight: 800; text-transform: uppercase; letter-spacing: .07em; color: var(--c);
  padding: .15rem .55rem; border-radius: 6px; background: var(--tint); border: 1px solid var(--line);
}
.badge-featured {
  font-size: .68rem; font-weight: 800; letter-spacing: .05em; padding: .15rem .55rem; border-radius: 6px;
  background: var(--c); color: #fff;
}

.projects-page .tag { font-size: .72rem; font-weight: 700; padding: .25rem .65rem; border-radius: 999px; background: var(--tint); color: var(--navy); border: 1px solid var(--line); }
.projects-page .tag--more { background: transparent; border: 1px dashed var(--royal); color: var(--muted); }
.projects-page .tag--hw { background: var(--surface); border: 1px solid var(--royal); color: var(--royal); }

.proj-card__more { margin-top: auto; font-weight: 700; color: var(--c); font-size: .9rem; }
.proj-card__more span { display: inline-block; transition: transform .2s ease; }
.proj-card:hover .proj-card__more span { transform: translateX(6px); }

/* ---- Modal ---- */
.pm-backdrop {
  position: fixed; inset: 0; z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 1rem;
  background: rgba(11, 31, 77, .55); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  animation: fadeIn .25s ease both;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.projects-page .pm-panel {
  position: relative; width: 100%; max-width: 680px; max-height: 90vh; overflow-y: auto;
  background: var(--surface); color: var(--ink); border-radius: 26px; padding: 2rem;
  border: 2px solid var(--c); box-shadow: 10px 10px 0 var(--c), 0 40px 80px rgba(11, 31, 77, .35);
  animation: modalIn .35s cubic-bezier(.2,.9,.3,1.2) both;
}
@keyframes modalIn { from { opacity: 0; transform: translateY(30px) scale(.94); } to { opacity: 1; transform: none; } }
.pm-close {
  position: absolute; top: 14px; right: 14px; width: 38px; height: 38px; border-radius: 50%; border: 2px solid var(--line);
  background: var(--surface); color: var(--ink); font-size: 1rem; cursor: pointer; transition: all .2s ease;
}
.pm-close:hover { background: var(--royal); border-color: var(--royal); color: #fff; transform: rotate(90deg); }
.pm-icon {
  width: 60px; height: 60px; display: grid; place-items: center; font-size: 1.9rem; border-radius: 16px;
  background: var(--tint); border: 2px solid var(--c); margin-bottom: 1rem;
}
.projects-page .pm-title { font-size: 1.6rem; font-weight: 800; color: var(--ink); }
.projects-page .pm-label { font-size: .78rem; text-transform: uppercase; letter-spacing: .08em; font-weight: 800; color: var(--c); margin: 1.2rem 0 .6rem; }
.pm-list { padding-left: 1.2rem; margin: 0; }
.pm-list li { margin-bottom: .5rem; color: var(--muted); }
.pm-list li::marker { color: var(--c); }

/* ---- CTA ---- */
.projects-page .cta {
  color: #fff; padding: 3.5rem 1.5rem; border-radius: 30px; position: relative; overflow: hidden;
  background: linear-gradient(120deg, var(--navy), var(--royal), var(--azure), var(--navy));
  background-size: 300% 300%; animation: gradMove 12s ease infinite;
  box-shadow: 0 24px 60px rgba(29, 78, 216, .28);
}
@keyframes gradMove { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

/* ---- Accessibility: respect reduced motion ---- */
@media (prefers-reduced-motion: reduce) {
  .projects-page *, .projects-page *::before, .projects-page *::after { animation: none !important; transition: none !important; }
  .projects-page .pop-in, .projects-page .reveal, .projects-page .proj-card { opacity: 1 !important; transform: none !important; }
}
`;