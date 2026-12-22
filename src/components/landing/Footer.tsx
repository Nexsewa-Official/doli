import { Link } from "react-router-dom";
import { brand } from "../../config/brand";
import { routes } from "../../config/router";
import BrandMark from "./BrandMark";
import Container from "./Container";

const footerLinks = [
  { to: `${routes.home}#how-it-works`, label: "How it works" },
  { to: `${routes.home}#why-platform`, label: `Why ${brand.name}` },
  { to: `${routes.home}#faqs`, label: "Help & FAQs" },
  { to: `${routes.home}#contact`, label: "Contact" },
  { to: `${routes.home}#downloads`, label: "Download apps" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper-deep pb-7 pt-2">
      <Container className="flex items-center justify-between gap-8 border-b border-line py-7 max-[720px]:items-start max-[720px]:flex-col max-[720px]:gap-6">
        <div className="grid gap-2">
          <BrandMark compact />
          <p className="mb-0 mt-2 text-xs text-muted">
            A better way to get where life is happening.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold text-ink-soft max-[720px]:gap-x-5">
          {footerLinks.map(({ to, label }) => (
            <Link
              className="transition-colors hover:text-brand-primary"
              key={to}
              to={to}
            >
              {label}
            </Link>
          ))}
        </div>
        <span className="not-italic text-sm text-muted max-[1000px]:hidden">
          Made for the way you move.
        </span>
      </Container>
      <Container className="flex flex-wrap items-center justify-between gap-4 pt-4 text-[0.7rem] text-muted">
        <span className="flex items-center">
          © {new Date().getFullYear()} {brand.legalName}
        </span>
        <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            className="hover:text-brand-primary"
            href={`mailto:${brand.contactEmail}`}
          >
            {brand.contactEmail}
          </a>
          <Link className="hover:text-brand-primary" to={routes.privacy}>
            Privacy
          </Link>
          <Link className="hover:text-brand-primary" to={routes.terms}>
            Terms
          </Link>
          <a
            className="hover:text-brand-primary"
            href="/giveaway_privacy_policy.html"
          >
            Giveaway Privacy
          </a>
          <a
            className="hover:text-brand-primary"
            href="/face_dection_privacy_policy.html"
          >
            Face Data Privacy
          </a>
        </span>
      </Container>
    </footer>
  );
}
