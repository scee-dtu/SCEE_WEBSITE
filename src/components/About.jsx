import { Link } from "react-router-dom";
import {
  COLLABORATIONS,
  FACULTY_ADVISORS,
  RETROSPECT_LETTER,
  SOCIETY_INFO,
} from "../data/sceeData";
import { ConstellationCanvas, Magnetic, SplitText } from "./ui/MotionPrimitives";

const PILLARS = [
  {
    idx: "01",
    title: "Technical Rigour",
    body: "Bridging classroom civil and environmental theory with applied competitions—structural load testing in Bridge-O-Mania, seismic shake-table design, and real-world case analysis at SCEE Summit.",
  },
  {
    idx: "02",
    title: "Environmental Stewardship",
    body: "Championing sustainability across campus and nationwide through Envirosity 6.0 (World Environment Day), Life Cycle Assessment discourse, and collaborative plantation drives.",
  },
  {
    idx: "03",
    title: "Mentorship & Outreach",
    body: "Opening DTU's laboratories to school students via Open House, welcoming new batches through Parichay, and connecting undergraduates with distinguished DTU alumni in industry and civil services.",
  },
];

const About = () => (
  <>
    <header className="ph" style={{ "--g1": "rgba(142, 165, 209, 0.28)" }}>
      <ConstellationCanvas count={110} color="201,169,110" />
      <div className="glow" aria-hidden="true" />
      <div className="wrap ph-grid">
        <div>
          <div className="crumb mono rv">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About</span>
          </div>
          <h1>
            <SplitText text="Built on" accent="heritage." />
          </h1>
          <div className="meta">
            <p className="rv d2">
              Established on {SOCIETY_INFO.established}, SCEE-DTU is the oldest technical
              society of Delhi Technological University’s Department of Civil Engineering.
            </p>
            <div className="cnt rv d3">
              <div>
                <b>2009</b>
                <span className="mono">Founded</span>
              </div>
              <div>
                <b className="gold">17+</b>
                <span className="mono">Years of legacy</span>
              </div>
            </div>
          </div>
        </div>
        <div className="pv rv d2" aria-hidden="true">
          <img src="/media/campus/dtu-lawn-sky.jpg" alt="" />
        </div>
      </div>
    </header>

    {/* Official Mission (Annual Report p. 3) */}
    <section className="band">
      <div className="wrap">
        <div className="about">
          <figure className="ph2" style={{ margin: 0 }}>
            <div className="clip">
              <img
                src="/media/campus/mission-collab.jpg"
                alt="Students collaborating on engineering projects"
                loading="lazy"
              />
            </div>
            <figcaption className="mono">Our Mission · Annual Report Page 03</figcaption>
          </figure>

          <div>
            <div className="lab mono">
              01 <b>/</b> Official Mission
            </div>
            <h2 style={{ fontSize: "clamp(34px, 4.6vw, 62px)", marginBottom: 24 }}>
              <SplitText text="From theory to" accent="real-world practice." />
            </h2>
            <p className="body rv" style={{ fontSize: 18, color: "var(--ink-soft)" }}>
              Since its inception on 3rd February 2009, SCEE-DTU, the oldest technical
              society of Delhi Technological University, has been committed to fostering
              innovation and practical learning in the fields of civil and environmental
              engineering.
            </p>
            <p className="body rv">
              The society strives to provide its members with diverse hands-on learning
              opportunities through technical events, workshops, competitions, and
              industry interactions—bridging the gap between academic knowledge and
              real-world applications.
            </p>

            <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Magnetic>
                <a
                  className="btn l"
                  href={SOCIETY_INFO.reportPdf}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Annual Report 2025–26 <span className="ar">↗</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  className="btn g"
                  href="https://dtu.ac.in"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit DTU Portal <span className="ar">↗</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Year in Retrospect Letter (Annual Report p. 2) */}
    <section className="band band-alt">
      <div className="wrap">
        <div className="lab mono">
          02 <b>/</b> Year in Retrospect
        </div>
        <div className="retrospect-card rv">
          <blockquote>“{RETROSPECT_LETTER.quote}”</blockquote>
          <div className="retrospect-body">
            {RETROSPECT_LETTER.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="signatories">
            {RETROSPECT_LETTER.signatories.map((s) => (
              <div className="sig" key={s.name}>
                <img src={s.photo} alt={s.name} />
                <div>
                  <b>{s.name}</b>
                  <span>{s.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Core Pillars */}
    <section className="band">
      <div className="wrap">
        <div className="sh">
          <div>
            <div className="lab mono">
              03 <b>/</b> Guiding Principles
            </div>
            <h2>
              <SplitText text="How we" accent="serve." />
            </h2>
          </div>
          <p className="rv">
            Three enduring commitments that shape every initiative across our academic
            calendar.
          </p>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((p, idx) => (
            <article className={`pillar-card rv d${idx}`} key={p.idx}>
              <span className="idx">{p.idx}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* Faculty & Institutional Home */}
    <section className="band band-alt">
      <div className="wrap">
        <div className="sh">
          <div>
            <div className="lab mono">
              04 <b>/</b> Guidance &amp; Campus
            </div>
            <h2>
              <SplitText text="Rooted at" accent="DTU." />
            </h2>
          </div>
          <p className="rv">
            Mentored by faculty across Civil Engineering and Environmental Science &amp;
            Engineering, alongside {COLLABORATIONS.length} partner bodies during 2025–26.
          </p>
        </div>

        <div className="faculty-grid">
          {FACULTY_ADVISORS.map((f) => (
            <article className="faculty-card rv" key={f.name}>
              <img src={f.photo} alt={f.name} />
              <div>
                <div className="pos">{f.role}</div>
                <h3>{f.name}</h3>
                <p>{f.department}</p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="clip"
          style={{
            borderRadius: 24,
            overflow: "hidden",
            border: "1px solid var(--line2)",
            aspectRatio: "16/8",
          }}
        >
          <img
            src="/media/campus/dtu-campus.jpg"
            alt="Delhi Technological University Campus"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  </>
);

export default About;
