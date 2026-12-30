import { useState } from "react";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const email = "nachospreafico06@gmail.com";
const linkStyle =
  "inline-flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-slate-700 hover:text-blue-700 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600";

const Contact = () => {
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email address copied.");
    } catch {
      setMessage("Select the email address above to copy it manually.");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 bg-slate-50 py-12 sm:py-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="contact-title"
            className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Get in touch
          </h2>
          <p className="mt-3 max-w-lg leading-relaxed text-slate-700">
            Hiring for a senior data analyst, BI or analytics engineering role?
            I’d love to hear what your team is building and which decisions you
            want better data to support.
          </p>
          <p className="mt-4 text-sm font-medium text-slate-600">
            Barcelona, Spain · EU citizen · Open to hybrid and remote roles
          </p>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
              <span className="min-w-0 select-all [overflow-wrap:anywhere]">
                {email}
              </span>
            </a>
            <button type="button" className={linkStyle} onClick={copyEmail}>
              Copy email
            </button>
          </div>
          <p role="status" className="text-sm text-slate-700">
            {message}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-5">
            <a
              href="https://www.linkedin.com/in/ignacio-spreafico"
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href="https://github.com/nachospreafico"
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
              GitHub
            </a>
            <a href="/Ignacio_Spreafico.pdf" download className={linkStyle}>
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
