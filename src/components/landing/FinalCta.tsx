import { ArrowRight } from "lucide-react";
import { brand } from "../../config/brand";
import Container from "./Container";

export default function FinalCta() {
  return (
    <section className="pb-20 pt-4 max-[720px]:pb-12">
      <Container className="relative flex min-h-[260px] items-center justify-between gap-8 overflow-hidden rounded-[22px] bg-[var(--brand-accent)] px-16 py-14 max-[720px]:min-h-0 max-[720px]:items-start max-[720px]:flex-col max-[720px]:gap-6 max-[720px]:px-6 max-[720px]:py-9">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[6%] -top-[170px] size-[430px] rounded-full border border-[var(--brand-primary-soft)] max-[720px]:-bottom-[240px] max-[720px]:-right-[235px] max-[720px]:top-auto" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[125px] size-[340px] rounded-full border border-[var(--brand-primary-soft)] max-[720px]:-bottom-[190px] max-[720px]:-right-[185px] max-[720px]:top-auto" />
        <div className="relative z-10">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
            Start with the right app
          </span>
          <h2 className="my-3 font-[Poppins] text-[clamp(2.5rem,4vw,3.7rem)] font-semibold leading-[1.12] tracking-[-0.04em] max-[720px]:text-[clamp(2.5rem,10vw,3.4rem)]">
            Ready to get{" "}
            <span className="font-[Poppins] font-semibold not-italic text-[var(--brand-primary)]">
              moving?
            </span>
          </h2>
          <p className="m-0 text-sm text-[var(--ink-soft)]">
            Select Passenger to plan a trip, or Partner to explore driving and
            operating with {brand.name}.
          </p>
        </div>
        <a
          className="relative z-10 inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-[var(--brand-primary)] px-5 py-3.5 text-sm font-bold text-[var(--white)] transition hover:-translate-y-px hover:bg-[var(--brand-primary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--brand-accent-strong)]"
          href="#passenger-app"
        >
          Find your ride <ArrowRight aria-hidden="true" size={18} />
        </a>
      </Container>
    </section>
  );
}
