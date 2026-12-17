import { Check, Flame } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyEquivalent: string;
  savingsNote?: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol e Esportes ao vivo",
  "Desenhos e programação infantil",
  "Categoria Adulto (+18) opcional",
  "Conteúdos Dublados e Legendados",
  "Servidores H265 sem travamentos",
  "Compatível M3U, MAG, HLS, MPEGTS, RTMP",
  "Suporte humano diário no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso (30 dias)",
    monthlyEquivalent: "R$35,00/mês",
    keyword: "Plano Mensal IPTV Trimestral",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    period: "3 meses de acesso (90 dias)",
    monthlyEquivalent: "R$30,00/mês",
    savingsNote: "Economize R$5 no trimestre",
    keyword: "Plano IPTV Trimestral 90 Dias",
    featured: true,
    badge: "Destaque 90 Dias",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses de acesso (180 dias)",
    monthlyEquivalent: "R$28,33/mês",
    savingsNote: "Economize R$40 no semestre",
    keyword: "Plano Semestral IPTV Trimestral",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    period: "12 meses de acesso (365 dias)",
    monthlyEquivalent: "R$25,00/mês",
    savingsNote: "Melhor valor anual",
    keyword: "Plano Anual IPTV Trimestral",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-3xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1.5",
        plan.featured
          ? "bg-gradient-to-b from-[#2A1B12] via-[#1C1612] to-[#16110D] border-primary/60 shadow-[0_24px_65px_-20px_rgba(249,115,22,0.45)] ring-1 ring-amber-400/25"
          : "glass-card border-amber-500/18 hover:border-amber-500/40",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F97316] to-[#FBBF24] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#120E0B] shadow-glow">
          <Flame className="size-3.5 fill-current" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="border-b border-amber-500/15 pb-5 pt-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-bold text-[#FAF6F0]">
            {plan.name}
          </h3>
          <span className="rounded-full border border-amber-500/25 bg-[#120E0B]/70 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
            {plan.monthlyEquivalent}
          </span>
        </div>

        <div className="mt-4 flex items-baseline gap-1.5">
          <span className="font-display text-5xl font-bold tracking-tight text-[#FAF6F0]">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-[#B8A99A]">{plan.period}</p>
        {plan.savingsNote && (
          <p className="mt-2 text-xs font-semibold text-primary">
            {plan.savingsNote}
          </p>
        )}
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                plan.featured ? "text-amber-400" : "text-primary",
              )}
              aria-hidden="true"
            />
            <span className="text-[#CFC0B1]">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
          className="w-full"
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} IPTV Trimestral`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
          className="w-full"
        />
      </div>
    </article>
  );
}
