import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Navigation,
  Smartphone,
} from "lucide-react";
import { brand } from "../../config/brand";
import Container from "./Container";

export default function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_76%_45%,var(--brand-primary-soft)_0%,var(--paper)_60%)] py-12 pb-16 max-[720px]:py-8 max-[720px]:pb-12"
      id="home"
    >
      <Container className="relative z-10 grid grid-cols-[0.93fr_1.07fr] items-center gap-[4.5rem] max-[1000px]:gap-12 max-[720px]:grid-cols-1 max-[720px]:gap-8">
        <div className="py-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-primary-soft)] bg-[var(--white)] px-4 py-2 text-xs font-semibold tracking-[0.04em] text-[var(--brand-primary)]">
            {brand.name} rides
          </span>
          <h1 className="my-6 max-w-[590px] font-[Poppins] text-[clamp(3rem,5.2vw,4.75rem)] font-semibold leading-[1.08] tracking-[-0.05em] max-[1000px]:text-[clamp(2.8rem,5.8vw,4rem)] max-[720px]:mt-5 max-[720px]:text-[clamp(2.9rem,12vw,4.4rem)] max-[380px]:text-[2.75rem]">
            Your next ride,
            <br />
            <span className="font-[Poppins] font-semibold not-italic text-[var(--brand-primary)]">
              made simple.
            </span>
          </h1>
          <p className="max-w-[440px] text-base leading-7 text-[var(--muted)] max-[720px]:text-[0.98rem]">
            Book a ride for your commute, errands, or plans across town. Choose
            the Passenger or Partner app to get started with {brand.name}.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 max-[720px]:mt-6 max-[380px]:items-start max-[380px]:flex-col">
            <a
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[var(--brand-primary)] px-5 py-3.5 text-sm font-bold text-[var(--white)] transition hover:-translate-y-px hover:bg-[var(--brand-primary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--brand-accent-strong)]"
              href="#passenger-app"
            >
              Get a ride <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a
              className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-primary)]"
              href="#how-it-works"
            >
              How it works <ArrowDown aria-hidden="true" size={15} />
            </a>
          </div>
          <a
            className="mt-8 inline-flex max-w-full items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--white)] px-4 py-3 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-[var(--brand-accent-strong)]"
            href="#downloads"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
              <Smartphone aria-hidden="true" size={19} />
            </span>
            <span className="grid gap-1">
              <span className="text-sm font-bold">
                Passenger &amp; Partner apps
              </span>
              <span className="text-xs text-[var(--muted)]">
                Choose an app for your role
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="ml-1 shrink-0 text-[var(--brand-primary)]"
              size={17}
            />
          </a>
        </div>
        <div className="relative min-w-0 max-[720px]:mx-auto max-[720px]:w-full">
          <div className="relative min-h-[440px] max-[1000px]:min-h-[400px] max-[720px]:min-h-[min(105vw,400px)]">
            <div
              aria-hidden="true"
              className="hero-panel absolute inset-x-[-4%] bottom-[2%] top-[2%] rounded-[2.25rem] border border-[var(--brand-primary-soft)] max-[720px]:inset-x-[-2%] max-[720px]:rounded-[1.75rem]"
            />
            <div
              aria-hidden="true"
              className="hero-map pointer-events-none absolute inset-[6%] opacity-50 max-[720px]:inset-[5%]"
            />

            <div className="absolute right-[7%] top-[3%] z-10 w-[46%] max-w-[220px] rotate-6 rounded-[1.9rem] border-[6px] border-[var(--brand-primary-hover)] bg-[var(--brand-primary)] px-3 pb-4 pt-2 text-white shadow-2xl max-[720px]:right-[2%] max-[720px]:top-[2%] max-[720px]:w-[50%]">
              <div className="mx-auto mb-3 h-1.5 w-9 rounded-full bg-white/30" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70">
                Partner
              </span>
              <div className="mt-1 font-[Poppins] text-2xl font-semibold tracking-tight">
                Trips today
              </div>
              <div className="text-[9px] text-white/70">Activity summary</div>
              <div className="mt-4 flex h-16 items-end gap-1.5">
                {[38, 62, 45, 80, 55, 92, 70].map((height, index) => (
                  <span
                    className="w-full rounded-t bg-[var(--brand-accent)]"
                    key={index}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <div className="mt-3 rounded-lg bg-white/10 px-2 py-1.5 text-[9px] font-semibold">
                Online · Accepting rides
              </div>
            </div>

            <div className="absolute bottom-[2%] left-[14%] z-20 w-[54%] max-w-[260px] -rotate-6 rounded-[2rem] border-[6px] border-[var(--ink)] bg-[var(--white)] px-3 pb-4 pt-2 shadow-2xl max-[720px]:bottom-[1%] max-[720px]:left-[8%] max-[720px]:w-[58%]">
              <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-black/20" />
              <div className="relative h-32 overflow-hidden rounded-2xl bg-[var(--brand-primary-soft)] max-[720px]:h-28">
                <div aria-hidden="true" className="hero-map absolute inset-0 opacity-80" />
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 240 128"
                >
                  <path
                    d="M20 108 C 70 90 78 54 132 52 C 172 50 186 26 218 18"
                    stroke="var(--brand-primary)"
                    strokeDasharray="6 7"
                    strokeLinecap="round"
                    strokeWidth="3"
                  />
                </svg>
                <span className="absolute left-4 top-4 grid size-6 place-items-center rounded-full bg-[var(--brand-primary)] text-[var(--white)] shadow">
                  <Navigation aria-hidden="true" size={12} />
                </span>
                <span className="absolute bottom-4 right-4 size-4 rounded-full border-[3px] border-[var(--white)] bg-[var(--brand-accent-strong)] shadow" />
              </div>
              <div className="mt-3 rounded-xl border border-[var(--line)] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-[var(--muted)]">
                    Your ride
                  </span>
                  <span className="rounded-full bg-[var(--brand-primary-soft)] px-2 py-0.5 text-[9px] font-bold text-[var(--brand-primary)]">
                    Arriving soon
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--brand-primary)] text-[var(--white)]">
                    <MapPin aria-hidden="true" size={14} />
                  </span>
                  <span className="grid gap-0.5">
                    <span className="text-xs font-bold text-[var(--ink)]">
                      Downtown
                    </span>
                    <span className="text-[9px] text-[var(--muted)]">
                      Pickup · Central Station
                    </span>
                  </span>
                </div>
                <div className="mt-3 rounded-lg bg-[var(--brand-primary)] py-2 text-center text-[10px] font-bold text-[var(--white)]">
                  Confirm ride
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
