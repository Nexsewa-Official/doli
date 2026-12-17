import { ArrowUpRight, Smartphone } from "lucide-react";

interface AppDownloadCardProps {
  id: string;
  title: string;
  description: string;
  iosUrl: string;
  androidUrl: string;
}

interface StoreLinkProps {
  platform: "iOS" | "Android";
  href: string;
}

function StoreLink({ platform, href }: StoreLinkProps) {
  if (!href.trim()) {
    return (
      <span className="flex min-h-[52px] flex-col justify-center rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3 text-xs font-bold text-[var(--muted)]">
        <span>{platform}</span>
        <span className="text-[0.65rem] font-medium">Coming soon</span>
      </span>
    );
  }

  return (
    <a
      className="flex min-h-[52px] items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3 text-xs font-bold text-[var(--ink)] transition-colors hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary-soft)]"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span>{platform}</span>
      <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  );
}

export default function AppDownloadCard({
  id,
  title,
  description,
  iosUrl,
  androidUrl,
}: AppDownloadCardProps) {
  return (
    <article
      className="rounded-[17px] border border-[var(--line)] bg-[var(--white)] p-7 max-[720px]:p-5"
      id={id}
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
        >
          <Smartphone size={21} />
        </span>
        <div>
          <h3 className="mb-1 mt-0.5 font-[Poppins] text-lg font-semibold tracking-[-0.025em]">
            {title}
          </h3>
          <p className="m-0 text-sm leading-6 text-[var(--muted)]">
            {description}
          </p>
        </div>
      </div>
      <div
        aria-label={`${title} download options`}
        className="mt-6 grid grid-cols-2 gap-3"
        role="group"
      >
        <StoreLink href={iosUrl} platform="iOS" />
        <StoreLink href={androidUrl} platform="Android" />
      </div>
    </article>
  );
}
