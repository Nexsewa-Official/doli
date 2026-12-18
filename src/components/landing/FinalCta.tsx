import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { brand } from "../../config/brand";
import { routes } from "../../config/router";
import Container from "./Container";

export default function FinalCta() {
  return (
    <section className="pb-20 pt-4 max-[720px]:pb-12">
      <Container className="relative flex min-h-[260px] items-center justify-between gap-8 overflow-hidden rounded-[22px] bg-brand-accent px-16 py-14 max-[720px]:min-h-0 max-[720px]:items-start max-[720px]:flex-col max-[720px]:gap-6 max-[720px]:px-6 max-[720px]:py-9">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[6%] -top-[170px] size-[430px] rounded-full border border-brand-primary-soft max-[720px]:-bottom-[240px] max-[720px]:-right-[235px] max-[720px]:top-auto" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[125px] size-[340px] rounded-full border border-brand-primary-soft max-[720px]:-bottom-[190px] max-[720px]:-right-[185px] max-[720px]:top-auto" />
        <div className="relative z-10">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-primary">
            Start with the right app
          </span>
          <h2 className="my-3 text-[clamp(2.5rem,4vw,3.7rem)] font-semibold leading-[1.12] tracking-[-0.04em] max-[720px]:text-[clamp(2.5rem,10vw,3.4rem)]">
            Ready to get{" "}
            <span className="font-semibold not-italic text-brand-primary">
              moving?
            </span>
          </h2>
          <p className="m-0 text-sm text-ink-soft">
            Select Passenger to plan a trip, or Partner to explore driving and
            operating with {brand.name}.
          </p>
        </div>
        <Link
          className="relative z-10 inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-brand-primary px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-px hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-brand-accent-strong"
          to={`${routes.home}#passenger-app`}
        >
          Find your ride <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </Container>
    </section>
  );
}
