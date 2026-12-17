import { brand } from "../../config/brand";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import Container from "./Container";

const faqs = [
  {
    question: `How do I book a ride with ${brand.name}?`,
    answer:
      "Choose the Passenger app for your device. Once it is available and installed, enter your pickup and destination, review the trip details shown, and follow the in-app steps to request a ride.",
  },
  {
    question: "Where is Doli available?",
    answer:
      "Service areas can vary. Check the Passenger app for the areas currently available before planning a trip.",
  },
  {
    question: "What should I check before getting in?",
    answer:
      "Compare the driver and vehicle details shown in the app with the ride that arrives. If they do not match or you feel unsure, do not get in.",
  },
  {
    question: "Can I schedule a ride in advance?",
    answer:
      "Advance booking depends on the service area and current app options. Check the Passenger app for the choices available for your trip.",
  },
  {
    question: `How do I become a ${brand.name} Partner?`,
    answer:
      "Check the Partner app for availability, eligibility, and the steps to get started in your city.",
  },
  {
    question: "Are the apps available to download now?",
    answer:
      "The iOS and Android links will be added to the Passenger and Partner app cards when they are ready. Until then, those options are marked Coming soon.",
  },
];

export default function FaqSection() {
  return (
    <section className="py-20 max-[720px]:py-14" id="faqs">
      <Container className="grid grid-cols-[0.75fr_1.25fr] gap-24 max-[1000px]:gap-14 max-[720px]:grid-cols-1 max-[720px]:gap-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
            Support and information
          </span>
          <h2 className="my-4 font-[Poppins] text-[clamp(2.3rem,3.6vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.04em] max-[720px]:text-[clamp(2.45rem,10vw,3.4rem)]">
            Frequently asked{" "}
            <span className="font-[Poppins] font-semibold not-italic text-[var(--brand-primary)]">
              questions.
            </span>
          </h2>
          <p className="mb-5 mt-4 max-w-[340px] text-[0.95rem] leading-7 text-[var(--muted)]">
            Find practical information about booking, availability, safety, and
            becoming a Doli Partner.
          </p>
        </div>
        <Accordion
          className="border-t border-[var(--line)]"
          collapsible
          type="single"
        >
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index + 1}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
