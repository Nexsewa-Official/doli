import { useState, type FormEvent } from "react";
import { ArrowRight, Check, MapPin } from "lucide-react";

export interface RideRequest {
  pickup: string;
  destination: string;
}

interface RideRequestFormProps {
  onRideRequest?: (request: RideRequest) => void;
  successMessage?: string;
}

export default function RideRequestForm({
  onRideRequest,
  successMessage = onRideRequest
    ? "Your ride request is ready."
    : "Your route is ready — booking is coming soon.",
}: RideRequestFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const pickup = formData.get("pickup");
    const destination = formData.get("destination");

    if (typeof pickup !== "string" || typeof destination !== "string") {
      setSubmitted(false);
      setSubmissionError("Enter both pickup and drop-off locations.");
      return;
    }

    setSubmissionError("");
    onRideRequest?.({ pickup, destination });
    setSubmitted(true);
  }

  return (
    <form
      className="relative grid grid-cols-[1fr_auto] items-center gap-4 max-[720px]:grid-cols-1"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-2 items-center gap-5 max-[720px]:grid-cols-1 max-[720px]:gap-4 max-[720px]:py-1">
        <label className="relative flex min-w-0 items-center gap-2.5">
          <span className="grid size-[26px] shrink-0 place-items-center text-[var(--brand-primary)]">
            <MapPin aria-hidden="true" size={17} />
          </span>
          <span className="grid min-w-0 gap-1">
            <span className="text-[0.65rem] font-bold uppercase tracking-wider text-[var(--muted)]">
              Pickup
            </span>
            <input
              aria-label="Pickup location"
              name="pickup"
              className="w-full min-w-0 border-0 bg-transparent p-0 text-xs font-semibold text-[var(--ink)] placeholder:text-[var(--ink-soft)] focus-visible:outline-none"
              onChange={() => {
                setSubmitted(false);
                setSubmissionError("");
              }}
              placeholder="Your current location"
              required
            />
          </span>
        </label>
        <label className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-[26px] shrink-0 place-items-center text-[var(--muted)]">
            <MapPin aria-hidden="true" size={17} />
          </span>
          <span className="grid min-w-0 gap-1">
            <span className="text-[0.65rem] font-bold uppercase tracking-wider text-[var(--muted)]">
              Drop-off
            </span>
            <input
              aria-label="Drop-off location"
              name="destination"
              className="w-full min-w-0 border-0 bg-transparent p-0 text-xs font-semibold text-[var(--ink)] placeholder:text-[var(--ink-soft)] focus-visible:outline-none"
              onChange={() => {
                setSubmitted(false);
                setSubmissionError("");
              }}
              placeholder="Where are you headed?"
              required
            />
          </span>
        </label>
      </div>
      <button
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--brand-primary)] px-5 text-sm font-bold text-[var(--white)] transition hover:-translate-y-px hover:bg-[var(--brand-primary-hover)] focus-visible:outline-2 focus-visible:outline-[var(--brand-accent-strong)] max-[720px]:w-full"
        type="submit"
      >
        Find my ride <ArrowRight aria-hidden="true" size={18} />
      </button>
      {submitted && (
        <p
          aria-live="polite"
          className="absolute right-0 top-full mt-2 flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] max-[720px]:static"
        >
          <Check aria-hidden="true" size={16} />
          {successMessage}
        </p>
      )}
      {submissionError && (
        <p
          aria-live="assertive"
          className="absolute right-0 top-full mt-2 text-xs font-semibold text-[var(--ink-soft)] max-[720px]:static"
        >
          {submissionError}
        </p>
      )}
    </form>
  );
}
