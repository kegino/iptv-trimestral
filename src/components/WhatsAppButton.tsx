import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-gradient-to-r from-[#F97316] to-[#FB923C] text-[#120E0B] shadow-[0_12px_32px_-12px_rgba(249,115,22,0.65)] hover:brightness-110",
  secondary:
    "bg-[#261D17] text-[#FAF6F0] border border-amber-500/25 hover:border-amber-500/50 hover:bg-[#31241C]",
  whatsapp:
    "bg-[#22C55E] text-[#071A0E] shadow-[0_12px_32px_-12px_rgba(34,197,94,0.55)] hover:brightness-110",
  ghost:
    "text-[#FAF6F0] border border-amber-500/20 hover:bg-amber-500/10 hover:border-amber-500/40",
};

const sizes = {
  sm: "px-4 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-7 py-3.5 text-base",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV Trimestral",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4 sm:size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
