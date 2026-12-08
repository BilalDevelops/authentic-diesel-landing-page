import {
  Briefcase,
  CalendarCheck,
  Clock,
  Cog,
  Container,
  Cpu,
  Fuel,
  Gauge,
  HardHat,
  Leaf,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Route,
  Search,
  ShieldCheck,
  Siren,
  Store,
  Truck,
  User,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { business, type IconName } from "@/content/site";

/* ---------------------------------- icons --------------------------------- */

const ICONS: Record<IconName, LucideIcon> = {
  truck: Truck,
  cpu: Cpu,
  gauge: Gauge,
  cog: Cog,
  wrench: Wrench,
  siren: Siren,
  shield: ShieldCheck,
  search: Search,
  message: MessageSquare,
  clock: Clock,
  users: Users,
  fuel: Fuel,
  briefcase: Briefcase,
  hardhat: HardHat,
  leaf: Leaf,
  package: Package,
  container: Container,
  store: Store,
  user: User,
  route: Route,
  phone: Phone,
  mapPin: MapPin,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Cmp = ICONS[name];
  return <Cmp aria-hidden="true" className={className} strokeWidth={2} />;
}

/** Icon inside a gradient circle, used on cards. */
export function IconBadge({ name, size = "md" }: { name: IconName; size?: "sm" | "md" | "lg" }) {
  const box = { sm: "size-10", md: "size-12", lg: "size-14" }[size];
  const icon = { sm: "size-5", md: "size-6", lg: "size-7" }[size];
  return (
    <span className={`bg-signature inline-flex ${box} shrink-0 items-center justify-center rounded-full text-white shadow-md shadow-brand/20`}>
      <Icon name={name} className={icon} />
    </span>
  );
}

/* --------------------------------- buttons -------------------------------- */

type Variant = "gradient" | "white" | "outline" | "outline-white";
type Size = "md" | "lg" | "xl";

/** Red CTA styles. Colors come from the `cta` tokens and `bg-cta*` utilities in globals.css. */
const VARIANTS: Record<Variant, string> = {
  gradient: "bg-cta text-white shadow-lg shadow-cta/50 hover:bg-cta-hover hover:shadow-xl hover:shadow-cta/60",
  white: "border-2 border-cta bg-white text-cta shadow-lg shadow-cta/30 hover:bg-cta hover:text-white",
  outline: "border-2 border-cta bg-white text-cta hover:bg-cta hover:text-white hover:shadow-lg hover:shadow-cta/50",
  // On dark/blue panels: red border, white label (red text on blue would be unreadable)
  "outline-white":
    "border-2 border-cta-light text-white hover:border-cta hover:bg-cta hover:shadow-lg hover:shadow-cta/50",
};

const SIZES: Record<Size, string> = {
  md: "min-h-12 px-5 text-base",
  lg: "min-h-14 px-7 text-lg",
  xl: "min-h-16 px-8 text-xl",
};

const BASE =
  "cta relative isolate inline-flex items-center justify-center gap-2.5 rounded-xl font-display font-bold uppercase tracking-wide transition duration-200 active:scale-[0.98]";

type CtaProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: ReactNode;
  /** Adds the subtle pulse ring (disabled for prefers-reduced-motion). */
  pulse?: boolean;
};

/** Every "Call" button on the page. Always a tel: link, always tracked. */
export function CallButton({ variant = "gradient", size = "md", className = "", children, pulse }: CtaProps) {
  return (
    <a
      href={business.phoneHref}
      aria-label={`Call ${business.name} at ${business.phone}`}
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${pulse ? "pulse-ring" : ""} ${className}`}
    >
      <Phone aria-hidden="true" className="size-[1.15em]" />
      {children ?? "Call Now"}
    </a>
  );
}

/** Every "Book" button on the page. Opens the phone dialer. */
export function BookButton({ variant = "gradient", size = "md", className = "", children }: CtaProps) {
  return (
    <a
      href={business.phoneHref}
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      <CalendarCheck aria-hidden="true" className="size-[1.15em]" />
      {children ?? "Book Now"}
    </a>
  );
}

/** The standard Call + Book pair used under most sections. */
export function CtaPair({
  callVariant = "gradient",
  bookVariant = "outline",
  size = "md",
  className = "",
}: {
  callVariant?: Variant;
  bookVariant?: Variant;
  size?: Size;
  className?: string;
}) {
  return (
    <div className={`flex w-full flex-col gap-3 sm:w-auto sm:flex-row ${className}`}>
      <CallButton variant={callVariant} size={size} className="w-full sm:w-auto" />
      <BookButton variant={bookVariant} size={size} className="w-full sm:w-auto" />
    </div>
  );
}

/* ------------------------------ section header ----------------------------- */

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const center = align === "center";
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p
        className={`flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.18em] ${
          center ? "justify-center" : ""
        } ${tone === "dark" ? "text-sky-200" : "text-brand"}`}
      >
        <span aria-hidden="true" className={`h-0.5 w-8 ${tone === "dark" ? "bg-sky-300" : "bg-signature"}`} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 font-display text-4xl leading-[1.02] font-bold uppercase sm:text-5xl ${
          tone === "dark" ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-4 text-lg leading-relaxed ${tone === "dark" ? "text-sky-100" : "text-slate-600"}`}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

/* --------------------------------- misc ----------------------------------- */

export function CheckItem({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <li className="flex items-start gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className={`mt-0.5 size-5 shrink-0 ${tone === "dark" ? "text-sky-300" : "text-brand"}`}
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
          clipRule="evenodd"
        />
      </svg>
      <span>{children}</span>
    </li>
  );
}
