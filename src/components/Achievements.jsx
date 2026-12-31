import { useState } from "react";
import { Link } from "react-router-dom";
import { ACHIEVEMENTS } from "../data/sceeData";
import { useDrawer } from "../context/DrawerContext";
import { ConstellationCanvas, Counter, Magnetic, SplitText } from "./ui/MotionPrimitives";

const CATEGORIES = [
  "All",
  "National Podiums",
  "Fellowships & Research",
  "PSUs & Government",
  "Corporate & Finance",
];

const Achievements = () => {
  const { openAchievement } = useDrawer();
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);

  const drawerList = visible.map((a) => ({ type: "achievement", id: a.id }));

  const harit = ACHIEVEMENTS.find((a) => a.id === "harit-manthan");
  const cemhack = ACHIEVEMENTS.find((a) => a.id === "cemhack-26");
  const ritvik = ACHIEVEMENTS.find((a) => a.id === "ritvik-honours");

  return (
    <>
      <header className="ph" style={{ "--g1": "rgba(201, 169, 110, 0.3)" }}>
        <ConstellationCanvas count={120} color="201,169,110" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap ph-grid">
          <div>
            <div className="crumb mono rv">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Student Honours</span>
            </div>
            <h1>
              <SplitText text="Hall of" accent="honours." />
            </h1>
            <div className="meta">
              <p className="rv d2">
                Documented achievements from Pages 15–18 of the 2025–26 Annual Report:
                national hackathon podiums, global conferences, research publications,
                national fellowships, and PSU internships.
              </p>
              <div className="cnt rv d3">
                <div>
                  <Counter value={2} />
                  <span className="mono">National podiums</span>
                </div>
                <div>
                  <Counter value={ACHIEVEMENTS.length} />
                  <span className="mono">Documented records</span>
                </div>
                <div>
                  <b className="gold">12+</b>
                  <span className="mono">Premier orgs</span>
                </div>
              </div>
            </div>
          </div>
          <div className="pv rv d2" aria-hidden="true">
            <img src="/media/achievements/ritvik-sinha.jpg" alt="" />
          </div>
        </div>
      </header>

      {/* Featured National Podiums Collage */}
      <section className="band">
        <div className="wrap">
          <div className="lab mono">
            Featured <b>/</b> National Podiums
          </div>
          <div className="feat">
            <button
              type="button"
              className="collage"
              data-cur="view"
              data-cur-text="OPEN"
              onClick={() => openAchievement(harit.id, drawerList)}
              aria-label="Open Harit-Manthan national podium record"
            >
              <div className="p a">
                <img src={harit.photo} alt={harit.title} style={{ objectPosition: "50% 42%" }} />
              </div>
              <div className="p b">
                <img src={cemhack.photo} alt={cemhack.title} style={{ objectPosition: "50% 25%" }} />
              </div>
              <div className="p c">
                <img
                  src={ritvik.photo}
                  alt={ritvik.title}
                  style={{ objectPosition: "50% 20%" }}
                />
              </div>
              <div className="podium-seal">
                <small>National Podiums</small>
                Top 3
              </div>
            </button>

            <div>
              <span className="mono gold rv">
                Annual Report 2025–26 · Pages 15 &amp; 18
              </span>
              <h2>
                <SplitText text="Excellence on" accent="national stages." />
              </h2>
              <p
                className="rv"
                style={{ color: "var(--ink-soft)", fontSize: 16.5, marginTop: 18 }}
              >
                SCEE-DTU teams secured Top 3 at the Delhi Development Authority’s
                Harit-Manthan National Policy Hackathon and 3rd position nationwide at
                NCCBM’s CemHack for Green Infrastructure under the Ministry of Commerce
                &amp; Industry.
              </p>
              <div className="facts rv">
                <div>
                  <b>Top 3</b>
                  <span>Harit-Manthan · DDA</span>
                </div>
                <div>
                  <b>3rd</b>
                  <span>CemHack · NCCBM</span>
                </div>
                <div>
                  <b>1 of 9</b>
                  <span>Envirochamp India</span>
                </div>
              </div>
              <Magnetic>
                <button
                  type="button"
                  className="btn l"
                  onClick={() => openAchievement(harit.id, drawerList)}
                >
                  Open podium citation <span className="ar">→</span>
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Filterable Gallery */}
      <section className="band band-alt" style={{ paddingTop: 64 }}>
        <div className="wrap">
          <div className="sh" style={{ marginBottom: 24 }}>
            <div>
              <div className="lab mono">
                Complete Record <b>/</b> 2025–26
              </div>
              <h2>
                <SplitText text="Every" accent="recognition." />
              </h2>
            </div>
            <p className="rv">
              Filter by category and select any card for full institutional details from
              the Annual Report.
            </p>
          </div>

          <div className="filt stk" role="group" aria-label="Filter achievements">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? ACHIEVEMENTS.length
                  : ACHIEVEMENTS.filter((a) => a.category === cat).length;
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

          <div className="gal">
            {visible.map((a) => (
              <button
                key={a.id}
                type="button"
                className="ach-card"
                data-cur="view"
                data-cur-text="OPEN"
                onClick={() => openAchievement(a.id, drawerList)}
              >
                <div className={`im${a.portrait ? " portrait-crop" : ""}`}>
                  <img src={a.photo} alt={a.title} loading="lazy" />
                  <span className="rk">{a.badge}</span>
                </div>
                <div className="body">
                  <h3>{a.title}</h3>
                  <div className="role">{a.role}</div>
                  <div className="org">{a.org}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Achievements;
