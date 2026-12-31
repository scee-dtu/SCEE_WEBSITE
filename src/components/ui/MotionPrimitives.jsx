import { useEffect, useRef, useState } from "react";
import { SOCIETY_INFO } from "../../data/sceeData";

const isReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isFinePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* --------------------------------------------------------------------------
   Global Scroll Observer for .rv, .split, .clip
   -------------------------------------------------------------------------- */
export function useRevealObserver(triggerKey) {
  useEffect(() => {
    const els = document.querySelectorAll(".rv, .split, .clip");
    if (isReducedMotion()) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.01 }
    );

    const revealInView = () => {
      document.querySelectorAll(".rv, .split, .clip").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.02 && r.bottom > -20) {
          el.classList.add("in");
        }
      });
    };

    els.forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });

    const t1 = setTimeout(revealInView, 80);
    const t2 = setTimeout(revealInView, 450);
    window.addEventListener("scroll", revealInView, { passive: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", revealInView);
      io.disconnect();
    };
  }, [triggerKey]);
}

/* --------------------------------------------------------------------------
   Word-Split Masked Heading Reveal (from rajkeshavmi4/portfolio)
   -------------------------------------------------------------------------- */
export function SplitText({ text, accent, delay = 0 }) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const accentWords = accent ? accent.trim().split(/\s+/).filter(Boolean) : [];
  let idx = 0;

  return (
    <span className="split" data-split="true">
      {words.map((w, i) => {
        const d = (idx++ * 0.06 + delay).toFixed(2);
        return (
          <span key={`w-${i}`}>
            <span className="w">
              <span style={{ transitionDelay: `${d}s` }}>{w}</span>
            </span>{" "}
          </span>
        );
      })}
      {accentWords.map((w, i) => {
        const d = (idx++ * 0.06 + delay).toFixed(2);
        return (
          <span key={`a-${i}`}>
            <span className="w">
              <span style={{ transitionDelay: `${d}s` }}>
                <i className="s grad">{w}</i>
              </span>
            </span>
            {i < accentWords.length - 1 ? " " : ""}
          </span>
        );
      })}
    </span>
  );
}

/* --------------------------------------------------------------------------
   Quartic Ease-Out Stat Counter
   -------------------------------------------------------------------------- */
export function Counter({ value, prefix = "", suffix = "", raw = false }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(raw ? String(value) : "0");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (isReducedMotion()) {
      setDisplay(raw ? String(value) : value.toLocaleString("en-IN"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const startVal = raw ? Math.max(value - 35, 0) : 0;
        const t0 = performance.now();
        const dur = 1600;
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 4);
          const cur = Math.round(startVal + (value - startVal) * eased);
          setDisplay(raw ? String(cur) : cur.toLocaleString("en-IN"));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.1 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [value, raw]);

  return (
    <b ref={ref}>
      {prefix}
      {display}
      {suffix}
    </b>
  );
}

/* --------------------------------------------------------------------------
   Calm Architectural Constellation Canvas (from site.js)
   -------------------------------------------------------------------------- */
export function ConstellationCanvas({ count = 130, color = "201,169,110" }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d", { alpha: true });
    let w = 0;
    let h = 0;
    let particles = [];
    let mx = -999;
    let my = -999;
    let vis = true;
    let raf = 0;
    let lastT = 0;

    const size = () => {
      const r = cv.parentElement.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      cv.width = w;
      cv.height = h;
      const n = Math.round(count * Math.min(1.05, Math.max(0.45, w / 1300)));
      particles = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.25,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        t: Math.random() * 6.28,
      }));
    };

    size();
    const onResize = () => size();
    window.addEventListener("resize", onResize);

    const parent = cv.parentElement;
    const onMove = (e) => {
      const r = cv.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onLeave = () => {
      mx = -999;
      my = -999;
    };
    parent.addEventListener("mousemove", onMove, { passive: true });
    parent.addEventListener("mouseleave", onLeave);

    const io = new IntersectionObserver((entries) => {
      vis = entries[0].isIntersecting;
      if (vis && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);

    const rm = isReducedMotion();
    const draw = (t) => {
      raf = 0;
      if (!vis) return;
      raf = requestAnimationFrame(draw);
      if (t - lastT < 42) return;
      lastT = t;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (!rm) {
          p.x += p.vx * p.z;
          p.y += p.vy * p.z;
          if (mx > -999) {
            const dx = p.x - mx;
            const dy = p.y - my;
            const d2 = dx * dx + dy * dy;
            if (d2 < 19600) {
              const d = Math.sqrt(d2) || 1;
              p.x += (dx / d) * 0.7;
              p.y += (dy / d) * 0.7;
            }
          }
        }
        if (p.x < 0) p.x = w;
        else if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        else if (p.y > h) p.y = 0;

        const alpha = (0.2 + 0.45 * Math.abs(Math.sin(t * 0.001 + p.t))) * p.z;
        const s = p.z * 1.75;
        ctx.fillStyle = `rgba(${color},${alpha.toFixed(3)})`;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }

      if (mx > -999) {
        ctx.lineWidth = 0.6;
        ctx.strokeStyle = `rgba(${color},0.22)`;
        ctx.beginPath();
        for (const p of particles) {
          const dx = p.x - mx;
          const dy = p.y - my;
          if (dx * dx + dy * dy < 32000) {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
          }
        }
        ctx.stroke();
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
      io.disconnect();
    };
  }, [count, color]);

  return <canvas ref={ref} aria-hidden="true" />;
}

/* --------------------------------------------------------------------------
   3D Tilt & Subtle Champagne Glare Wrapper
   -------------------------------------------------------------------------- */
export function TiltWrap({ as = "div", strength = 5, className = "", children, ...rest }) {
  const ref = useRef(null);
  const Tag = as;

  const onMove = (e) => {
    if (!isFinePointer() || isReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transition = "transform 0.12s ease-out";
    el.style.transform = `perspective(950px) rotateX(${((0.5 - y) * strength).toFixed(
      2
    )}deg) rotateY(${((x - 0.5) * strength).toFixed(2)}deg)`;
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
    el.style.transform = "";
  };

  return (
    <Tag
      ref={ref}
      className={`tilt ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      {children}
      <span className="glare" aria-hidden="true" />
    </Tag>
  );
}

/* --------------------------------------------------------------------------
   Magnetic Button Surface
   -------------------------------------------------------------------------- */
export function Magnetic({ strength = 0.24, className = "", as = "div", children, ...rest }) {
  const ref = useRef(null);
  const Tag = as;

  const onMove = (e) => {
    if (!isFinePointer() || isReducedMotion()) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transition = "transform 0.12s ease-out";
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${
      (e.clientY - r.top - r.height / 2) * strength
    }px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
    el.style.transform = "";
  };

  return (
    <Tag
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* --------------------------------------------------------------------------
   First-Visit Formal Preloader (00 → 100)
   -------------------------------------------------------------------------- */
export function Preloader({ onReady }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (isReducedMotion()) return false;
    return !sessionStorage.getItem("scee-2026-seen");
  });
  const [done, setDone] = useState(false);
  const [num, setNum] = useState(0);

  useEffect(() => {
    if (!visible) {
      onReady?.();
      return;
    }
    sessionStorage.setItem("scee-2026-seen", "1");
    const t0 = performance.now();
    const D = 1250;
    let raf = 0;

    const tick = (t) => {
      const p = Math.min(1, (t - t0) / D);
      const e = 1 - Math.pow(1 - p, 3);
      setNum(Math.round(e * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onReady?.();
          setTimeout(() => setVisible(false), 1000);
        }, 120);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, onReady]);

  if (!visible) return null;

  return (
    <div className={`loader${done ? " done" : ""}`} aria-hidden="true">
      <div className="ln mono">
        <div className="ld-brand">
          <img src={SOCIETY_INFO.logo} alt="" />
          <span>SCEE-DTU · Est. 2009</span>
        </div>
        <span>Annual Report · {SOCIETY_INFO.academicYear}</span>
      </div>
      <div>
        <div className="big">
          <span>{String(num).padStart(2, "0")}</span>
          <em className="mono" style={{ fontSize: 12, color: "var(--mute)", fontStyle: "normal" }}>
            Delhi Technological University
          </em>
        </div>
        <div className="bar">
          <i style={{ transform: `scaleX(${num / 100})` }} />
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Custom Dual Cursor (Fine-Pointer Desktop Only)
   -------------------------------------------------------------------------- */
export function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState("VIEW");

  useEffect(() => {
    if (!isFinePointer() || isReducedMotion()) return;
    document.documentElement.classList.add("has-cur");

    let mx = -120;
    let my = -120;
    let cx = -120;
    let cy = -120;
    let raf = 0;

    const loop = () => {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      if (Math.abs(mx - cx) + Math.abs(my - cy) > 0.25) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onOver = (e) => {
      const v = e.target.closest("[data-cur='view']");
      const h = e.target.closest("a, button");
      if (ringRef.current) {
        ringRef.current.classList.toggle("view", Boolean(v));
        ringRef.current.classList.toggle("hov", !v && Boolean(h));
      }
      if (v) setLabel(v.getAttribute("data-cur-text") || "VIEW");
    };

    const onLeave = () => {
      mx = -120;
      my = -120;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-cur");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="cur" ref={ringRef} aria-hidden="true">
        <span>{label}</span>
      </div>
      <div className="cur-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
