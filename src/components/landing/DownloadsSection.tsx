import { brand } from "../../config/brand";
import AppDownloadCard from "./AppDownloadCard";
import Container from "./Container";

const appDescriptions = {
  passenger:
    "For people booking a trip. Choose Passenger to find the app for your device.",
  partner:
    "For drivers and transport partners. Choose Partner to find the app for your role.",
};

export default function DownloadsSection() {
  return (
    <section
      aria-labelledby="downloads-title"
      className="bg-[var(--paper-deep)] py-20 max-[720px]:py-14"
      id="downloads"
    >
      <Container>
        <div className="mx-auto mb-10 max-w-[620px] text-center max-[720px]:text-left">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--brand-primary)]">
            Passenger and Partner apps
          </span>
          <h2
            className="my-4 font-[Poppins] text-[clamp(2.4rem,4vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.04em] max-[720px]:text-[clamp(2.45rem,10vw,3.4rem)]"
            id="downloads-title"
          >
            Choose the app for{" "}
            <span className="font-[Poppins] font-semibold not-italic text-[var(--brand-primary)]">
              your role.
            </span>
          </h2>
          <p className="m-0 text-[0.95rem] leading-7 text-[var(--muted)]">
            Booking a trip? Choose Passenger. Driving or partnering with Doli?
            Choose Partner. Store links will be available here when published.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 max-[720px]:grid-cols-1">
          <AppDownloadCard
            description={appDescriptions.passenger}
            id="passenger-app"
            iosUrl={brand.downloads.passenger.iosUrl}
            androidUrl={brand.downloads.passenger.androidUrl}
            title={`${brand.name} Passenger`}
          />
          <AppDownloadCard
            description={appDescriptions.partner}
            id="partner-app"
            iosUrl={brand.downloads.partner.iosUrl}
            androidUrl={brand.downloads.partner.androidUrl}
            title={`${brand.name} Partner`}
          />
        </div>
      </Container>
    </section>
  );
}
