import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SOCIETY_INFO } from "../data/sceeData";
import { ConstellationCanvas, Magnetic, SplitText } from "./ui/MotionPrimitives";

const Footer = () => {
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        setClock(
          `New Delhi · ${new Date().toLocaleTimeString("en-GB", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
          })} IST`
        );
      } catch {
        setClock("New Delhi · IST");
      }
    };
    update();
    const id = setInterval(update, 20000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIETY_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="band ct" id="contact">
      <ConstellationCanvas count={130} color="201,169,110" />
      <div className="wrap">
        <div className="lab mono">Correspondence</div>
        <h2>
          <SplitText text="Let’s build" />
          <br />
          <i className="s grad">lasting impact.</i>
        </h2>
        <p className="ct-sub rv">
          Open to academic collaborations, institutional partnerships, sponsorships,
          alumni mentorship, and technical initiatives at Delhi Technological University.
        </p>

        <div className="row rv d1">
          <Magnetic>
            <a className="btn l" href={`mailto:${SOCIETY_INFO.email}`}>
              {SOCIETY_INFO.email} <span className="ar">→</span>
            </a>
          </Magnetic>
          <Magnetic>
            <button type="button" className="btn g" onClick={copyEmail}>
              {copied ? "Copied to clipboard ✓" : "Copy email"}
            </button>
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

        <div className="social rv d2">
          <Link to="/about">About</Link>
          <Link to="/events">2025–26 Chronicle</Link>
          <Link to="/achievements">Student Honours</Link>
          <Link to="/newsletters">Newsletters</Link>
          <Link to="/team">Faculty &amp; Council</Link>
          <Link to="/contact">Contact Form</Link>
          <a href="https://dtu.ac.in" target="_blank" rel="noreferrer">
            DTU Portal ↗
          </a>
        </div>

        <div className="ft mono">
          <span>
            © {new Date().getFullYear()} SCEE-DTU · Est. {SOCIETY_INFO.established}
          </span>
          <span className="clock">{clock}</span>
          <a href="#top" style={{ textDecoration: "none" }}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
