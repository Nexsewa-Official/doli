import { brand } from "../../config/brand";
import BrandMark from "./BrandMark";
import Container from "./Container";

const footerLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#why-platform", label: `Why ${brand.name}` },
  { href: "#faqs", label: "Help & FAQs" },
  { href: "#downloads", label: "Download apps" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--paper-deep)] pb-7 pt-2">
      <Container className="flex items-center justify-between gap-8 border-b border-[var(--line)] py-7 max-[720px]:items-start max-[720px]:flex-col max-[720px]:gap-6">
        <div className="grid gap-2">
          <BrandMark compact />
          <p className="mb-0 mt-2 text-xs text-[var(--muted)]">
            A better way to get where life is happening.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold text-[var(--ink-soft)] max-[720px]:gap-x-5">
          {footerLinks.map(({ href, label }) => (
            <a
              className="transition-colors hover:text-[var(--brand-primary)]"
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </div>
        <span className="font-[Poppins] not-italic text-sm text-[var(--muted)] max-[1000px]:hidden">
          Made for the way you move.
        </span>
      </Container>
      <Container className="flex justify-between gap-4 pt-4 text-[0.7rem] text-[var(--muted)]">
        <span className="flex items-center">
          © {new Date().getFullYear()} {brand.legalName}
        </span>
        <span className="flex gap-5">
          <a className="hover:text-[var(--brand-primary)]" href="#home">Privacy</a>
          <a className="hover:text-[var(--brand-primary)]" href="#home">Terms</a>
        </span>
      </Container>
    </footer>
  );
}
