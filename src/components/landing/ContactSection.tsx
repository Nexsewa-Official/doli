import { ArrowUpRight, Car, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { brand } from "../../config/brand";
import Container from "./Container";

const supportTopics = [
  { icon: Car, label: "Ride help" },
  { icon: MessageCircle, label: "Partner enquiries" },
  { icon: ShieldCheck, label: "Safety concerns" },
];

export default function ContactSection() {
  return (
    <section
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-paper-deep py-20 max-[720px]:py-14"
      id="contact"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[120px] -top-[160px] size-[380px] rounded-full border border-brand-primary-soft"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[220px] -right-[90px] size-[420px] rounded-full bg-brand-accent/40 blur-3xl"
      />

      <Container className="relative grid grid-cols-[1.05fr_0.95fr] items-center gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-primary">
            Contact
          </span>
          <h2
            className="my-4 text-[clamp(2.3rem,3.6vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.04em] max-[720px]:text-[clamp(2.45rem,10vw,3.4rem)]"
            id="contact-title"
          >
            Need a hand?{" "}
            <span className="font-semibold not-italic text-brand-primary">
              We are here.
            </span>
          </h2>
          <p className="mb-7 mt-4 max-w-[440px] text-[0.95rem] leading-7 text-muted">
            For help with a ride, partner enquiries, or anything else about{" "}
            {brand.name}, send us an email. Include any trip details you have so
            we can help faster.
          </p>


          <div className="mt-8 flex flex-wrap gap-2.5">
            {supportTopics.map(({ icon: Icon, label }) => (
              <span
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft"
                key={label}
              >
                <Icon aria-hidden="true" className="text-brand-primary" size={15} />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[28px] bg-white/60 blur-2xl"
          />
          <div className="relative rounded-[24px] border border-line bg-white p-8 shadow-[0_24px_60px_-32px_rgba(29,41,37,0.35)] max-[720px]:p-6">
            <span className="grid size-14 place-items-center rounded-[18px] bg-brand-primary-soft text-brand-primary">
              <Mail aria-hidden="true" size={24} />
            </span>
            <h3 className="mb-2 mt-5 text-xl font-semibold tracking-[-0.025em]">
              Write to our team
            </h3>
            <p className="mb-5 text-sm leading-6 text-muted">
              Tell us what you need and we will get back to you as soon as we
              can.
            </p>
            <a
            className="inline-flex max-w-full items-center gap-3 rounded-full bg-brand-primary px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-px hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-brand-accent-strong"
            href={`mailto:${brand.contactEmail}`}
          >
            <Mail aria-hidden="true" size={19} />
            <span className="break-all">{brand.contactEmail}</span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
            <p className="mb-0 mt-4 text-xs leading-5 text-muted">
              For a ride issue, include the date, pickup, destination, and the
              details shown in your app.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
