import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { brand } from "../../config/brand";
import { routes } from "../../config/router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import BrandMark from "./BrandMark";
import Container from "./Container";

const navigationLinks = [
  { to: `${routes.home}#how-it-works`, label: "How it works" },
  { to: `${routes.home}#why-platform`, label: `Why ${brand.name}` },
  { to: `${routes.home}#faqs`, label: "FAQs" },
  { to: `${routes.home}#contact`, label: "Contact" },
];

function PassengerStoreItem({
  href,
  platform,
  onSelect,
}: {
  href: string;
  platform: "iOS" | "Android";
  onSelect: () => void;
}) {
  if (!href.trim()) {
    return (
      <DropdownMenuItem disabled>
        <span>{platform}</span>
        <span className="ml-auto text-xs text-muted">Coming soon</span>
      </DropdownMenuItem>
    );
  }

  return (
    <DropdownMenuItem asChild onSelect={onSelect}>
      <a href={href} rel="noopener noreferrer" target="_blank">
        Download for {platform}
        <ArrowUpRight aria-hidden="true" className="ml-auto" size={15} />
      </a>
    </DropdownMenuItem>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper-glass shadow-[0_8px_24px_-20px_rgba(29,41,37,0.45)] backdrop-blur-xl">
      <Container className="flex min-h-[84px] items-center justify-between max-[720px]:min-h-[70px]">
        <BrandMark />
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="hidden size-[42px] items-center justify-center rounded-full border border-line bg-transparent focus-visible:outline-2 focus-visible:outline-brand-accent-strong max-[720px]:flex"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          aria-label="Main navigation"
          className={`items-center gap-[2.45rem] text-sm font-semibold text-ink-soft max-[720px]:absolute max-[720px]:left-0 max-[720px]:right-0 max-[720px]:top-full max-[720px]:z-10 max-[720px]:flex-col max-[720px]:gap-0 max-[720px]:border-b max-[720px]:border-line max-[720px]:bg-paper max-[720px]:px-[1.1rem] max-[720px]:pb-[1.1rem] max-[720px]:shadow-xl min-[721px]:flex ${
            menuOpen ? "max-[720px]:flex" : "max-[720px]:hidden"
          }`}
        >
          {navigationLinks.map(({ to, label }) => (
            <Link
              className="transition-colors hover:text-brand-primary max-[720px]:border-b max-[720px]:border-line max-[720px]:py-3.5"
              key={to}
              onClick={closeMenu}
              to={to}
            >
              {label}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className="group inline-flex min-h-[43px] items-center gap-2 rounded-full bg-brand-primary px-[1.15rem] py-[0.7rem] text-sm font-bold text-white transition hover:-translate-y-px hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-brand-accent-strong max-[720px]:mt-3.5 max-[720px]:w-full max-[720px]:justify-center"
                type="button"
              >
                Get a ride
                <ChevronDown
                  aria-hidden="true"
                  className="transition-transform group-data-[state=open]:rotate-180"
                  size={16}
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>{brand.name} Passenger app</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <PassengerStoreItem
                href={brand.downloads.passenger.iosUrl}
                onSelect={closeMenu}
                platform="iOS"
              />
              <PassengerStoreItem
                href={brand.downloads.passenger.androidUrl}
                onSelect={closeMenu}
                platform="Android"
              />
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </Container>
    </header>
  );
}
