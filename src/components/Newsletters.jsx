import { Link } from "react-router-dom";
import { NEWSLETTER_DRIVE_URL, NEWSLETTERS } from "../data/sceeData";
import {
  ConstellationCanvas,
  Counter,
  Magnetic,
  SplitText,
} from "./ui/MotionPrimitives";

const Newsletters = () => {
  const totalPages = NEWSLETTERS.reduce((acc, n) => acc + n.pages, 0);
  const latest = NEWSLETTERS[NEWSLETTERS.length - 1];

  return (
    <>
      <header className="ph" style={{ "--g1": "rgba(201, 169, 110, 0.24)" }}>
        <ConstellationCanvas count={110} color="201,169,110" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap ph-grid">
          <div>
            <div className="crumb mono rv">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Newsletters</span>
            </div>
            <h1>
              <SplitText text="Manthan" accent="archive." />
            </h1>
            <div className="meta">
              <p className="rv d2">
                SCEE-DTU&apos;s flagship engineering &amp; sustainability newsletter —
                curated from past editions to the latest release, exploring infrastructure,
                climate resilience, policy, and student milestones.
              </p>
              <div className="cnt rv d3">
                <div>
                  <Counter value={NEWSLETTERS.length} />
                  <span className="mono">Published issues</span>
                </div>
                <div>
                  <Counter value={totalPages} />
                  <span className="mono">Total pages</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pv rv d2" aria-hidden="true">
            <img src={latest.cover} alt="" style={{ objectPosition: "top center" }} />
          </div>
        </div>
      </header>

      {/* ==================== LATEST FEATURED ==================== */}
      <section className="band">
        <div className="wrap">
          <div className="lab mono">
            01 <b>/</b> Latest Edition · {latest.month} {latest.year}
          </div>

          <article className="nl-featured rv" style={{ "--a": latest.accent }}>
            <a
              className="nl-feat-cover"
              href={latest.pdf}
              target="_blank"
              rel="noreferrer"
              aria-label={`Read ${latest.title}`}
            >
              <img src={latest.cover} alt={latest.title} />
            </a>
            <div className="nl-feat-body">
              <div className="nl-kicker mono">
                <i />
                <span>{latest.edition}</span>
                <span>·</span>
                <span>{latest.pages} pages</span>
              </div>
              <h2>{latest.title}</h2>
              <p>{latest.summary}</p>
              <div className="nl-tags mono">
                {latest.highlights.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="nl-actions">
                <Magnetic>
                  <a className="btn p" href={latest.pdf} target="_blank" rel="noreferrer">
                    Read PDF <span className="ar">↗</span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a className="btn g" href={latest.pdf} download>
                    Download PDF <span className="ar">↓</span>
                  </a>
                </Magnetic>
                <a
                  className="btn g"
                  href={latest.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn Post <span className="ar">↗</span>
                </a>
              </div>
            </div>
          </article>

          {/* ==================== CHRONOLOGICAL ARCHIVE (PAST -> NOW) ==================== */}
          <div className="sh" style={{ marginTop: 88, marginBottom: 32 }}>
            <div>
              <div className="lab mono">
                02 <b>/</b> Past to Present · 2026 Editions
              </div>
              <h2>
                <SplitText text="Every edition," accent="in order." />
              </h2>
            </div>
            <p className="rv">
              Browse the full progression from February 2026 through December 2026. Open
              any edition to read in-browser or save the PDF offline.
            </p>
          </div>

          <div className="nl-grid">
            {NEWSLETTERS.map((nl) => (
              <article
                className="nl-card rv"
                key={nl.id}
                style={{ "--a": nl.accent }}
              >
                <a
                  className="nl-cover"
                  href={nl.pdf}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${nl.title}`}
                >
                  <img src={nl.cover} alt={nl.title} loading="lazy" />
                  <span className="nl-badge mono">
                    Issue {nl.issue} · {nl.month} {nl.year}
                  </span>
                </a>
                <div className="nl-body">
                  <div className="nl-meta mono">
                    <span>{nl.date}</span>
                    <span>{nl.pages} pages</span>
                  </div>
                  <h3>{nl.title}</h3>
                  <p>{nl.summary}</p>
                  <div className="nl-tags mono">
                    {nl.highlights.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="nl-card-actions">
                    <a className="btn p" href={nl.pdf} target="_blank" rel="noreferrer">
                      Read <span className="ar">↗</span>
                    </a>
                    <a className="btn g" href={nl.pdf} download>
                      Download <span className="ar">↓</span>
                    </a>
                    <a
                      className="nl-ext mono"
                      href={nl.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      LinkedIn ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* ==================== EARLIER ARCHIVE (DRIVE) ==================== */}
          <div className="nl-drive rv">
            <div>
              <div className="lab mono" style={{ marginBottom: 10 }}>
                03 <b>/</b> Legacy Vault
              </div>
              <h3>Earlier Manthan editions on Google Drive</h3>
              <p>
                Looking for newsletters published before 2026? Access the society&apos;s
                complete historical newsletter folder directly on Google Drive.
              </p>
            </div>
            <Magnetic>
              <a
                className="btn l"
                href={NEWSLETTER_DRIVE_URL}
                target="_blank"
                rel="noreferrer"
              >
                Open Drive Archive <span className="ar">↗</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </>
  );
};

export default Newsletters;
