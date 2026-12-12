import { Check, Flame, ShieldCheck, Star, Tv } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const CARD_PERKS = [
  "35.000+ canais ao vivo, filmes e séries",
  "Qualidade 4K, Full HD, HD e codec H265",
  "Brasileirão, Libertadores, Champions e UFC",
  "M3U, MAG, HLS, MPEGTS e RTMP sem travar",
  "Sem fidelidade e sem cobrança automática",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      <img
        src={heroBg}
        alt="Sala de cinema residencial exibindo IPTV Trimestral em 4K com canais, filmes e esportes ao vivo"
        title="IPTV Trimestral — Streaming 4K para 90 dias"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      {/* Directional dark-obsidian gradient mask from left + subtle bottom fade */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#120E0B] via-[#120E0B]/85 to-[#120E0B]/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#120E0B] via-transparent to-[#120E0B]/55"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-80 w-80 rounded-full bg-orange-500/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Left 7 columns — Asymmetric Cinema Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-[#1C1612]/80 px-4 py-1.5 text-xs font-semibold text-amber-300 backdrop-blur-md">
              <Flame className="size-3.5 text-primary" aria-hidden="true" />
              <span>Economize no ciclo de 90 dias • Ativação em minutos</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#FAF6F0] sm:text-5xl md:text-6xl">
              IPTV Trimestral{" "}
              <span className="gradient-text">em 4K sem travar</span>
              <span className="mt-1 block text-[#FAF6F0]">
                90 dias de cinema e futebol por R$90
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D4C5B6] sm:text-lg">
              Esqueça renovações mensais repetitivas. Com o{" "}
              <strong className="text-[#FAF6F0]">plano IPTV Trimestral</strong>,
              você garante 3 meses contínuos de acesso a mais de{" "}
              <strong className="text-[#FAF6F0]">35.000 canais ao vivo</strong>,
              filmes, séries e todos os campeonatos em servidores H265 — pagando
              apenas <strong className="text-amber-300">R$30/mês</strong>.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Trimestral"
                label="Fazer Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura IPTV Trimestral 90 Dias"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-amber-500/15 pt-6">
              <div className="flex items-center gap-1.5" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1 font-display font-bold text-[#FAF6F0]">
                  4,9/5
                </span>
              </div>
              <span className="hidden h-4 w-px bg-amber-500/25 sm:inline-block" aria-hidden="true" />
              <p className="text-sm text-[#B8A99A]">
                <strong className="text-[#FAF6F0]">
                  Mais de 8.200 assinantes ativos
                </strong>{" "}
                assistindo sem interrupções
              </p>
            </div>
          </div>

          {/* Right 5 columns — Elevated Floating Value Card */}
          <aside className="lg:col-span-5">
            <div className="relative rounded-3xl border border-amber-500/35 bg-[#1C1612]/88 p-7 backdrop-blur-xl shadow-[0_26px_75px_-22px_rgba(249,115,22,0.38)] sm:p-8">
              <div
                className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-to-br from-orange-500/25 via-transparent to-amber-400/20"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#120E0B]">
                  Destaque 90 Dias
                </span>
                <span className="text-xs font-medium text-amber-300">
                  Economize R$15 vs. mensal
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between border-b border-amber-500/15 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8A99A]">
                    Plano Trimestral
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold tracking-tight text-[#FAF6F0]">
                      R$90
                    </span>
                    <span className="text-sm text-[#B8A99A]">/ 90 dias</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-amber-500/25 bg-[#120E0B]/70 px-3.5 py-2 text-right">
                  <p className="text-[11px] uppercase tracking-wider text-[#B8A99A]">
                    Equivale a
                  </p>
                  <p className="font-display text-lg font-bold text-amber-400">
                    R$30/mês
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-3 text-sm">
                {CARD_PERKS.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-[#E5D9CC]">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/20 text-primary">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2.5">
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Plano IPTV Trimestral R$90"
                  label="Garantir 90 Dias por R$90"
                  variant="primary"
                  className="w-full"
                />
                <div className="flex items-center justify-center gap-4 pt-1 text-xs text-[#B8A99A]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="size-3.5 text-amber-400" aria-hidden="true" />
                    Pix, cartão ou boleto
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Tv className="size-3.5 text-amber-400" aria-hidden="true" />
                    Smart TV, Box e Celular
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
