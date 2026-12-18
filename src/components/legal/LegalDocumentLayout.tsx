import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { brand } from "../../config/brand";
import { routes } from "../../config/router";
import BrandMark from "../landing/BrandMark";
import Container from "../landing/Container";

function renderDocumentText(raw: string): ReactNode[] {
  const blocks = raw.replace(/\r\n/g, "\n").split(/\n{2,}/);
  const listStart = /^\s{2,}[a-z]\.\s+/;

  return blocks.map((block, index) => {
    const lines = block.split("\n").filter((line) => line.trim().length > 0);
    if (lines.length === 0) return null;

    const firstLine = lines[0].trim();

    if (
      /^(Effective date|Last updated):/.test(firstLine) &&
      lines.every((line) => /^(Effective date|Last updated):/.test(line.trim()))
    ) {
      return (
        <div
          className="my-4 grid gap-1 text-[0.85rem] leading-6 text-ink-soft"
          key={index}
        >
          {lines.map((line, itemIndex) => (
            <p className="m-0" key={`${index}-${itemIndex}`}>
              {line.trim()}
            </p>
          ))}
        </div>
      );
    }

    if (listStart.test(lines[0])) {
      const items: string[] = [];
      lines.forEach((line) => {
        if (listStart.test(line)) {
          items.push(line.replace(listStart, "").trim());
        } else if (items.length > 0) {
          items[items.length - 1] += ` ${line.trim()}`;
        }
      });

      return (
        <ul
          className="my-3 list-[lower-alpha] space-y-1.5 pl-6 text-[0.85rem] leading-7 text-ink-soft"
          key={index}
        >
          {items.map((item, itemIndex) => (
            <li className="text-justify" key={`${index}-${itemIndex}`}>
              {item}
            </li>
          ))}
        </ul>
      );
    }

    if (/^\d+\.\s/.test(firstLine) || /^[A-Z0-9 \-]+$/.test(firstLine)) {
      return (
        <h2
          className="mb-2 mt-7 text-[0.95rem] font-semibold tracking-[-0.01em] text-ink first:mt-0"
          key={index}
        >
          {firstLine}
        </h2>
      );
    }

    return (
      <p
        className="my-3 text-justify text-[0.85rem] leading-7 text-ink-soft hyphens-auto"
        key={index}
      >
        {lines.map((line) => line.trim()).join(" ")}
      </p>
    );
  });
}

interface LegalDocumentLayoutProps {
  title: string;
  file: string;
  publicPath: string;
  otherPath: string;
  otherLabel: string;
}

export default function LegalDocumentLayout({
  title,
  file,
  publicPath,
  otherPath,
  otherLabel,
}: LegalDocumentLayoutProps) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let active = true;
    setStatus("loading");
    setText("");

    fetch(file)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load ${file}`);
        }
        return response.text();
      })
      .then((content) => {
        if (active) {
          setText(content);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (active) {
          setStatus("error");
        }
      });

    return () => {
      active = false;
    };
  }, [file]);

  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <header className="sticky top-0 z-50 border-b border-line bg-paper-glass shadow-[0_8px_24px_-20px_rgba(29,41,37,0.45)] backdrop-blur-xl">
        <Container className="flex min-h-[76px] items-center justify-between gap-6 max-[720px]:min-h-[68px]">
          <BrandMark />
         
        </Container>
      </header>

      <main className="py-14 max-[720px]:py-10">
        <Container className="max-w-[860px]">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-primary">
            Legal
          </span>
          <h1 className="my-3 text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.04em] max-[720px]:text-[clamp(2.4rem,10vw,3.2rem)]">
            {title}
          </h1>
        
          <div className="rounded-[18px] border border-line bg-white p-7 max-[720px]:p-5">
            {status === "loading" && (
              <p className="m-0 text-sm text-muted">Loading document…</p>
            )}
            {status === "error" && (
              <p className="m-0 text-sm text-muted">
                This document could not be loaded. Please try again later or
                email {brand.contactEmail}.
              </p>
            )}
            {status === "ready" && renderDocumentText(text)}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-px hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-brand-accent-strong"
              to={routes.home}
            >
              <ArrowLeft aria-hidden="true" size={17} />
              Back to home
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-bold text-ink-soft transition hover:border-brand-accent-strong hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-accent-strong"
              to={otherPath}
            >
              <FileText aria-hidden="true" size={17} />
              Read {otherLabel}
            </Link>
          </div>
        </Container>
      </main>

      <footer className="border-t border-line bg-paper-deep py-6">
        <Container className="flex flex-wrap justify-between gap-4 text-xs text-muted">
          <span>© {new Date().getFullYear()} {brand.legalName}</span>
          <a
            className="hover:text-brand-primary"
            href={`mailto:${brand.contactEmail}`}
          >
            {brand.contactEmail}
          </a>
        </Container>
      </footer>
    </div>
  );
}
