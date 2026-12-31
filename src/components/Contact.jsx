import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "emailjs-com";
import { SOCIETY_INFO } from "../data/sceeData";
import { ConstellationCanvas, Magnetic, SplitText } from "./ui/MotionPrimitives";

const Contact = () => {
  const formRef = useRef(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const sendEmail = (event) => {
    event.preventDefault();
    setError("");
    setSent(false);
    setSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE,
        "template_641s0u9",
        formRef.current,
        "z0I1zK3rc4GhZlhdc"
      )
      .then(
        () => {
          setSent(true);
          setSending(false);
          formRef.current?.reset();
        },
        (sendError) => {
          setSending(false);
          setError(
            sendError?.text ||
              "Unable to submit via the form at the moment. Please email scee@dtu.ac.in directly."
          );
        }
      );
  };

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
    <>
      <header className="ph" style={{ "--g1": "rgba(142, 165, 209, 0.25)", minHeight: "56vh" }}>
        <ConstellationCanvas count={110} color="201,169,110" />
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <div className="crumb mono rv">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </div>
          <h1>
            <SplitText text="Official" accent="correspondence." />
          </h1>
          <div className="meta">
            <p className="rv d2">
              For institutional collaborations, sponsorships, guest lectures, press
              enquiries, or student membership queries, please reach out below.
            </p>
          </div>
        </div>
      </header>

      <section className="band">
        <div className="wrap">
          <div className="contact-layout">
            <div className="rv">
              <div className="lab mono">Office Details</div>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 52px)", marginBottom: 12 }}>
                Delhi Technological <i className="s grad">University.</i>
              </h2>

              <div className="contact-meta">
                <div className="contact-meta-item">
                  <strong>Mailing Address</strong>
                  <p>{SOCIETY_INFO.address}</p>
                </div>

                <div className="contact-meta-item">
                  <strong>Official Email</strong>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      flexWrap: "wrap",
                      marginTop: 6,
                    }}
                  >
                    <a
                      href={`mailto:${SOCIETY_INFO.email}`}
                      style={{ color: "var(--gold-soft)", fontWeight: 600 }}
                    >
                      {SOCIETY_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="mono"
                      style={{
                        border: "1px solid var(--line2)",
                        background: "none",
                        borderRadius: 999,
                        padding: "5px 12px",
                        fontSize: 10.5,
                        color: "var(--mute)",
                      }}
                    >
                      {copied ? "Copied ✓" : "Copy"}
                    </button>
                  </div>
                </div>

                <div className="contact-meta-item">
                  <strong>Annual Publication</strong>
                  <p style={{ marginBottom: 12 }}>
                    SCEE-DTU Annual Report 2025–26 (19 pages, PDF)
                  </p>
                  <Magnetic>
                    <a
                      className="btn g"
                      href={SOCIETY_INFO.reportPdf}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open Report PDF <span className="ar">↗</span>
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>

            <form ref={formRef} onSubmit={sendEmail} className="contact-form rv d1">
              <div className="lab mono" style={{ marginBottom: 6 }}>
                Send a Message
              </div>
              <label>
                Full Name
                <input name="user_name" placeholder="Your name" required />
              </label>
              <label>
                Email Address
                <input
                  type="email"
                  name="user_email"
                  placeholder="name@institution.edu"
                  required
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your enquiry, collaboration proposal, or message..."
                  required
                />
              </label>
              <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
                <button type="submit" className="btn l" disabled={sending}>
                  {sending ? "Sending..." : "Submit correspondence"}{" "}
                  <span className="ar">→</span>
                </button>
              </div>
              {sent && (
                <p style={{ color: "var(--sage)", margin: 0, fontSize: 14 }}>
                  Thank you. Your message has been dispatched to SCEE-DTU.
                </p>
              )}
              {error && (
                <p style={{ color: "#e6a08b", margin: 0, fontSize: 14 }}>{error}</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
