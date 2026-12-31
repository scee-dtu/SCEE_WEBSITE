import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { EVENTS } from "../data/sceeData";
import { useDrawer } from "../context/DrawerContext";
import { ConstellationCanvas, Counter, SplitText } from "./ui/MotionPrimitives";

const CATEGORIES = ["All", "Orientation", "Outreach", "Sustainability", "Technical", "Digital"];

const Events = () => {
  const { openEvent } = useDrawer();
  const [filter, setFilter] = useState("All");
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const listRef = useRef(null);
  const itemRefs = useRef([]);

  const visibleEvents =
    filter === "All" ? EVENTS : EVENTS.filter((e) => e.category === filter);

  const drawerList = visibleEvents.map((e) => ({ type: "event", id: e.id }));

  useEffect(() => {
    setActiveIdx(0);
    const onScroll = () => {
      if (!listRef.current) return;
      const r = listRef.current.getBoundingClientRect();
      const mid = window.innerHeight * 0.48;
      const p = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height)));
      setProgress(p);

      let current = 0;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        if (el.getBoundingClientRect().top < mid + 40) current = i;
      });
      setActiveIdx(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [filter, visibleEvents.length]);

  const activeEvent = visibleEvents[activeIdx] || visibleEvents[0];

  return (
    <>
      <header className="ph" style={{ "--g1": "rgba(201, 169, 110, 0.28)" }}>
        <ConstellationCanvas count={120} color="201,169,110" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap ph-grid">
          <div>
            <div className="crumb mono rv">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Events Chronicle</span>
            </div>
            <h1>
              <SplitText text="Year in" accent="chronicle." />
            </h1>
            <div className="meta">
              <p className="rv d2">
                Every documented initiative, competition, outreach programme, webinar, and
                digital milestone of SCEE-DTU during the 2025–26 academic session—complete
                with original media.
              </p>
              <div className="cnt rv d3">
                <div>
                  <Counter value={EVENTS.length} />
                  <span className="mono">Initiatives</span>
                </div>
                <div>
                  <Counter value={1800} suffix="+" />
                  <span className="mono">Combined reach</span>
                </div>
                <div>
                  <b className="gold">5</b>
                  <span className="mono">Aarambh contests</span>
                </div>
              </div>
            </div>
          </div>
          <div className="pv rv d2" aria-hidden="true">
            <img src="/media/events/aarambh-treasure.jpg" alt="" />
          </div>
        </div>
      </header>

      <section className="band" style={{ paddingTop: 48 }}>
        <div className="wrap">
          <div className="filt stk" role="group" aria-label="Filter events by category">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? EVENTS.length
                  : EVENTS.filter((e) => e.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={filter === cat}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                  <sup>{count}</sup>
                </button>
              );
            })}
          </div>

          <div className="tl" style={{ marginTop: 32 }}>
            <aside className="yr" aria-label="Chronicle progress">
              <div>
                <div className="lab mono">Timeline</div>
                <div className="big">
                  {activeEvent?.year || "2026"}
                  <small>{activeEvent?.month || "JUN"}</small>
                </div>
              </div>

              <div className="pr">
                <div className="ch mono">
                  Chapter <b>{String(activeIdx + 1).padStart(2, "0")}</b> of{" "}
                  {String(visibleEvents.length).padStart(2, "0")}
                </div>
                <div className="bar">
                  <i style={{ transform: `scaleX(${progress.toFixed(4)})` }} />
                </div>
                <div className="jump">
                  {visibleEvents.map((ev, i) => (
                    <button
                      key={ev.id}
                      type="button"
                      className={i === activeIdx ? "on" : ""}
                      onClick={() => {
                        itemRefs.current[i]?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                    >
                      {ev.index}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <ol className="ent" ref={listRef}>
              <span
                className="fill"
                style={{ transform: `scaleY(${progress.toFixed(4)})` }}
                aria-hidden="true"
              />
              {visibleEvents.map((ev, i) => (
                <li
                  key={ev.id}
                  id={ev.id}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className={`e${i <= activeIdx ? " on" : ""}`}
                >
                  <div className="when mono">
                    <b>{ev.index}</b>
                    <span>{ev.date}</span>
                    <span>· {ev.category}</span>
                    <span>· {ev.reportPage}</span>
                  </div>
                  <h3>{ev.title}</h3>
                  <p>{ev.summary}</p>

                  {ev.subEvents?.length > 0 && (
                    <div className="e-subs">
                      {ev.subEvents.map((se) => (
                        <span key={se.title}>{se.title}</span>
                      ))}
                    </div>
                  )}

                  <div className="e-media">
                    {ev.photos.slice(0, 3).map((src, pi) => (
                      <button
                        key={src}
                        type="button"
                        className="pic"
                        data-cur="view"
                        data-cur-text="GALLERY"
                        onClick={() => openEvent(ev.id, drawerList)}
                        aria-label={`Open ${ev.title} gallery photo ${pi + 1}`}
                      >
                        <img src={src} alt={`${ev.title} — ${pi + 1}`} loading="lazy" />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="go"
                    onClick={() => openEvent(ev.id, drawerList)}
                  >
                    Open full dossier &amp; {ev.photos.length} photos →
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
};

export default Events;
