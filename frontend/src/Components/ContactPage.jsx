import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

/* ---------------------------------- DATA ---------------------------------- */

const contact = {
  email: "rnarayanamoorthy13@gmail.com",
  phone: "+91 8667895804",
  phoneHref: "tel:+918667895804",
  linkedin: "https://linkedin.com/in/narayana-moorthy-613b6b1b2",
  linkedinLabel: "linkedin.com/in/narayana-moorthy-613b6b1b2",
  location: "Kanchipuram, Tamil Nadu, India",
};

const channels = [
  {
    key: "email",
    icon: "✉️",
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    action: "Write",
    copy: contact.email,
    color: "navy",
  },
  {
    key: "phone",
    icon: "📞",
    label: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
    action: "Call",
    copy: contact.phone,
    color: "royal",
  },
  {
    key: "linkedin",
    icon: "💼",
    label: "LinkedIn",
    value: contact.linkedinLabel,
    href: contact.linkedin,
    action: "Open",
    external: true,
    copy: contact.linkedin,
    color: "azure",
  },
  {
    key: "location",
    icon: "📍",
    label: "Based in",
    value: contact.location,
    color: "cobalt",
  },
];

const topics = [
  "Embedded firmware",
  "STM32 / ESP32 development",
  "Industrial IoT",
  "MQTT & Modbus integration",
  "Hardware–firmware debugging",
  "Backend for devices",
];

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* -------------------------------- COMPONENT -------------------------------- */

export default function ContactPage() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState("");
  const copyTimer = useRef(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const validate = (v) => {
    const e = {};
    if (!v.name.trim()) e.name = "Please enter your name.";
    if (!v.email.trim()) e.email = "Please enter your email.";
    else if (!emailRe.test(v.email.trim())) e.email = "That email doesn't look right.";
    if (!v.subject.trim()) e.subject = "Please add a subject.";
    if (v.message.trim().length < 10) e.message = "Tell me a little more (at least 10 characters).";
    return e;
  };

  const onChange = (field) => (ev) => {
    const next = { ...values, [field]: ev.target.value };
    setValues(next);
    if (errors[field]) setErrors(validate(next));
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const e = validate(values);
    setErrors(e);
    if (Object.keys(e).length) return;

    // No backend: open the visitor's email app with the message ready to send.
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    const url = `mailto:${contact.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
    setSent(true);
  };

  const reset = () => {
    setValues({ name: "", email: "", subject: "", message: "" });
    setErrors({});
    setSent(false);
  };

  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
    } catch {
      setCopied("failed");
    }
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(""), 1800);
  };

  return (
    <main className="contact-page" data-bs-theme="light">
      <style>{css}</style>

      <div className="blob blob--one" />
      <div className="blob blob--two" />
      <div className="blob blob--three" />

      {/* ------------------------------ HEADER ----------------------------- */}
      <section className="container cp-header text-center">
        <span className="pill pop-in" style={{ animationDelay: "0.05s" }}>
          <span className="float-emoji">✉️</span> Contact
        </span>
        <h1 className="display-4 fw-bold mt-3 pop-in" style={{ animationDelay: "0.15s" }}>
          Let's <span className="grad-text">talk</span>
        </h1>
        <p className="lead text-secondary mx-auto mt-3 pop-in" style={{ animationDelay: "0.3s", maxWidth: 640 }}>
          Have a firmware, IoT or integration project in mind? Send me a message or reach out directly
          using any of the options below.
        </p>
      </section>

      {/* ------------------------------ BODY ------------------------------- */}
      <section className="container cp-section">
        <div className="row g-4 g-lg-5">
          {/* ---- Channels ---- */}
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-3">
              {channels.map((c, idx) => (
                <Reveal key={c.key} delay={idx * 100}>
                  <div className={`channel channel--${c.color}`}>
                    <div className="channel__icon">{c.icon}</div>
                    <div className="channel__body">
                      <span className="channel__label">{c.label}</span>
                      <span className="channel__value">{c.value}</span>
                    </div>
                    {c.href && (
                      <div className="channel__actions">
                        <a
                          className="mini-btn"
                          href={c.href}
                          {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                        >
                          {c.action}
                        </a>
                        <button className="mini-btn mini-btn--ghost" onClick={() => copy(c.key, c.copy)}>
                          {copied === c.key ? "Copied ✓" : "Copy"}
                        </button>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="visually-hidden" aria-live="polite">
              {copied === "failed" ? "Copy failed" : copied ? "Copied to clipboard" : ""}
            </p>

            <Reveal delay={450}>
              <h2 className="topics-title">Good things to talk about</h2>
              <div className="d-flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className="topic"
                    onClick={() => {
                      setSent(false);
                      setValues((v) => ({ ...v, subject: t }));
                      setErrors((e) => ({ ...e, subject: undefined }));
                    }}
                    title="Use as the message subject"
                  >
                    {t}
                  </button>
                ))}
              </div>
              <p className="text-secondary small mt-2 mb-0">Tap a topic to use it as your subject.</p>
            </Reveal>
          </div>

          {/* ---- Form ---- */}
          <div className="col-lg-7">
            <Reveal delay={150}>
              <div className="form-card">
                {sent ? (
                  <div className="sent text-center">
                    <div className="sent__icon">🎉</div>
                    <h2 className="h3 fw-bold">Almost there!</h2>
                    <p className="text-secondary">
                      Your email app should have opened with the message ready to send. Just press send there.
                      If nothing opened, copy my address and write to me directly.
                    </p>
                    <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
                      <button className="btn btn-grad" onClick={() => copy("email", contact.email)}>
                        {copied === "email" ? "Copied ✓" : "Copy email address"}
                      </button>
                      <button className="btn btn-outline-bright" onClick={reset}>
                        Write another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate>
                    <h2 className="h4 fw-bold mb-1">Send a message</h2>
                    <p className="text-secondary small mb-4">All fields are required.</p>

                    <div className="row g-3">
                      <div className="col-sm-6">
                        <Field label="Your name" error={errors.name}>
                          <input
                            id="name"
                            type="text"
                            autoComplete="name"
                            value={values.name}
                            onChange={onChange("name")}
                            placeholder="Jane Doe"
                            aria-invalid={!!errors.name}
                          />
                        </Field>
                      </div>
                      <div className="col-sm-6">
                        <Field label="Your email" error={errors.email}>
                          <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={values.email}
                            onChange={onChange("email")}
                            placeholder="jane@company.com"
                            aria-invalid={!!errors.email}
                          />
                        </Field>
                      </div>
                      <div className="col-12">
                        <Field label="Subject" error={errors.subject}>
                          <input
                            id="subject"
                            type="text"
                            value={values.subject}
                            onChange={onChange("subject")}
                            placeholder="What's this about?"
                            aria-invalid={!!errors.subject}
                          />
                        </Field>
                      </div>
                      <div className="col-12">
                        <Field label="Message" error={errors.message} hint={`${values.message.length} characters`}>
                          <textarea
                            id="message"
                            rows={6}
                            value={values.message}
                            onChange={onChange("message")}
                            placeholder="Tell me about your project, device or idea..."
                            aria-invalid={!!errors.message}
                          />
                        </Field>
                      </div>
                    </div>

                    <button type="submit" className="btn btn-grad btn-lg w-100 mt-4">
                      Send Message 🚀
                    </button>
                    <p className="text-secondary small text-center mt-3 mb-0">
                      This opens your email app with the message filled in.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------- */}
      <section className="container cp-section pb-5">
        <Reveal>
          <div className="cta text-center">
            <h3 className="display-6 fw-bold mb-2">Want to see my work first?</h3>
            <p className="mb-4 opacity-75">Browse the projects and skills behind the résumé.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/projects" className="btn btn-light btn-lg fw-semibold">
                View Projects 🚀
              </Link>
              <Link to="/experience" className="btn btn-outline-light btn-lg fw-semibold">
                See Experience
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

function Field({ label, error, hint, children }) {
  // The child input/textarea carries its own id; the label points at it.
  const id = children.props.id;
  return (
    <div className={`field ${error ? "field--error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      <div className="field__meta">
        {error ? <span className="field__error" role="alert">{error}</span> : <span />}
        {hint && !error && <span className="field__hint">{hint}</span>}
      </div>
    </div>
  );
}

/* --------------------------------- STYLES ---------------------------------- */

const css = `
.contact-page {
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
  --danger: #b91c1c;
  position: relative;
  overflow-x: hidden;
  background: var(--bg);
  color: var(--ink);
  min-height: calc(100vh - 72px);
}
.contact-page .text-secondary { color: var(--muted) !important; }
.contact-page > section { position: relative; z-index: 1; }

/* ---- Background glows ---- */
.contact-page .blob { position: absolute; border-radius: 50%; filter: blur(90px); opacity: .22; z-index: 0; pointer-events: none; }
.contact-page .blob--one   { width: 420px; height: 420px; background: var(--sky);   top: -120px; right: -100px; animation: drift 14s ease-in-out infinite; }
.contact-page .blob--two   { width: 360px; height: 360px; background: #93c5fd;      top: 600px;  left: -140px; animation: drift 17s ease-in-out infinite reverse; }
.contact-page .blob--three { width: 380px; height: 380px; background: var(--royal); top: 1100px; right: -160px; animation: drift 19s ease-in-out infinite; }
@keyframes drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-50px) scale(1.12); } }

/* ---- Animations ---- */
.pop-in { opacity: 0; transform: translateY(24px); animation: popIn .7s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes popIn { to { opacity: 1; transform: none; } }
.reveal { opacity: 0; transform: translateY(36px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
.reveal.in { opacity: 1; transform: none; }

/* ---- Header ---- */
.cp-header { padding-top: 4rem; padding-bottom: 1rem; }
.cp-section { padding-top: 2.5rem; padding-bottom: 1rem; }
.contact-page .pill {
  display: inline-block; padding: .4rem 1rem; border-radius: 999px; font-weight: 600; font-size: .85rem;
  background: var(--surface); color: var(--ink); border: 2px solid var(--royal); box-shadow: 4px 4px 0 var(--royal);
}
.float-emoji { display: inline-block; animation: float 2.6s ease-in-out infinite; }
@keyframes float { 0%,100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-4px) rotate(-8deg); } }
.contact-page .grad-text {
  background: linear-gradient(90deg, var(--navy), var(--royal), var(--azure), var(--cobalt), var(--navy));
  background-size: 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { to { background-position: 300% 0; } }

/* ---- Buttons ---- */
.contact-page .btn-grad {
  color: #fff; border: 0; font-weight: 700; border-radius: 14px; padding: .7rem 1.4rem;
  background: linear-gradient(135deg, var(--royal), var(--navy));
  box-shadow: 0 10px 28px rgba(29, 78, 216, .3);
  transition: transform .2s ease, box-shadow .2s ease;
}
.contact-page .btn-grad:hover, .contact-page .btn-grad:active {
  color: #fff; background: linear-gradient(135deg, var(--royal), var(--navy));
  transform: translateY(-3px) scale(1.02); box-shadow: 0 16px 34px rgba(29, 78, 216, .42);
}
.contact-page .btn-outline-bright {
  font-weight: 700; border-radius: 14px; padding: .7rem 1.4rem; color: var(--royal);
  border: 2px solid var(--royal); background: transparent; transition: all .2s ease;
}
.contact-page .btn-outline-bright:hover, .contact-page .btn-outline-bright:active {
  background: var(--royal); border-color: var(--royal); color: #fff; transform: translateY(-3px);
}

/* ---- Channels ---- */
.channel--navy   { --c: var(--navy); }
.channel--royal  { --c: var(--royal); }
.channel--azure  { --c: var(--azure); }
.channel--cobalt { --c: var(--cobalt); }
.channel {
  display: flex; align-items: center; gap: 1rem; padding: 1rem 1.1rem; flex-wrap: wrap;
  background: var(--surface); border: 2px solid var(--c); border-radius: 18px;
  box-shadow: 5px 5px 0 var(--c); transition: transform .25s ease, box-shadow .25s ease;
}
.channel:hover { transform: translate(-3px,-3px); box-shadow: 8px 8px 0 var(--c); }
.channel__icon {
  flex: none; width: 48px; height: 48px; display: grid; place-items: center; font-size: 1.5rem; border-radius: 14px;
  background: var(--tint); border: 2px solid var(--c); animation: wiggle 3.5s ease-in-out infinite;
}
@keyframes wiggle { 0%,100% { transform: rotate(0); } 10% { transform: rotate(-10deg); } 20% { transform: rotate(10deg); } 30% { transform: rotate(0); } }
.channel__body { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.channel__label { font-size: .7rem; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; color: var(--c); }
.channel__value { font-weight: 600; font-size: .92rem; overflow-wrap: anywhere; }
.channel__actions { display: flex; gap: .4rem; }
.mini-btn {
  font-size: .75rem; font-weight: 800; padding: .35rem .75rem; border-radius: 9px; border: 2px solid var(--c);
  background: var(--c); color: #fff; text-decoration: none; cursor: pointer; transition: transform .15s ease, opacity .15s ease;
}
.mini-btn:hover { color: #fff; transform: translateY(-2px); opacity: .92; }
.mini-btn--ghost { background: transparent; color: var(--navy); border-color: var(--line); }
.mini-btn--ghost:hover { color: var(--navy); border-color: var(--c); }

/* ---- Topics ---- */
.topics-title { font-size: .85rem; text-transform: uppercase; letter-spacing: .08em; font-weight: 800; color: var(--royal); margin: 2rem 0 .8rem; }
.topic {
  font-size: .8rem; font-weight: 700; padding: .4rem .9rem; border-radius: 999px; cursor: pointer;
  background: var(--tint); color: var(--navy); border: 1px solid var(--line);
  transition: background .2s ease, color .2s ease, transform .2s ease;
}
.topic:hover { background: var(--royal); color: #fff; transform: translateY(-2px) rotate(-2deg); }

/* ---- Form ---- */
.form-card {
  background: var(--surface); border: 2px solid var(--royal); border-radius: 26px; padding: 2rem;
  box-shadow: 8px 8px 0 var(--royal);
}
.field label { display: block; font-size: .8rem; font-weight: 800; margin-bottom: .4rem; color: var(--ink); }
.field input, .field textarea {
  width: 100%; padding: .75rem 1rem; font-size: .95rem; color: var(--ink); background: var(--bg);
  border: 2px solid var(--line); border-radius: 12px; outline: none; resize: vertical;
  transition: border-color .2s ease, box-shadow .2s ease;
}
.field input::placeholder, .field textarea::placeholder { color: #6b7a9f; }
.field input:focus, .field textarea:focus { border-color: var(--royal); box-shadow: 0 0 0 4px rgba(29, 78, 216, .15); }
.field--error input, .field--error textarea { border-color: var(--danger); box-shadow: 0 0 0 4px rgba(185, 28, 28, .12); animation: shake .35s ease; }
@keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
.field__meta { display: flex; justify-content: space-between; min-height: 1.2rem; margin-top: .3rem; }
.field__error { color: var(--danger); font-size: .75rem; font-weight: 700; }
.field__hint { color: var(--muted); font-size: .72rem; margin-left: auto; }

/* ---- Sent state ---- */
.sent { padding: 1.5rem .5rem; animation: sentIn .5s cubic-bezier(.2,.9,.3,1.2) both; }
@keyframes sentIn { from { opacity: 0; transform: scale(.92); } to { opacity: 1; transform: none; } }
.sent__icon { font-size: 3.5rem; display: inline-block; animation: bounce 1.2s ease infinite; }
@keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

/* ---- CTA ---- */
.contact-page .cta {
  color: #fff; padding: 3.5rem 1.5rem; border-radius: 30px; position: relative; overflow: hidden;
  background: linear-gradient(120deg, var(--navy), var(--royal), var(--azure), var(--navy));
  background-size: 300% 300%; animation: gradMove 12s ease infinite;
  box-shadow: 0 24px 60px rgba(29, 78, 216, .28);
}
@keyframes gradMove { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

@media (max-width: 575px) {
  .form-card { padding: 1.4rem; }
  .channel__actions { width: 100%; }
}

/* ---- Accessibility: respect reduced motion ---- */
@media (prefers-reduced-motion: reduce) {
  .contact-page *, .contact-page *::before, .contact-page *::after { animation: none !important; transition: none !important; }
  .pop-in, .reveal { opacity: 1 !important; transform: none !important; }
}
`;