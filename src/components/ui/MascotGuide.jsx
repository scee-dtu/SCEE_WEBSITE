import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const IDLE_MS = 8500;
const ROAM_INTERVAL_MS = 11000;
const MASCOT_SIZE = 74;

const HOME_SECTIONS = [
  { id: "hero", label: "Overview", prompt: "Ready to explore SCEE-DTU’s 2025–26 year? Let’s start with our mandate!" },
  { id: "about", label: "Mandate & Legacy", prompt: "Curious about our three archive pillars? Come see Events, Honours & Council!" },
  { id: "explore", label: "Explore Archive", prompt: "Take a peek at Aarambh ’26 and Envirosity 6.0 in our flagship highlights!" },
  { id: "flagships", label: "Flagship Initiatives", prompt: "Scroll down to glide through the whole year in frames!" },
  { id: "highlights", label: "Year in Frames", prompt: "Let’s check out our institutional collaborations and partners next!" },
  { id: "collaborations", label: "Partnerships", prompt: "Our students brought home national podiums — want to see their honours?" },
  { id: "achievements", label: "Students’ Honours", prompt: "Almost at the bottom! View the official 19-page Annual Report or get in touch." },
  { id: "contact", label: "Correspondence", prompt: "You’ve toured the homepage! Shall we explore the full Events Chronicle?" },
];

const ROUTE_FLOW = [
  { path: "/", label: "Home", nextLabel: "Events Chronicle", nextPath: "/events", prompt: "Want the full month-by-month breakdown of 2025–26? Let’s visit Events!" },
  { path: "/about", label: "About", nextLabel: "Events Chronicle", nextPath: "/events", prompt: "Now that you know our legacy since 2009, shall we tour the 2025–26 Events?" },
  { path: "/events", label: "Events", nextLabel: "Student Honours", nextPath: "/achievements", prompt: "Seen enough events? Let’s celebrate our national podiums & interns!" },
  { path: "/achievements", label: "Honours", nextLabel: "Faculty & Council", nextPath: "/team", prompt: "Let’s meet the faculty advisors and senior council behind the work!" },
  { path: "/team", label: "Council", nextLabel: "Contact Us", nextPath: "/contact", prompt: "Want to collaborate or reach out? I can take you to Correspondence!" },
  { path: "/contact", label: "Contact", nextLabel: "Back to Home", nextPath: "/", prompt: "Ready to head back to the main showcase?" },
];

function clampPos(x, y) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 720;
  const padX = vw < 640 ? 14 : 24;
  const padTop = 94;
  const padBottom = vw < 640 ? 18 : 26;
  return {
    x: Math.min(Math.max(x, padX), Math.max(padX, vw - MASCOT_SIZE - padX)),
    y: Math.min(Math.max(y, padTop), Math.max(padTop, vh - MASCOT_SIZE - padBottom)),
  };
}

function getRoamingWaypoints() {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 720;
  if (vw < 720) {
    return [
      clampPos(vw - MASCOT_SIZE - 16, vh - MASCOT_SIZE - 22),
      clampPos(16, vh - MASCOT_SIZE - 22),
      clampPos(vw - MASCOT_SIZE - 16, vh * 0.62),
    ];
  }
  return [
    clampPos(vw - MASCOT_SIZE - 28, vh - MASCOT_SIZE - 32), // bottom-right
    clampPos(32, vh - MASCOT_SIZE - 32),                    // bottom-left
    clampPos(vw - MASCOT_SIZE - 30, vh * 0.48),             // mid-right
    clampPos(30, vh * 0.56),                                // mid-left
    clampPos(vw * 0.72, vh - MASCOT_SIZE - 30),             // lower-center-right
    clampPos(vw * 0.24, vh - MASCOT_SIZE - 30),             // lower-center-left
    clampPos(vw - MASCOT_SIZE - 36, 128),                   // top-right (below nav)
  ];
}

export default function MascotGuide() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [hidden, setHidden] = useState(() => {
    try {
      return sessionStorage.getItem("scee-mascot-hidden") === "1";
    } catch {
      return false;
    }
  });
  const [pos, setPos] = useState(() => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 720;
    return clampPos(vw - MASCOT_SIZE - 28, vh - MASCOT_SIZE - 32);
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [nudgeOpen, setNudgeOpen] = useState(false);
  const [waving, setWaving] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [moving, setMoving] = useState(false);
  const [facing, setFacing] = useState(1);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
  const [dragging, setDragging] = useState(false);

  const rootRef = useRef(null);
  const idleTimerRef = useRef(null);
  const waypointIdxRef = useRef(0);
  const dragStateRef = useRef({ active: false, moved: false, startX: 0, startY: 0, originX: 0, originY: 0 });
  const lastActivityRef = useRef(Date.now());

  const reducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  // Move to a waypoint smoothly
  const roamNext = useCallback(() => {
    if (dragStateRef.current.active || menuOpen) return;
    const pts = getRoamingWaypoints();
    waypointIdxRef.current = (waypointIdxRef.current + 1) % pts.length;
    const next = pts[waypointIdxRef.current];
    setPos((prev) => {
      if (Math.abs(next.x - prev.x) > 8) {
        setFacing(next.x < prev.x ? -1 : 1);
      }
      return next;
    });
    setMoving(true);
    setTimeout(() => setMoving(false), 2400);
  }, [menuOpen]);

  // Determine current section on Home
  useEffect(() => {
    if (pathname !== "/") return;
    const updateSection = () => {
      const marker = window.innerHeight * 0.42;
      let idx = 0;
      HOME_SECTIONS.forEach((sec, i) => {
        const el = document.getElementById(sec.id);
        if (!el) return;
        if (el.getBoundingClientRect().top <= marker) idx = i;
      });
      setCurrentSectionIdx(idx);
    };
    window.addEventListener("scroll", updateSection, { passive: true });
    updateSection();
    return () => window.removeEventListener("scroll", updateSection);
  }, [pathname]);

  // Clamp position on viewport resize
  useEffect(() => {
    const onResize = () => setPos((p) => clampPos(p.x, p.y));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Gentle cursor tracking for glossy pupils
  useEffect(() => {
    if (reducedMotion || hidden) return;
    const onMove = (e) => {
      if (!rootRef.current) return;
      const r = rootRef.current.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(2.6, Math.hypot(dx, dy) / 90);
      setPupil({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reducedMotion, hidden]);

  // Natural blinking loop
  useEffect(() => {
    if (reducedMotion || hidden) return;
    let t = null;
    const scheduleBlink = () => {
      const wait = 3200 + Math.random() * 2800;
      t = setTimeout(() => {
        setBlinking(true);
        setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 160);
      }, wait);
    };
    scheduleBlink();
    return () => clearTimeout(t);
  }, [reducedMotion, hidden]);

  // Subtle ambient roaming across the page
  useEffect(() => {
    if (reducedMotion || hidden || menuOpen) return;
    const id = setInterval(() => {
      roamNext();
    }, ROAM_INTERVAL_MS);
    return () => clearInterval(id);
  }, [reducedMotion, hidden, menuOpen, roamNext]);

  // Idle detection -> glide & nudge user forward
  const resetIdle = useCallback(() => {
    lastActivityRef.current = Date.now();
    clearTimeout(idleTimerRef.current);
    if (hidden) return;
    idleTimerRef.current = setTimeout(() => {
      if (!menuOpen && !dragStateRef.current.active) {
        roamNext();
        setWaving(true);
        setNudgeOpen(true);
        setTimeout(() => setWaving(false), 2600);
      }
    }, IDLE_MS);
  }, [hidden, menuOpen, roamNext]);

  useEffect(() => {
    if (hidden) return;
    const events = ["scroll", "mousemove", "keydown", "touchstart", "click"];
    const handler = (e) => {
      if (rootRef.current && rootRef.current.contains(e.target)) return;
      if (nudgeOpen && e.type === "scroll") setNudgeOpen(false);
      resetIdle();
    };
    events.forEach((ev) => window.addEventListener(ev, handler, { passive: true }));
    resetIdle();
    return () => {
      clearTimeout(idleTimerRef.current);
      events.forEach((ev) => window.removeEventListener(ev, handler));
    };
  }, [hidden, nudgeOpen, resetIdle]);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setNudgeOpen(false);
    resetIdle();
  }, [pathname, resetIdle]);

  // Dragging so the user can move Civi anywhere
  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
    };
    setDragging(true);
  };

  const onPointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (Math.hypot(dx, dy) > 5) dragStateRef.current.moved = true;
    if (Math.abs(dx) > 4) setFacing(dx < 0 ? -1 : 1);
    setPos(clampPos(dragStateRef.current.originX + dx, dragStateRef.current.originY + dy));
  };

  const onPointerUp = () => {
    if (!dragStateRef.current.active) return;
    const wasDrag = dragStateRef.current.moved;
    dragStateRef.current.active = false;
    setDragging(false);
    if (!wasDrag) {
      setMenuOpen((o) => !o);
      setNudgeOpen(false);
      setWaving(true);
      setTimeout(() => setWaving(false), 1800);
    }
  };

  const toggleHidden = (next) => {
    setHidden(next);
    setMenuOpen(false);
    setNudgeOpen(false);
    try {
      sessionStorage.setItem("scee-mascot-hidden", next ? "1" : "0");
    } catch {
      // ignore storage errors
    }
  };

  // Compute smart contextual nudge target
  const nudge = useMemo(() => {
    if (pathname === "/") {
      const nextSec = HOME_SECTIONS[currentSectionIdx + 1];
      if (nextSec) {
        return {
          title: HOME_SECTIONS[currentSectionIdx].prompt,
          cta: `Go to ${nextSec.label}`,
          action: () => {
            document.getElementById(nextSec.id)?.scrollIntoView({ behavior: "smooth" });
            setNudgeOpen(false);
          },
        };
      }
      return {
        title: HOME_SECTIONS[HOME_SECTIONS.length - 1].prompt,
        cta: "Visit Events Chronicle",
        action: () => {
          navigate("/events");
          setNudgeOpen(false);
        },
      };
    }

    const flow = ROUTE_FLOW.find((r) => r.path === pathname) || ROUTE_FLOW[0];
    return {
      title: flow.prompt,
      cta: `Go to ${flow.nextLabel}`,
      action: () => {
        navigate(flow.nextPath);
        setNudgeOpen(false);
      },
    };
  }, [pathname, currentSectionIdx, navigate]);

  // Smart bubble flip so it never clips off-screen
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 720;
  const bubbleSide = pos.x > vw / 2 - MASCOT_SIZE / 2 ? "left" : "right";
  const bubbleVert = pos.y < vh * 0.36 ? "bottom" : "top";

  if (hidden) {
    return (
      <button
        type="button"
        className="civi-wake"
        onClick={() => toggleHidden(false)}
        aria-label="Show Civi navigation companion"
      >
        <span className="civi-wake-dot" aria-hidden="true" />
        Guide
      </button>
    );
  }

  return (
    <div
      ref={rootRef}
      className={`civi-wrap${moving ? " is-moving" : ""}${dragging ? " is-dragging" : ""}${
        waving || menuOpen || nudgeOpen ? " is-excited" : ""
      }${facing < 0 ? " face-left" : ""}`}
      style={{
        transform: `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`,
      }}
    >
      {/* Contextual Speech Bubble (Idle Nudge) */}
      {nudgeOpen && !menuOpen && (
        <div
          className={`civi-bubble side-${bubbleSide} vert-${bubbleVert}`}
          role="status"
          aria-live="polite"
        >
          <button
            type="button"
            className="civi-b-close"
            onClick={() => setNudgeOpen(false)}
            aria-label="Dismiss nudge"
          >
            ✕
          </button>
          <div className="civi-b-eyebrow">Civi · Section Guide</div>
          <p>{nudge.title}</p>
          <div className="civi-b-actions">
            <button type="button" className="civi-b-cta" onClick={nudge.action}>
              {nudge.cta} →
            </button>
          </div>
        </div>
      )}

      {/* Interactive Quick-Jump Menu */}
      {menuOpen && (
        <div
          className={`civi-menu side-${bubbleSide} vert-${bubbleVert}`}
          role="dialog"
          aria-label="Civi navigation guide"
        >
          <div className="civi-m-head">
            <span>
              <strong>Civi</strong>
              <small>SCEE-DTU Guide</small>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close guide menu"
            >
              ✕
            </button>
          </div>

          <div className="civi-m-list">
            {ROUTE_FLOW.map((r) => (
              <button
                key={r.path}
                type="button"
                className={pathname === r.path ? "active" : ""}
                onClick={() => {
                  navigate(r.path);
                  setMenuOpen(false);
                }}
              >
                {r.label}
                <span>→</span>
              </button>
            ))}
          </div>

          {pathname === "/" && (
            <>
              <div className="civi-m-div">Jump on this page</div>
              <div className="civi-m-chips">
                {HOME_SECTIONS.slice(1, 7).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" });
                      setMenuOpen(false);
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="civi-m-foot">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                roamNext();
              }}
            >
              Roam
            </button>
            <button type="button" onClick={() => toggleHidden(true)}>
              Hide guide
            </button>
          </div>
        </div>
      )}

      {/* The Cute Mascot Button ("Civi") */}
      <button
        type="button"
        className="civi-bot"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-label="Civi navigation mascot — click to navigate or drag to move"
        title="Hi! I’m Civi — click to navigate or drag me anywhere."
      >
        <span className="civi-shadow" aria-hidden="true" />
        <svg
          className="civi-svg"
          viewBox="0 0 96 104"
          width="74"
          height="80"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="civi-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f9f5ec" />
              <stop offset="100%" stopColor="#ded6c4" />
            </linearGradient>
            <linearGradient id="civi-hat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8d4a6" />
              <stop offset="100%" stopColor="#b9934f" />
            </linearGradient>
            <linearGradient id="civi-visor" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#141d34" />
              <stop offset="100%" stopColor="#080c18" />
            </linearGradient>
          </defs>

          {/* Left tiny arm */}
          <ellipse cx="18" cy="68" rx="6.5" ry="9" fill="#d5ccb8" transform="rotate(18 18 68)" />

          {/* Right tiny arm (waves when nudging/hovering!) */}
          <g className={`civi-arm${waving ? " wave" : ""}`}>
            <ellipse
              cx="78"
              cy="66"
              rx="6.5"
              ry="9"
              fill="#d5ccb8"
              transform="rotate(-24 78 66)"
            />
          </g>

          {/* Little rounded feet */}
          <ellipse cx="38" cy="88" rx="7" ry="4.5" fill="#c9a96e" />
          <ellipse cx="58" cy="88" rx="7" ry="4.5" fill="#c9a96e" />

          {/* Main rounded mascot body */}
          <rect
            x="20"
            y="34"
            width="56"
            height="54"
            rx="27"
            fill="url(#civi-body)"
            stroke="#c9a96e"
            strokeWidth="2.2"
          />

          {/* Cute gold collar tie / emblem */}
          <path
            d="M36 79 Q48 85 60 79"
            fill="none"
            stroke="#c9a96e"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="48" cy="82.5" r="3.4" fill="#7ea892" stroke="#f4f1ea" strokeWidth="1" />

          {/* Glossy dark face screen */}
          <rect
            x="27"
            y="43"
            width="42"
            height="30"
            rx="14"
            fill="url(#civi-visor)"
            stroke="rgba(201,169,110,0.45)"
            strokeWidth="1.2"
          />

          {/* Soft rosy cheeks */}
          <ellipse cx="34.5" cy="63.5" rx="3.8" ry="2.2" fill="#e5a09a" opacity="0.5" />
          <ellipse cx="61.5" cy="63.5" rx="3.8" ry="2.2" fill="#e5a09a" opacity="0.5" />

          {/* Expressive eyes (track cursor + blink!) */}
          {blinking ? (
            <>
              <path
                d="M35 56 Q39 58.5 43 56"
                fill="none"
                stroke="#f4f1ea"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M53 56 Q57 58.5 61 56"
                fill="none"
                stroke="#f4f1ea"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <g transform={`translate(${pupil.x.toFixed(2)}, ${pupil.y.toFixed(2)})`}>
                <circle cx="39" cy="56" r="4.8" fill="#f4f1ea" />
                <circle cx="40.3" cy="54.6" r="1.7" fill="#c9a96e" />
                <circle cx="37.6" cy="54.2" r="1.1" fill="#ffffff" />

                <circle cx="57" cy="56" r="4.8" fill="#f4f1ea" />
                <circle cx="58.3" cy="54.6" r="1.7" fill="#c9a96e" />
                <circle cx="55.6" cy="54.2" r="1.1" fill="#ffffff" />
              </g>
            </>
          )}

          {/* Friendly smile */}
          <path
            d={
              waving || menuOpen || nudgeOpen
                ? "M43.5 63.5 Q48 68.5 52.5 63.5"
                : "M44.5 64 Q48 67 51.5 64"
            }
            fill="none"
            stroke="#e3cfa3"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Tiny golden Civil Engineer hard hat */}
          <g transform="rotate(-4 48 34)">
            <path
              d="M25 34 C25 19, 35 12, 48 12 C61 12, 71 19, 71 34 Z"
              fill="url(#civi-hat)"
              stroke="#8c6d31"
              strokeWidth="1.4"
            />
            {/* Hard hat center ridge */}
            <path
              d="M44 13 C44 11, 52 11, 52 13 L53 31 L43 31 Z"
              fill="#f1e1ba"
              opacity="0.7"
            />
            {/* Hard hat brim */}
            <rect
              x="21"
              y="31.5"
              width="54"
              height="6"
              rx="3"
              fill="#c9a96e"
              stroke="#8c6d31"
              strokeWidth="1.2"
            />
            {/* Tiny SCEE crest dot on hat */}
            <circle cx="48" cy="24" r="3" fill="#0d1322" />
            <circle cx="48" cy="24" r="1.4" fill="#e3cfa3" />
          </g>

          {/* Cute Environmental Engineering sprout on side of hat */}
          <g className="civi-sprout">
            <path
              d="M66 21 Q69 13 73 10"
              fill="none"
              stroke="#7ea892"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <ellipse
              cx="76"
              cy="9"
              rx="5.5"
              ry="3"
              fill="#8ec0a4"
              transform="rotate(-24 76 9)"
            />
            <ellipse
              cx="69"
              cy="12"
              rx="4.2"
              ry="2.3"
              fill="#6f9a82"
              transform="rotate(28 69 12)"
            />
          </g>
        </svg>

        {nudgeOpen && !menuOpen && <span className="civi-ping" aria-hidden="true" />}
      </button>
    </div>
  );
}
