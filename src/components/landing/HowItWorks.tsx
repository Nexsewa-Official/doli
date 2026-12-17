import { ArrowUpRight } from "lucide-react";
import Container from "./Container";

const steps = [
  {
    number: "01",
    title: "Choose your pickup",
    text: "In the Passenger app, enter your pickup point and destination. Check the map pin so your driver can find the right place.",
  },
  {
    number: "02",
    title: "Review the trip",
    text: "Look over the available trip options and details in the app before sending your request.",
  },
  {
    number: "03",
    title: "Meet and head out",
    text: "Follow the pickup instructions and check the driver and vehicle details shown in the app before you get in.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 max-[720px]:py-14" id="how-it-works">
      <Container>
        <div className="mx-auto mb-12 max-w-[620px] text-center max-[720px]:mb-8 max-[720px]:text-left">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
            From request to arrival
          </span>
          <h2 className="my-4 font-[Poppins] text-[clamp(2.4rem,4vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.04em] max-[720px]:text-[clamp(2.45rem,10vw,3.4rem)]">
            Your ride,{" "}
            <span className="font-[Poppins] font-semibold not-italic text-[var(--brand-primary)]">
              step by step.
            </span>
          </h2>
          <p className="m-0 text-[0.95rem] leading-7 text-[var(--muted)]">
            Review the key stages of requesting and meeting your ride.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4 max-[720px]:grid-cols-1 max-[720px]:gap-3">
          {steps.map((step) => (
            <article
              className="group relative min-h-[245px] rounded-[17px] border border-[var(--line)] bg-[var(--white)] p-7 transition hover:-translate-y-1 hover:shadow-lg max-[720px]:min-h-[195px]"
              key={step.number}
            >
              <span className="text-xs font-extrabold tracking-widest text-[var(--brand-primary)]">
                {step.number}
              </span>
              <span
                aria-hidden="true"
                className="absolute right-6 top-6 grid size-[34px] place-items-center rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
              >
                <ArrowUpRight size={18} />
              </span>
              <h3 className="mb-2 mt-10 font-[Poppins] text-lg font-semibold tracking-[-0.025em] max-[720px]:mt-8">
                {step.title}
              </h3>
              <p className="m-0 max-w-[275px] text-sm leading-7 text-[var(--muted)]">
                {step.text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
