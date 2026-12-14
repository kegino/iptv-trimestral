import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-amber-500/20 bg-[#18120E]/85 px-4 backdrop-blur-xl transition-all duration-300 sm:px-5",
          scrolled
            ? "shadow-[0_18px_50px_-18px_rgba(0,0,0,0.9),0_0_24px_-8px_rgba(249,115,22,0.28)] border-amber-500/30 bg-[#18120E]/92"
            : "shadow-[0_10px_30px_-14px_rgba(0,0,0,0.65)]",
        )}
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#FAF6F0]"
          aria-label="IPTV Trimestral — Início"
        >
          <img
            src="/logo.webp"
            alt="Logo hexagonal 3M IPTV Trimestral"
            title="IPTV Trimestral"
            width={36}
            height={36}
            decoding="async"
            className="size-9 shrink-0 drop-shadow-[0_0_12px_rgba(249,115,22,0.45)] transition-transform duration-200 hover:scale-105"
          />
          <span className="flex items-center gap-2">
            <span>IPTV Trimestral</span>
            <span className="hidden xl:inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-400">
              90 Dias
            </span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3 py-1.5 text-sm font-medium text-[#B8A99A] transition-colors hover:bg-amber-500/10 hover:text-[#FAF6F0]"
              activeProps={{
                className: "bg-amber-500/15 text-[#FBBF24] font-semibold",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura IPTV Trimestral"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-10 items-center justify-center rounded-full border border-amber-500/20 text-[#FAF6F0] hover:bg-amber-500/10"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mx-auto mt-2 max-w-6xl rounded-3xl border border-amber-500/25 bg-[#18120E]/95 p-4 backdrop-blur-xl shadow-2xl">
          <nav aria-label="Menu móvel" className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#B8A99A] hover:bg-amber-500/10 hover:text-[#FAF6F0]"
                activeProps={{
                  className: "bg-amber-500/15 text-[#FBBF24] font-semibold",
                }}
              >
                {item.label}
              </Link>
            ))}
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura IPTV Trimestral"
              label="Assinar Plano 90 Dias"
              variant="primary"
              className="mt-3 w-full"
            />
          </nav>
        </div>
      )}
    </header>
  );
}
