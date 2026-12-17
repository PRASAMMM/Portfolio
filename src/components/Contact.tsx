import { Copy, Linkedin, Github, Phone, Download } from "lucide-react";
import { person } from "@/content/profile";

type Props = { copied: boolean; onCopy: () => void };

export function Contact({ copied, onCopy }: Props) {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">Got a product that needs shipping?</h2>
          <p className="sub">I'm open to product, BI and analytics roles in London and remote. Email is the fastest way to reach me.</p>
        </div>
        <button className="email-btn" onClick={onCopy} aria-describedby="copy-status">
          {person.email}
          <Copy aria-hidden="true" />
        </button>
        <p id="copy-status" className="copied" role="status">
          {copied ? "Email copied to your clipboard." : "Select the address to copy it."}
        </p>
        <div className="contact-links">
          <a className="btn btn-primary" href={`mailto:${person.email}`}>
            Write an email
          </a>
          <a className="btn" href={person.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin size={17} aria-hidden="true" /> LinkedIn
          </a>
          <a className="btn" href={person.github} target="_blank" rel="noopener noreferrer">
            <Github size={17} aria-hidden="true" /> GitHub
          </a>
          <a className="btn" href={`tel:${person.phoneHref}`}>
            <Phone size={17} aria-hidden="true" /> {person.phone}
          </a>
          <a className="btn" href={person.cv} download={person.cvFileName}>
            <Download size={17} aria-hidden="true" /> CV
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <span>{person.location}</span>
      </div>
    </footer>
  );
}
