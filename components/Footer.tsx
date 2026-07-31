import BookButton from "./BookButton";
import { Arrow } from "./Icons";
import { site } from "@/lib/site";

const links = [
  { href: "#treatments", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

const notes = [
  "Appointments recommended",
  "Walk-ins welcome",
  "Children welcome",
  "Free Wi-Fi",
  "Paid street parking nearby",
] as const;

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <span className="mark mark-light" />
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.phone.display}
            </p>
            <BookButton variant="white" className="foot-cta">
              Request appointment <Arrow />
            </BookButton>
          </div>

          <div>
            <div className="ft">Explore</div>
            <div className="flinks">
              {links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="ft">Good to know</div>
            <div className="flinks" aria-label="Salon notes">
              {notes.map((note) => (
                <span key={note}>{note}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="fbot">
          <span>
            © {new Date().getFullYear()} {site.name} · Hackney, London
          </span>
          <span>Appointments with Liz</span>
        </div>
      </div>
    </footer>
  );
}
