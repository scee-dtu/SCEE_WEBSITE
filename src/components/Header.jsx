import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ACHIEVEMENTS,
  EVENTS,
  NEWSLETTERS,
  SENIOR_COUNCIL,
  SOCIETY_INFO,
} from "../data/sceeData";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/events", label: "Events", count: EVENTS.length },
  { to: "/achievements", label: "Honours", count: ACHIEVEMENTS.length },
  { to: "/newsletters", label: "Newsletters", count: NEWSLETTERS.length },
  { to: "/team", label: "Council", count: SENIOR_COUNCIL.length + 2 },
];

const Header = () => {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? y / max : 0);
      setSolid(y > 10);
      const isMenu = document.documentElement.classList.contains("menu-open");
      if (Math.abs(y - lastY) > 3) {
        const shouldHide = y > lastY && y > 380 && !isMenu;
        setHidden(shouldHide);
        document.documentElement.classList.toggle("nav-hidden", shouldHide);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menuOpen);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.classList.remove("menu-open");
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <div
        className="prog"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
        aria-hidden="true"
      />
      <header className={`nav${solid ? " solid" : ""}${hidden ? " hide" : ""}`}>
        <Link className="brand" to="/" aria-label="SCEE-DTU Home">
          <span className="m">
            <img src={SOCIETY_INFO.logo} alt="SCEE-DTU Emblem" />
          </span>
          <span className="n">
            SCEE-DTU
            <small>Est. 2009 · New Delhi</small>
          </span>
        </Link>

        <nav className="links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={active ? "on" : ""}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                {item.count ? <sup>{item.count}</sup> : null}
              </Link>
            );
          })}
        </nav>

        <Link className="cta-s" to="/contact">
          <i />
          Connect
        </Link>

        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className="mmenu" aria-hidden={!menuOpen}>
        {NAV_ITEMS.map((item, idx) => (
          <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>
            <small>0{idx + 1}</small>
            {item.label}
          </Link>
        ))}
        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          <small>07</small>
          Contact
        </Link>
        <div className="foot mono">
          {SOCIETY_INFO.email} · {SOCIETY_INFO.university}
        </div>
      </div>
    </>
  );
};

export default Header;
