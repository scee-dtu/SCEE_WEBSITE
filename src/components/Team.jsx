import { useState } from "react";
import { Link } from "react-router-dom";
import { FACULTY_ADVISORS, SENIOR_COUNCIL } from "../data/sceeData";
import { ConstellationCanvas, Counter, SplitText } from "./ui/MotionPrimitives";

const WINGS = ["All", "Executive", "Operations", "Content & PR", "Research"];

const Team = () => {
  const [wing, setWing] = useState("All");

  const visible =
    wing === "All"
      ? SENIOR_COUNCIL
      : SENIOR_COUNCIL.filter((m) => m.wing === wing);

  return (
    <>
      <header className="ph" style={{ "--g1": "rgba(126, 168, 146, 0.28)" }}>
        <ConstellationCanvas count={110} color="201,169,110" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap ph-grid">
          <div>
            <div className="crumb mono rv">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Council</span>
            </div>
            <h1>
              <SplitText text="Faculty &" accent="council." />
            </h1>
            <div className="meta">
              <p className="rv d2">
                The faculty advisors and senior council office-bearers guiding SCEE-DTU
                through the 2026–27 academic session.
              </p>
              <div className="cnt rv d3">
                <div>
                  <Counter value={FACULTY_ADVISORS.length} />
                  <span className="mono">Faculty advisors</span>
                </div>
                <div>
                  <Counter value={SENIOR_COUNCIL.length} />
                  <span className="mono">Senior council</span>
                </div>
              </div>
            </div>
          </div>
          <div className="pv pv-wide rv d2" aria-hidden="true">
            <img src="/media/campus/scee-group.jpg" alt="" />
          </div>
        </div>
      </header>

      <section className="band">
        <div className="wrap">
          <div className="lab mono">
            01 <b>/</b> Faculty Advisory
          </div>
          <div className="faculty-grid">
            {FACULTY_ADVISORS.map((f) => (
              <article className="faculty-card rv" key={f.name}>
                <img src={f.photo} alt={f.name} />
                <div>
                  <div className="pos">{f.role}</div>
                  <h3>{f.name}</h3>
                  <p style={{ color: "var(--ink-soft)", marginBottom: 8 }}>
                    {f.department}
                  </p>
                  <p>{f.note}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="sh" style={{ marginBottom: 24 }}>
            <div>
              <div className="lab mono">
                02 <b>/</b> Senior Council · 2026–27
              </div>
              <h2>
                <SplitText text="Stewards of the" accent="society." />
              </h2>
            </div>
            <p className="rv">
              Office-bearers across executive leadership, finance, corporate affairs,
              logistics, content, design, and research activities.
            </p>
          </div>

          <div className="filt stk" role="group" aria-label="Filter senior council by wing">
            {WINGS.map((w) => {
              const count =
                w === "All"
                  ? SENIOR_COUNCIL.length
                  : SENIOR_COUNCIL.filter((m) => m.wing === w).length;
              return (
                <button
                  key={w}
                  type="button"
                  aria-pressed={wing === w}
                  onClick={() => setWing(w)}
                >
                  {w}
                  <sup>{count}</sup>
                </button>
              );
            })}
          </div>

          <div className="council-grid">
            {visible.map((member) => (
              <article className="member-card" key={`${member.name}-${member.position}`}>
                <div className="im">
                  <img src={member.photo} alt={member.name} loading="lazy" />
                </div>
                <div className="info">
                  <h3>{member.name}</h3>
                  <div className="pos">{member.position}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;
