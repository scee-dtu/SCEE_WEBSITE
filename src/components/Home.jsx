import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ACHIEVEMENTS,
  COLLABORATIONS,
  EVENTS,
  IMPACT_STATS,
  INSTITUTION_MARKS,
  NEWSLETTERS,
  PARTNER_MARKS,
  SENIOR_COUNCIL,
  SOCIETY_INFO,
} from "../data/sceeData";
import { useDrawer } from "../context/DrawerContext";
import {
  ConstellationCanvas,
  Counter,
  Magnetic,
  SplitText,
  TiltWrap,
} from "./ui/MotionPrimitives";

const MANIFESTO_WORDS = [
  { text: "Founded", accent: false },
  { text: "in", accent: false },
  { text: "2009,", accent: false },
  { text: "SCEE-DTU", accent: false },
  { text: "stands", accent: false },
  { text: "as", accent: false },
  { text: "the", accent: false },
  { text: "oldest", accent: false },
  { text: "technical", accent: false },
  { text: "society", accent: false },
  { text: "of", accent: false },
  { text: "the", accent: false },
  { text: "department—bridging", accent: false },
  { text: "academic rigour", accent: true },
  { text: "with", accent: false },
  { text: "real-world", accent: false },
  { text: "engineering,", accent: false },
  { text: "sustainability,", accent: false },
  { text: "and", accent: false },
  { text: "service.", accent: false },
];

const TICKER_ITEMS = [
  ["Envirosity 6.0", "1,500+ students"],
  ["Aarambh ’26", "40+ colleges"],
  ["Harit-Manthan", "Top 3 National"],
  ["CemHack ’26", "3rd National"],
  ["HPAIR Harvard", "Delegate"],
  ["Envirochamp", "1 of 9 in India"],
  ["Parichay ’25", "Orientation"],
  ["Open House", "SCEE × OEA"],
  ["Plantation Drive", "Japanese Park"],
  ["SCEE Summit", "15 teams"],
];

const Home = () => {
  const { openEvent, openAchievement } = useDrawer();
  const [collabFilter, setCollabFilter] = useState("All");
  const [litCount, setLitCount] = useState(0);

  const manifestoRef = useRef(null);
  const hsRef = useRef(null);
  const railRef = useRef(null);
  const hbarRef = useRef(null);
  const portraitRef = useRef(null);
  const nameRef = useRef(null);

  const totalWords = useMemo(
    () =>
      MANIFESTO_WORDS.reduce(
        (acc, w) => acc + w.text.split(/\s+/).filter(Boolean).length,
        0
      ),
    []
  );

  // Scroll-lit manifesto, pinned horizontal rail & subtle hero parallax
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setRailHeight = () => {
      if (!hsRef.current || !railRef.current) return;
      if (window.innerWidth <= 780) {
        hsRef.current.style.removeProperty("--hh");
        return;
      }
      const over = Math.max(0, railRef.current.scrollWidth - window.innerWidth + 40);
      hsRef.current.style.setProperty("--hh", `${window.innerHeight + over}px`);
    };

    setRailHeight();
    window.addEventListener("resize", setRailHeight);
    window.addEventListener("load", setRailHeight);

    const onScroll = () => {
      // Word-by-word illumination
      if (manifestoRef.current) {
        const r = manifestoRef.current.getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35))
        );
        setLitCount(rm ? totalWords : Math.round(p * totalWords));
      }

      // Pinned horizontal rail
      if (hsRef.current && railRef.current && hbarRef.current && window.innerWidth > 780) {
        const b = hsRef.current.getBoundingClientRect();
        const tot = Math.max(1, hsRef.current.offsetHeight - window.innerHeight);
        const pr = Math.min(1, Math.max(0, -b.top / tot));
        const over = Math.max(0, railRef.current.scrollWidth - window.innerWidth + 40);
        railRef.current.style.transform = `translate3d(${(-pr * over).toFixed(1)}px, 0, 0)`;
        hbarRef.current.style.transform = `scaleX(${pr.toFixed(4)})`;
      }

      // Subtle hero parallax
      if (!rm && portraitRef.current && nameRef.current) {
        const y = Math.min(window.scrollY, window.innerHeight);
        portraitRef.current.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
        nameRef.current.style.transform = `translate3d(0, ${(y * 0.06).toFixed(1)}px, 0)`;
        nameRef.current.style.opacity = String(Math.max(0.15, 1 - (y / window.innerHeight) * 0.82));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("resize", setRailHeight);
      window.removeEventListener("load", setRailHeight);
      window.removeEventListener("scroll", onScroll);
    };
  }, [totalWords]);

  const collabCats = ["All", "Sustainability", "Technical", "Outreach"];
  const filteredCollabs =
    collabFilter === "All"
      ? COLLABORATIONS
      : COLLABORATIONS.filter((c) => c.category === collabFilter);

  const eventList = EVENTS.map((e) => ({ type: "event", id: e.id }));
  const achList = ACHIEVEMENTS.map((a) => ({ type: "achievement", id: a.id }));

  const aarambh = EVENTS.find((e) => e.id === "aarambh-26");
  const sideFlagships = ["envirosity-6", "open-house-25", "scee-summit-26"].map((id) =>
    EVENTS.find((e) => e.id === id)
  );

  const harit = ACHIEVEMENTS.find((a) => a.id === "harit-manthan");
  const spotlightAch = [
    ["cemhack-26", "w3"],
    ["ritvik-honours", "w3"],
    ["akansha-fellowship", ""],
    ["aai-trio", ""],
    ["harshit-gail", ""],
  ].map(([id, cls]) => ({ item: ACHIEVEMENTS.find((a) => a.id === id), cls }));

  // Build split character spans for display wordmark
  const line1 = "SCEE";
  const line2 = "DTU";

  let wordCounter = 0;

  return (
    <>
      {/* ==================== HERO ==================== */}
      <section className="hero" id="hero">
        <div className="aur" aria-hidden="true" />
        <ConstellationCanvas count={150} color="201,169,110" />

        <div className="hgrid">
          <div>
            <div className="kick mono rv">
              <span>
                <b>◆</b> Est. 3 Feb 2009 · DTU
              </span>
              <span>Department of Civil and Environmental Engineering</span>
              <span>Annual Report 2025–26</span>
            </div>

            <h1 className="name" ref={nameRef} aria-label="SCEE-DTU">
              <span className="ln" aria-hidden="true">
                {[...line1].map((ch, i) => (
                  <span
                    className="ch"
                    key={`l1-${i}`}
                    style={{ transitionDelay: `${(0.12 + i * 0.055).toFixed(2)}s` }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
              <span className="ln" aria-hidden="true">
                {[...line2].map((ch, i) => (
                  <span
                    className="ch"
                    key={`l2-${i}`}
                    style={{ transitionDelay: `${(0.32 + i * 0.06).toFixed(2)}s` }}
                  >
                    {ch}
                  </span>
                ))}
                <i className="s">.</i>
              </span>
            </h1>

            <p className="hero-sub rv d1">
              Society for Civil and Environmental Engineers
            </p>
            <p className="lede rv d2">
              The oldest technical society of Delhi Technological University. Documenting{" "}
              <b>eight flagship initiatives</b>, <b>national podium finishes</b>, and{" "}
              <b>student honours</b> from the 2025–26 academic session.
            </p>

            <div className="cta rv d3">
              <Magnetic>
                <Link className="btn p" to="/events">
                  Explore 2025–26 <span className="ar">→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  className="btn g"
                  href={SOCIETY_INFO.reportPdf}
                  target="_blank"
                  rel="noreferrer"
                >
                  Annual Report PDF <span className="ar">↗</span>
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="portrait" ref={portraitRef}>
            <div className="badge-r" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <defs>
                  <path
                    id="scee-cp"
                    d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0"
                  />
                </defs>
                <text
                  fontFamily="JetBrains Mono"
                  fontSize="6.5"
                  letterSpacing="1.6"
                  fill="#e3cfa3"
                >
                  <textPath href="#scee-cp" startOffset="0%">
                    SCEE-DTU · CIVIL &amp; ENV · EST. 2009 ·
                  </textPath>
                </text>
              </svg>
              <b>
                <img src={SOCIETY_INFO.logo} alt="" />
              </b>
            </div>

            <div className="arch">
              <img
                src="/media/campus/dtu-oat-sunset.jpg"
                alt="Delhi Technological University campus"
                fetchPriority="high"
              />
            </div>

            <div className="chipf c1">
              <b>1,500+</b>
              <small>Envirosity 6.0 reach</small>
            </div>
            <div className="chipf c2">
              <b>300+</b>
              <small>Aarambh ’26 · 40+ colleges</small>
            </div>
            <div className="chipf c3">
              <b>2009</b>
              <small>Oldest technical society</small>
            </div>
          </div>
        </div>

        <div className="hfoot mono">
          <span className="sc">
            <i />
            Scroll
          </span>
          <span className="hide-m">
            Session 2025–26:{" "}
            <span className="rot">
              <span>Envirosity 6.0 × IGS Delhi Chapter</span>
              <span>Aarambh ’26 under Invictus ’26</span>
              <span>Harit-Manthan &amp; CemHack Podiums</span>
              <span>Official Digital Archive Launched</span>
            </span>
          </span>
          <span>New Delhi, India</span>
        </div>
      </section>

      {/* ==================== DUAL MARQUEE ==================== */}
      <div className="logos">
        <p className="mono lgl">Institutional collaborations &amp; event partners</p>
        <div className="mq" style={{ "--t": "52s" }}>
          <div className="tr">
            {PARTNER_MARKS.map((p) => (
              <span className="it" key={p.code}>
                <span className={`org-mark${p.logo ? " org-logo" : ""}`}>
                  {p.logo ? <img src={p.logo} alt={p.name} loading="lazy" /> : p.code}
                </span>
                {p.name}
              </span>
            ))}
          </div>
          <div className="tr" aria-hidden="true">
            {PARTNER_MARKS.map((p) => (
              <span className="it" key={`dup-${p.code}`}>
                <span className={`org-mark${p.logo ? " org-logo" : ""}`}>
                  {p.logo ? <img src={p.logo} alt="" loading="lazy" /> : p.code}
                </span>
                {p.name}
              </span>
            ))}
          </div>
        </div>

        <p className="mono lgl" style={{ marginTop: 26 }}>
          Where our members interned, researched &amp; competed in 2025–26
        </p>
        <div className="mq rev" style={{ "--t": "64s" }}>
          <div className="tr">
            {INSTITUTION_MARKS.map((m) => (
              <span className="it" key={m.code}>
                <span className={`org-mark${m.logo ? " org-logo" : ""}`}>
                  {m.logo ? <img src={m.logo} alt={m.name} loading="lazy" /> : m.code}
                </span>
                {m.name}
              </span>
            ))}
          </div>
          <div className="tr" aria-hidden="true">
            {INSTITUTION_MARKS.map((m) => (
              <span className="it" key={`dup-${m.code}`}>
                <span className={`org-mark${m.logo ? " org-logo" : ""}`}>
                  {m.logo ? <img src={m.logo} alt="" loading="lazy" /> : m.code}
                </span>
                {m.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== 01 / ABOUT ==================== */}
      <section className="band" id="about">
        <div className="wrap">
          <div className="about">
            <figure className="ph2" style={{ margin: 0 }}>
              <div className="clip">
                <img
                  src="/media/campus/scee-group.jpg"
                  alt="SCEE-DTU members on campus"
                  loading="lazy"
                />
              </div>
              <figcaption className="mono">
                Society for Civil &amp; Environmental Engineers · DTU
              </figcaption>
            </figure>

            <div>
              <div className="lab mono">
                01 <b>/</b> Mandate &amp; Legacy
              </div>
              <p className="big-q" ref={manifestoRef}>
                {MANIFESTO_WORDS.map((seg, si) => {
                  const pieces = seg.text.split(/\s+/).filter(Boolean);
                  return pieces.map((word, wi) => {
                    const isLit = wordCounter++ < litCount;
                    return (
                      <span key={`${si}-${wi}`}>
                        <span className={`wd${isLit ? " lit" : ""}`}>
                          {seg.accent ? <i className="s grad">{word}</i> : word}
                        </span>{" "}
                      </span>
                    );
                  });
                })}
              </p>

              <p className="body rv">
                Guided by Faculty Advisors Dr. A.K. Srivastava (Department of Civil
                Engineering) and Mr. Prateek Saini (Department of Environmental Science &amp;
                Engineering), SCEE-DTU convenes hands-on engineering competitions, national
                sustainability forums, school outreach drives, and alumni mentorship
                sessions.
              </p>
              <p className="body rv">
                This edition presents a comprehensive formal archive of the 2025–26
                academic year—bringing together every documented event, collaboration,
                competition, internship, and national recognition alongside original event
                photography.
              </p>

              <div className="stats">
                {IMPACT_STATS.map((st, idx) => (
                  <div className={`rv${idx % 3 ? ` d${idx % 3}` : ""}`} key={st.label}>
                    <Counter value={st.value} suffix={st.suffix || ""} raw={st.raw} />
                    <span>{st.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MILESTONE TICKER ==================== */}
      <div className="ticker mq" style={{ "--t": "44s" }} aria-hidden="true">
        <div className="tr">
          {TICKER_ITEMS.map(([title, note]) => (
            <span className="it" key={title}>
              {title} <em>{note}</em>
            </span>
          ))}
        </div>
        <div className="tr">
          {TICKER_ITEMS.map(([title, note]) => (
            <span className="it" key={`dup-${title}`}>
              {title} <em>{note}</em>
            </span>
          ))}
        </div>
      </div>

      {/* ==================== 02 / EXPLORE PORTALS ==================== */}
      <section className="band" id="explore">
        <div className="wrap">
          <div className="sh">
            <div>
              <div className="lab mono">
                02 <b>/</b> Explore
              </div>
              <h2>
                <SplitText text="Four pillars of the" accent="archive." />
              </h2>
            </div>
            <p className="rv">
              The complete chronological record of events, every documented student
              honour and internship, the faculty and senior council leading the society,
              and our Manthan newsletters.
            </p>
          </div>

          <div className="doors">
            <TiltWrap strength={4} className="door d1 rv">
              <Link
                to="/events"
                data-cur="view"
                data-cur-text="OPEN"
                style={{ display: "contents" }}
              >
                <div className="bgi">
                  <img src="/media/events/parichay-auditorium.jpg" alt="" />
                  <img src="/media/events/aarambh-bridge.jpg" alt="" />
                  <img src="/media/events/envirosity6-01.jpg" alt="" />
                </div>
                <div className="top">
                  <span className="num">0{EVENTS.length}</span>
                  <span className="go">→</span>
                </div>
                <div>
                  <span className="mono" style={{ color: "var(--acc)" }}>
                    Chronicle · 2025–26
                  </span>
                  <h3>Events</h3>
                  <p>
                    From Parichay ’25 to Aarambh ’26, SCEE Summit, Envirosity 6.0, and the
                    digital launch.
                  </p>
                </div>
              </Link>
            </TiltWrap>

            <TiltWrap strength={4} className="door d2 rv d1">
              <Link
                to="/achievements"
                data-cur="view"
                data-cur-text="OPEN"
                style={{ display: "contents" }}
              >
                <div className="bgi">
                  <img src="/media/achievements/harit-manthan.jpg" alt="" />
                  <img src="/media/achievements/cemhack.jpg" alt="" />
                  <img src="/media/achievements/ritvik-sinha.jpg" alt="" />
                </div>
                <div className="top">
                  <span className="num">{ACHIEVEMENTS.length}</span>
                  <span className="go">→</span>
                </div>
                <div>
                  <span className="mono gold">Recognitions</span>
                  <h3>Honours</h3>
                  <p>
                    National hackathon podiums, Harvard HPAIR, Envirochamp Fellowship, and
                    PSU internships.
                  </p>
                </div>
              </Link>
            </TiltWrap>

            <TiltWrap strength={4} className="door d3 rv d2">
              <Link
                to="/newsletters"
                data-cur="view"
                data-cur-text="OPEN"
                style={{ display: "contents" }}
              >
                <div className="bgi">
                  <img src="/media/newsletters/manthan-dec-2026-roads.jpg" alt="" />
                  <img src="/media/newsletters/manthan-oct-2026-economics.jpg" alt="" />
                  <img src="/media/newsletters/manthan-jun-2026-resilient.jpg" alt="" />
                </div>
                <div className="top">
                  <span className="num">{NEWSLETTERS.length}</span>
                  <span className="go">→</span>
                </div>
                <div>
                  <span className="mono gold">Publications</span>
                  <h3>Newsletters</h3>
                  <p>
                    Manthan Vol. 1 to Vol. 10 — read online or download every edition from
                    July 2025 to December 2026.
                  </p>
                </div>
              </Link>
            </TiltWrap>

            <TiltWrap strength={4} className="door d4 rv d3">
              <Link
                to="/team"
                data-cur="view"
                data-cur-text="OPEN"
                style={{ display: "contents" }}
              >
                <div className="bgi">
                  <img src="/media/council/chitra-garg.jpg" alt="" />
                  <img src="/media/council/praveen-kumar.jpg" alt="" />
                  <img src="/media/council/zainab-khan.jpg" alt="" />
                </div>
                <div className="top">
                  <span className="num">{SENIOR_COUNCIL.length + 2}</span>
                  <span className="go">→</span>
                </div>
                <div>
                  <span className="mono" style={{ color: "var(--sage)" }}>
                    Governance
                  </span>
                  <h3>Council</h3>
                  <p>
                    Faculty advisors and the fifteen senior council office-bearers for
                    2026–27.
                  </p>
                </div>
              </Link>
            </TiltWrap>
          </div>
        </div>
      </section>

      {/* ==================== 03 / FLAGSHIP BENTO ==================== */}
      <section className="band band-alt" id="flagships">
        <div className="wrap">
          <div className="sh">
            <div>
              <div className="lab mono">
                03 <b>/</b> Flagships
              </div>
              <h2>
                <SplitText text="Defining" accent="initiatives." />
              </h2>
            </div>
            <p className="rv">
              Select any initiative to open the detailed brief, sub-event programme, and
              event photography.
            </p>
          </div>

          <div className="vg">
            <TiltWrap
              as="button"
              type="button"
              strength={3}
              className="card hx rv"
              style={{ "--k": "#c9a96e" }}
              data-cur="view"
              data-cur-text="READ"
              onClick={(e) => {
                const thumb = e.currentTarget.querySelector(".org-photo");
                const rect = thumb ? thumb.getBoundingClientRect() : null;
                openEvent(aarambh.id, eventList, rect ? { rect, src: aarambh.cover } : null);
              }}
            >
              <div className="top">
                <div className="org-mark org-photo lg">
                  <img src={aarambh.cover} alt={aarambh.title} loading="lazy" />
                </div>
                <div className="meta">
                  <em>{aarambh.badge} · Invictus ’26</em>
                  {aarambh.date}
                </div>
              </div>
              <h3>{aarambh.title}</h3>
              <p>{aarambh.summary}</p>
              <div className="card-cover">
                <img src={aarambh.cover} alt={aarambh.title} loading="lazy" />
              </div>
              <div className="kp">
                <div>
                  <b>300+</b>
                  <span>participants nationwide</span>
                </div>
                <div>
                  <b>40+</b>
                  <span>participating colleges</span>
                </div>
                <div>
                  <b>5</b>
                  <span>engineering &amp; policy contests</span>
                </div>
              </div>
              <span className="more">Open full dossier</span>
            </TiltWrap>

            <div className="vside">
              {sideFlagships.map((ev, i) => (
                <TiltWrap
                  key={ev.id}
                  as="button"
                  type="button"
                  strength={4}
                  className={`card rv d${i + 1}`}
                  style={{ "--k": ev.accent }}
                  data-cur="view"
                  data-cur-text="READ"
                  onClick={(e) => {
                    const thumb = e.currentTarget.querySelector(".org-photo");
                    const rect = thumb ? thumb.getBoundingClientRect() : null;
                    openEvent(ev.id, eventList, rect ? { rect, src: ev.cover } : null);
                  }}
                >
                  <div className="top">
                    <div className="org-mark org-photo">
                      <img src={ev.cover} alt={ev.title} loading="lazy" />
                    </div>
                    <div className="meta">
                      <em>{ev.badge}</em>
                      {ev.date}
                    </div>
                  </div>
                  <h3>{ev.title}</h3>
                  <p>{ev.summary}</p>
                  <span className="more">Open dossier &amp; media</span>
                </TiltWrap>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 04 / PINNED HORIZONTAL RAIL ==================== */}
      <section className="hs" id="highlights" ref={hsRef}>
        <div className="stick">
          <div className="head">
            <div>
              <div className="lab mono">
                04 <b>/</b> Highlights
              </div>
              <h2>
                <SplitText text="The year in" accent="frames." />
              </h2>
            </div>
            <Magnetic className="hide-m">
              <Link className="btn g" to="/events">
                All {EVENTS.length} initiatives <span className="ar">→</span>
              </Link>
            </Magnetic>
          </div>

          <div className="rail" ref={railRef}>
            {EVENTS.map((ev) => (
              <button
                key={ev.id}
                type="button"
                className="wcard"
                data-cur="view"
                data-cur-text="OPEN"
                onClick={() => openEvent(ev.id, eventList)}
              >
                <div className="im">
                  <img src={ev.cover} alt={ev.title} loading="lazy" />
                  <span className="tb">{ev.month} {ev.year}</span>
                  <div className="cap">
                    <h3>{ev.shortTitle}</h3>
                    <span>
                      {ev.badge} · {ev.date}
                    </span>
                  </div>
                </div>
              </button>
            ))}
            <div className="wcard end">
              <Link to="/events">
                View full
                <br />
                2025–26 archive →
              </Link>
            </div>
          </div>

          <div className="bar">
            <i ref={hbarRef} />
          </div>
        </div>
      </section>

      {/* ==================== 05 / COLLABORATIONS LIST ==================== */}
      <section className="band band-alt" id="collaborations">
        <div className="wrap">
          <div className="sh">
            <div>
              <div className="lab mono">
                05 <b>/</b> Partnerships
              </div>
              <h2>
                <SplitText text="Collaborative" accent="efforts." />
              </h2>
            </div>
            <p className="rv">
              Institutional societies, national chapters, and alumni networks partnering
              with SCEE-DTU throughout the 2025–26 session.
            </p>
          </div>

          <div className="filt" role="group" aria-label="Filter collaborations">
            {collabCats.map((cat) => {
              const count =
                cat === "All"
                  ? COLLABORATIONS.length
                  : COLLABORATIONS.filter((c) => c.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={collabFilter === cat}
                  onClick={() => setCollabFilter(cat)}
                >
                  {cat}
                  <sup>{count}</sup>
                </button>
              );
            })}
          </div>

          <ul className="xl">
            {filteredCollabs.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  style={{ "--k": c.accent }}
                  onClick={() => openEvent(c.eventId, eventList)}
                >
                  <div className={`org-mark${c.logo ? " org-logo" : ""}`}>
                    {c.logo ? <img src={c.logo} alt={c.partner} loading="lazy" /> : c.code}
                  </div>
                  <div>
                    <span className="chip mono">{c.category}</span>
                    <h3>{c.partner}</h3>
                  </div>
                  <div className="r">{c.initiative}</div>
                  <div className="d mono">{c.date}</div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ==================== 06 / ACHIEVEMENTS BENTO ==================== */}
      <section className="band" id="achievements">
        <div className="wrap">
          <div className="sh">
            <div>
              <div className="lab mono">
                06 <b>/</b> Distinction
              </div>
              <h2>
                <SplitText text="Students’" accent="achievements." />
              </h2>
            </div>
            <p className="rv">
              National hackathon podiums, global conferences, prestigious fellowships, and
              internships across premier PSUs and research bodies.
            </p>
          </div>

          <div className="pg">
            <button
              type="button"
              className="card big rv"
              style={{ "--k": "#c9a96e" }}
              data-cur="view"
              data-cur-text="OPEN"
              onClick={() => openAchievement(harit.id, achList)}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <span className="badge">National Policy Hackathon · Top 3</span>
                <h3>Harit-Manthan 2026</h3>
                <p style={{ fontSize: 16, color: "var(--ink-soft)" }}>
                  {harit.summary}
                </p>
                <div className="tg">
                  <span>Delhi Development Authority</span>
                  <span>Amit Kumar</span>
                  <span>Praveen Kumar</span>
                  <span>Harshit Kumar</span>
                  <span>Sameer Madan</span>
                </div>
                <span className="more">Read citation</span>
              </div>
              <div className="shot clip">
                <img src={harit.photo} alt={harit.title} loading="lazy" />
              </div>
            </button>

            {spotlightAch.map(({ item, cls }, idx) => (
              <button
                key={item.id}
                type="button"
                className={`card rv d${idx % 3} ${cls}`}
                style={{ "--k": item.accent }}
                data-cur="view"
                data-cur-text="OPEN"
                onClick={() => openAchievement(item.id, achList)}
              >
                <div className="shot">
                  <img
                    src={item.photo}
                    alt={item.title}
                    loading="lazy"
                    style={item.portrait ? { objectPosition: "50% 20%" } : undefined}
                  />
                </div>
                <div className="top">
                  <div className="meta">
                    <em>{item.badge}</em>
                    {item.org}
                  </div>
                </div>
                <h3>{item.title}</h3>
                <p>{item.role}</p>
                <span className="more">View record</span>
              </button>
            ))}
          </div>

          <div style={{ marginTop: 34, display: "flex", justifyContent: "flex-end" }}>
            <Magnetic>
              <Link className="btn g" to="/achievements">
                View all {ACHIEVEMENTS.length} documented honours{" "}
                <span className="ar">→</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* ==================== 07 / ANNUAL REPORT BANNER ==================== */}
      <section className="band band-alt" style={{ paddingTop: "clamp(48px, 6vw, 90px)" }}>
        <div className="wrap">
          <div className="report-band rv">
            <div>
              <div className="lab mono">
                07 <b>/</b> Official Publication
              </div>
              <h2>
                Annual Report <i className="s grad">2025–26.</i>
              </h2>
              <p>
                Access the complete 19-page official publication documenting the year in
                retrospect, faculty addresses, senior council, Parichay ’25, Open House,
                Plantation Drive, Aarambh ’26, SCEE Summit, Envirosity 6.0, Career
                Guidance Workshop, collaborations, and student achievements.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Magnetic>
                  <a
                    className="btn l"
                    href={SOCIETY_INFO.reportPdf}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read Full PDF (19 pages) <span className="ar">↗</span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    className="btn g"
                    href={SOCIETY_INFO.reportPdf}
                    download="SCEE-ANNUAL-REPORT-2025-26.pdf"
                  >
                    Download Report
                  </a>
                </Magnetic>
              </div>
            </div>
            <div className="report-visual">
              <img
                className="report-cover"
                src={SOCIETY_INFO.reportCover}
                alt="SCEE-DTU Annual Report 2025–26 Cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
