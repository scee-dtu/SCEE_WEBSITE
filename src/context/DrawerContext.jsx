import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { ACHIEVEMENTS, EVENTS, SOCIETY_INFO } from "../data/sceeData";

const DrawerContext = createContext(null);

export const useDrawer = () => useContext(DrawerContext);

function PhotoViewer({ photos = [], alt = "" }) {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);

  useEffect(() => {
    setIndex(0);
  }, [photos]);

  if (!photos.length) return null;

  const go = (next) => setIndex((next + photos.length) % photos.length);

  return (
    <div
      className="mv"
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div
        className="bg"
        style={{ backgroundImage: `url('${photos[index]}')` }}
        aria-hidden="true"
      />
      {photos.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={alt ? `${alt} — photo ${i + 1}` : `Photo ${i + 1}`}
          className={i === index ? "on" : ""}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
      {photos.length > 1 && (
        <>
          <button
            type="button"
            className="nv p"
            onClick={() => go(index - 1)}
            aria-label="Previous photo"
          >
            ←
          </button>
          <button
            type="button"
            className="nv n"
            onClick={() => go(index + 1)}
            aria-label="Next photo"
          >
            →
          </button>
          <div className="dots">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                className={i === index ? "on" : ""}
                aria-label={`Photo ${i + 1}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function DrawerProvider({ children }) {
  const [state, setState] = useState({
    open: false,
    type: null, // 'event' | 'achievement'
    id: null,
    list: [],
  });
  const [morph, setMorph] = useState(null); // { src, from, to, active }
  const bodyRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocusRef = useRef(null);

  const openItem = useCallback((type, id, customList, origin = null) => {
    if (!lastFocusRef.current) lastFocusRef.current = document.activeElement;
    const defaultList =
      type === "event"
        ? EVENTS.map((e) => ({ type: "event", id: e.id }))
        : ACHIEVEMENTS.map((a) => ({ type: "achievement", id: a.id }));
    const list = customList && customList.length ? customList : defaultList;
    setState({ open: true, type, id, list });

    if (origin && origin.rect && origin.src) {
      const r = origin.rect;
      // Estimate target photo viewer slot inside the right-hand drawer
      const vw = window.innerWidth;
      const drawerW = Math.min(vw * 0.94, 880);
      const pad = vw < 640 ? 20 : 36;
      const targetLeft = vw - drawerW + pad;
      const targetWidth = drawerW - pad * 2;
      const targetHeight = Math.min(420, Math.max(240, targetWidth * 0.54));
      const targetTop = 180;
      setMorph({
        src: origin.src,
        from: { top: r.top, left: r.left, width: r.width, height: r.height, borderRadius: 12 },
        to: { top: targetTop, left: targetLeft, width: targetWidth, height: targetHeight, borderRadius: 18 },
        active: false,
        fading: false,
      });
    } else {
      setMorph(null);
    }
  }, []);

  useEffect(() => {
    if (!morph) return;
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setMorph((prev) => (prev ? { ...prev, active: true } : null));
      });
    });
    const tFade = setTimeout(() => {
      setMorph((prev) => (prev ? { ...prev, fading: true } : null));
    }, 460);
    const tClear = setTimeout(() => {
      setMorph(null);
    }, 760);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(tFade);
      clearTimeout(tClear);
    };
  }, [morph?.src, morph?.from?.top, morph?.from?.left]);

  const openEvent = useCallback(
    (id, list, origin) => openItem("event", id, list, origin),
    [openItem]
  );
  const openAchievement = useCallback(
    (id, list, origin) => openItem("achievement", id, list, origin),
    [openItem]
  );

  const close = useCallback(() => {
    setState((prev) => ({ ...prev, open: false }));
    setTimeout(() => {
      if (lastFocusRef.current && lastFocusRef.current.focus) {
        lastFocusRef.current.focus({ preventScroll: true });
      }
      lastFocusRef.current = null;
    }, 60);
  }, []);

  const step = useCallback((dir) => {
    setState((prev) => {
      if (!prev.list.length) return prev;
      const idx = prev.list.findIndex((x) => x.type === prev.type && x.id === prev.id);
      const next = prev.list[(idx + dir + prev.list.length) % prev.list.length];
      return { ...prev, type: next.type, id: next.id };
    });
  }, []);

  useEffect(() => {
    if (state.open) {
      document.body.style.overflow = "hidden";
      bodyRef.current && (bodyRef.current.scrollTop = 0);
      setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 40);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [state.open, state.id, state.type]);

  useEffect(() => {
    if (!state.open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.open, close, step]);

  const currentIdx = state.list.findIndex(
    (x) => x.type === state.type && x.id === state.id
  );
  const nextItem =
    state.list.length > 0 && currentIdx >= 0
      ? state.list[(currentIdx + 1) % state.list.length]
      : null;

  const eventData =
    state.type === "event" ? EVENTS.find((e) => e.id === state.id) : null;
  const achData =
    state.type === "achievement"
      ? ACHIEVEMENTS.find((a) => a.id === state.id)
      : null;

  const nextTitle = nextItem
    ? nextItem.type === "event"
      ? EVENTS.find((e) => e.id === nextItem.id)?.title
      : ACHIEVEMENTS.find((a) => a.id === nextItem.id)?.title
    : "";

  return (
    <DrawerContext.Provider value={{ openEvent, openAchievement, close }}>
      {children}
      {morph && (
        <div
          className={`morph-fly${morph.active ? " active" : ""}${morph.fading ? " fading" : ""}`}
          aria-hidden="true"
          style={{
            top: `${(morph.active ? morph.to : morph.from).top}px`,
            left: `${(morph.active ? morph.to : morph.from).left}px`,
            width: `${(morph.active ? morph.to : morph.from).width}px`,
            height: `${(morph.active ? morph.to : morph.from).height}px`,
            borderRadius: `${(morph.active ? morph.to : morph.from).borderRadius}px`,
          }}
        >
          <img src={morph.src} alt="" />
        </div>
      )}
      <div
        className={`ov${state.open ? " on" : ""}`}
        onClick={close}
        aria-hidden={!state.open}
      />
      <aside
        className={`dr${state.open ? " on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!state.open}
        aria-label={eventData?.title || achData?.title || "Detail view"}
      >
        <div className="dbar">
          <span className="t">
            {currentIdx >= 0
              ? `${String(currentIdx + 1).padStart(2, "0")} / ${String(
                  state.list.length
                ).padStart(2, "0")}`
              : ""}
          </span>
          <button type="button" onClick={() => step(-1)} aria-label="Previous">
            ←
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next">
            →
          </button>
          <button
            ref={closeRef}
            type="button"
            className="close-btn"
            onClick={close}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="db" ref={bodyRef}>
          {eventData && (
            <>
              <PhotoViewer photos={eventData.photos} alt={eventData.title} />
              <div className="whead">
                <div className="tbadge">
                  ◆ {eventData.badge} · {eventData.category}
                </div>
                <h2>{eventData.title}</h2>
                <div className="org">
                  {eventData.date} · {eventData.venue}
                </div>
                <p className="sub">{eventData.summary}</p>
              </div>
              <div className="sto">
                <div className="dk">
                  {eventData.kpis.map(([val, lbl]) => (
                    <div key={lbl}>
                      <b>{val}</b>
                      <span>{lbl}</span>
                    </div>
                  ))}
                </div>

                <div className="chap">
                  <h4>Overview</h4>
                  <div>
                    {eventData.overview.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                {eventData.subEvents?.length > 0 && (
                  <div className="chap">
                    <h4>Programme</h4>
                    <div className="sub-events">
                      {eventData.subEvents.map((se) => (
                        <div className="sub-ev-item" key={se.title}>
                          <small>{se.meta}</small>
                          <b>{se.title}</b>
                          <p>{se.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="chap">
                  <h4>Impact &amp; Record</h4>
                  <div>
                    {eventData.highlights.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    <p
                      className="mono"
                      style={{ color: "var(--gold)", marginTop: 14, fontSize: 11 }}
                    >
                      Source: Annual Report 2025–26 · {eventData.reportPage}
                    </p>
                  </div>
                </div>

                <div className="chap">
                  <h4>Partners</h4>
                  <div className="tg">
                    {eventData.collaborators.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22 }}>
                  <a
                    className="btn l"
                    href={SOCIETY_INFO.reportPdf}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open Annual Report PDF <span className="ar">↗</span>
                  </a>
                </div>

                {nextItem && (
                  <button
                    type="button"
                    className="nx"
                    onClick={() => openItem(nextItem.type, nextItem.id, state.list)}
                  >
                    <span>
                      <small>Up next</small>
                      <strong>{nextTitle}</strong>
                    </span>
                    <span className="ar">→</span>
                  </button>
                )}
              </div>
            </>
          )}

          {achData && (
            <>
              <PhotoViewer photos={[achData.photo]} alt={achData.title} />
              <div className="whead">
                <div className="tbadge">
                  ◆ {achData.badge} · {achData.category}
                </div>
                <h2>{achData.title}</h2>
                <div className="org">
                  {achData.role} · {achData.org}
                </div>
                <p className="sub">{achData.summary}</p>
              </div>
              <div className="sto">
                <div className="chap">
                  <h4>Honouree(s)</h4>
                  <div>
                    <p style={{ color: "var(--ink)", fontWeight: 600 }}>
                      {achData.students}
                    </p>
                  </div>
                </div>
                <div className="chap">
                  <h4>Details</h4>
                  <div>
                    {achData.details.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    <p
                      className="mono"
                      style={{ color: "var(--gold)", marginTop: 14, fontSize: 11 }}
                    >
                      Annual Report 2025–26 · {achData.reportPage}
                    </p>
                  </div>
                </div>
                {nextItem && (
                  <button
                    type="button"
                    className="nx"
                    onClick={() => openItem(nextItem.type, nextItem.id, state.list)}
                  >
                    <span>
                      <small>Up next</small>
                      <strong>{nextTitle}</strong>
                    </span>
                    <span className="ar">→</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </aside>
    </DrawerContext.Provider>
  );
}
