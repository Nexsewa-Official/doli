import { MapPin, Navigation, ShieldCheck } from "lucide-react";
import Container from "./Container";

const benefits = [
  {
    icon: MapPin,
    eyebrow: "BEFORE YOU REQUEST",
    title: "Pick a clear meeting point",
    text: "Choose the right entrance or a nearby landmark, then check that the map pin matches where you plan to wait.",
  },
  {
    icon: Navigation,
    eyebrow: "CHECK YOUR TRIP",
    title: "Review the details",
    text: "Double-check your pickup and destination. Review the trip options shown in the app before confirming.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "AT PICKUP",
    title: "Confirm before boarding",
    text: "Compare the driver and vehicle details shown in the app. If something does not match, pause and review the trip in the app.",
  },
];

export default function BenefitsSection() {
  return (
    <section
      className="bg-[var(--paper-deep)] py-12 max-[720px]:py-10"
      id="why-platform"
    >
      <Container>
        <div className="mb-7 max-w-[650px]">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
            Helpful trip-planning guidance
          </span>
          <h2 className="my-3 font-[Poppins] text-[clamp(2.5rem,4.2vw,3.8rem)] font-semibold leading-[1.12] tracking-[-0.04em] max-[720px]:text-[clamp(2.45rem,10vw,3.4rem)]">
            Prepare for a{" "}
            <span className="font-[Poppins] font-semibold not-italic text-[var(--brand-primary)]">
              smoother pickup.
            </span>
          </h2>
          <p className="mt-4 max-w-[560px] text-[0.95rem] leading-7 text-[var(--muted)]">
            Confirming your pickup point and reviewing your trip details can
            help everyone meet at the right place.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 max-[800px]:grid-cols-1">
          {benefits.map(({ icon: Icon, eyebrow, title, text }) => (
            <article
              className="min-h-[210px] rounded-[17px] border border-[var(--line)] bg-[var(--white)] p-5 max-[800px]:min-h-0"
              key={title}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[0.65rem] font-bold tracking-[0.12em] text-[var(--muted)]">
                  {eyebrow}
                </span>
                <span className="grid size-10 place-items-center rounded-[13px] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                  <Icon aria-hidden="true" size={19} />
                </span>
              </div>
              <div>
                <h3 className="mb-2 font-[Poppins] text-lg font-semibold tracking-[-0.025em]">
                  {title}
                </h3>
                <p className="m-0 text-sm leading-6 text-[var(--muted)]">
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
