import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Stronger background + shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and jump to the top of the new page
  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <header className={`site-nav ${scrolled ? "scrolled" : ""}`}>
      <style>{css}</style>

      <div className="container site-nav__bar">
        {/* Brand */}
        <Link to="/" className="brand" aria-label="Go to home">
          <span className="brand__logo">NR</span>
          <span className="brand__text">
            Narayanamoorthy<span className="brand__dot">.</span>
          </span>
        </Link>

        {/* Mobile toggler */}
        <button
          type="button"
          className={`burger ${open ? "burger--open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="site-menu"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Links + contact button */}
        <nav id="site-menu" className={`site-nav__menu ${open ? "open" : ""}`}>
          <ul className="site-nav__links">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) => `nav-link-x ${isActive ? "active" : ""}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link to="/contact" className="btn btn-contact">
            <span>Contact</span> <i aria-hidden="true">✉️</i>
          </Link>
        </nav>
      </div>
    </header>
  );
}

const css = `
.site-nav {
  --nav-bg: 255, 255, 255;
  --nav-line: #dbe7ff;
  --nav-ink: #0b1f4d;
  --nav-muted: #46577d;
  --blue: #1d4ed8;
  --blue-dark: #1e3a8a;
  --sky: #38bdf8;
  --tint: #eef4ff;

  position: sticky; top: 0; z-index: 1000;
  background: rgba(var(--nav-bg), .85);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--nav-line);
  transition: background .3s ease, box-shadow .3s ease;
  animation: navDrop .7s cubic-bezier(.2,.8,.2,1) both;
}
.site-nav.scrolled {
  background: rgba(var(--nav-bg), .97);
  box-shadow: 0 10px 28px rgba(29, 78, 216, .12);
}
@keyframes navDrop { from { transform: translateY(-100%); opacity: 0; } to { transform: none; opacity: 1; } }

.site-nav__bar { display: flex; align-items: center; justify-content: space-between; height: 72px; position: relative; }

/* ---- Brand ---- */
.brand { display: inline-flex; align-items: center; gap: .6rem; text-decoration: none; color: var(--nav-ink); font-weight: 800; }
.brand:hover { color: var(--nav-ink); }
.brand__logo {
  width: 40px; height: 40px; display: grid; place-items: center; border-radius: 12px; font-size: .95rem; color: #fff;
  background: linear-gradient(135deg, var(--blue), var(--blue-dark));
  box-shadow: 0 6px 16px rgba(29, 78, 216, .3);
  transition: transform .3s ease;
}
.brand:hover .brand__logo { transform: rotate(-8deg) scale(1.08); }
.brand__text { font-size: 1.05rem; letter-spacing: .01em; }
.brand__dot { color: var(--blue); }

/* ---- Links ---- */
.site-nav__links { list-style: none; display: flex; align-items: center; gap: .4rem; margin: 0; padding: 0; }
.nav-link-x {
  position: relative; display: inline-block; padding: .5rem .9rem; font-weight: 600; text-decoration: none;
  color: var(--nav-muted); border-radius: 10px; transition: color .2s ease, background .2s ease;
}
.nav-link-x::after {
  content: ""; position: absolute; left: 50%; bottom: 2px; height: 3px; width: 0; border-radius: 3px;
  background: linear-gradient(90deg, var(--blue), var(--sky)); transform: translateX(-50%); transition: width .3s ease;
}
.nav-link-x:hover { color: var(--blue); background: var(--tint); }
.nav-link-x:hover::after { width: 55%; }
.nav-link-x.active { color: var(--blue); background: var(--tint); }
.nav-link-x.active::after { width: 55%; }

/* ---- Contact button ---- */
.btn-contact {
  display: inline-flex; align-items: center; gap: .45rem; font-weight: 700; color: #fff; border: 0;
  padding: .55rem 1.3rem; border-radius: 12px; margin-left: .8rem;
  background: linear-gradient(135deg, var(--blue), var(--blue-dark));
  box-shadow: 0 8px 22px rgba(29, 78, 216, .28);
  transition: transform .2s ease, box-shadow .2s ease;
  animation: ping 3s ease-out infinite;
}
.btn-contact i { font-style: normal; display: inline-block; transition: transform .25s ease; }
.btn-contact:hover, .btn-contact:active { color: #fff; transform: translateY(-2px) scale(1.04); box-shadow: 0 14px 30px rgba(29, 78, 216, .4); }
.btn-contact:active { background: var(--blue-dark); }
.btn-contact:hover i { transform: rotate(-12deg) scale(1.2); }
@keyframes ping {
  0% { box-shadow: 0 8px 22px rgba(29,78,216,.28), 0 0 0 0 rgba(56,189,248,.55); }
  70%, 100% { box-shadow: 0 8px 22px rgba(29,78,216,.28), 0 0 0 12px rgba(56,189,248,0); }
}

/* ---- Keyboard focus ---- */
.brand:focus-visible, .nav-link-x:focus-visible, .btn-contact:focus-visible, .burger:focus-visible {
  outline: 3px solid var(--sky); outline-offset: 2px;
}

/* ---- Burger (mobile) ---- */
.burger {
  display: none; width: 44px; height: 44px; padding: 0; border: 2px solid var(--nav-line); border-radius: 12px;
  background: #fff; cursor: pointer; flex-direction: column; align-items: center; justify-content: center; gap: 5px;
  transition: border-color .2s ease;
}
.burger:hover { border-color: var(--blue); }
.burger span { display: block; width: 20px; height: 2.5px; border-radius: 2px; background: var(--nav-ink); transition: transform .3s ease, opacity .2s ease; }
.burger--open span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
.burger--open span:nth-child(2) { opacity: 0; }
.burger--open span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }

/* ---- Desktop layout ---- */
@media (min-width: 992px) {
  .site-nav__menu { display: flex; align-items: center; }
}

/* ---- Mobile layout ---- */
@media (max-width: 991.98px) {
  .burger { display: flex; }
  .site-nav__menu {
    position: absolute; left: 0; right: 0; top: 100%;
    max-height: 0; overflow: hidden; padding: 0 1rem;
    background: #fff; border-bottom: 1px solid transparent;
    transition: max-height .4s ease, padding .3s ease, border-color .3s ease;
  }
  .site-nav__menu.open { max-height: 420px; padding: .8rem 1rem 1.2rem; border-color: var(--nav-line); box-shadow: 0 20px 30px rgba(29,78,216,.14); }
  .site-nav__links { flex-direction: column; align-items: stretch; gap: .2rem; }
  .nav-link-x { display: block; padding: .8rem 1rem; }
  .nav-link-x::after { left: 1rem; transform: none; bottom: 8px; }
  .nav-link-x:hover::after, .nav-link-x.active::after { width: 28px; }
  .btn-contact { width: 100%; justify-content: center; margin: .8rem 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .site-nav, .btn-contact { animation: none !important; }
  .site-nav *, .site-nav { transition: none !important; }
}
`;