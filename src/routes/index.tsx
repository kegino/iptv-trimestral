import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Headphones,
  PiggyBank,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE =
  "IPTV Trimestral — Plano de 90 Dias em 4K Sem Travar | 35.000+ Canais";
const DESCRIPTION =
  "Assine o plano IPTV Trimestral por R$90 (R$30/mês): 90 dias com 35.000+ canais, filmes, séries e futebol em 4K H265 sem travar. Teste grátis pelo WhatsApp.";

const QUARTERLY_HIGHLIGHTS = [
  {
    icon: PiggyBank,
    title: "Economia real de R$15 no trimestre",
    desc: "Em vez de pagar 3× R$35 (R$105), o IPTV 3 meses sai por R$90 — apenas R$30/mês sem mexer na qualidade.",
  },
  {
    icon: Trophy,
    title: "Campeonatos e séries sem cortes",
    desc: "Noventa dias cobrem mata-matas inteiros de Libertadores, Champions, Brasileirão e temporadas completas de séries.",
  },
  {
    icon: Zap,
    title: "Servidores 4K H265 de baixa latência",
    desc: "Transmissão limpa em 4K, Full HD, HD e SD com rotas brasileiras preparadas para grandes picos de audiência.",
  },
  {
    icon: Headphones,
    title: "Suporte prioritário todo o ciclo",
    desc: "Atendimento humano diário no WhatsApp para instalar em Smart TV, TV Box, celular ou renovar sem perder favoritos.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Valide grátis ou escolha 90 dias",
    desc: "Peça um teste grátis no WhatsApp para comprovar o 4K sem travar ou selecione direto o plano IPTV Trimestral de R$90.",
  },
  {
    n: "02",
    title: "Ative por Pix, cartão ou boleto",
    desc: "Conclua o pagamento no link oficial com segurança e receba seu login e tutorial ilustrado em poucos minutos.",
  },
  {
    n: "03",
    title: "Curta 3 meses sem preocupação",
    desc: "Conecte via M3U, MAG, HLS, MPEGTS ou RTMP no seu aparelho favorito e aproveite 35.000+ canais por 90 dias.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      {
        rel: "preload",
        as: "image",
        href: heroBg,
        fetchpriority: "high",
      } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV Trimestral — Assinatura 90 Dias em 4K",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "IPTV Trimestral" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "8215",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV Trimestral — Plano ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos e guias do IPTV Trimestral",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* 2-Column Editorial Feature Highlight + 4-Item Compact Grid */}
      <section className="py-20 sm:py-28 border-t border-amber-500/15">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Editorial Left Column */}
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Por que 90 dias"
                title={
                  <>
                    O ciclo inteligente que{" "}
                    <span className="gradient-text">supera o mensal</span>
                  </>
                }
                description="Quem renova todo mês paga mais caro e sempre corre o risco de ver o sinal expirar na noite do jogo decisivo. A assinatura IPTV 90 dias resolve os dois problemas de uma vez."
                center={false}
              />

              {/* Compact Monthly vs Trimestral comparison callout */}
              <div className="mt-8 rounded-2xl border border-amber-500/25 bg-[#1C1612] p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                  <CalendarCheck className="size-4 text-primary" aria-hidden="true" />
                  <span>Comparativo direto de 3 meses</span>
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-amber-500/12 pb-3 text-[#B8A99A]">
                    <span>3× Plano Mensal avulso</span>
                    <span className="line-through">R$105 (R$35/mês)</span>
                  </div>
                  <div className="flex items-center justify-between font-semibold text-[#FAF6F0]">
                    <span>Plano IPTV Trimestral (90 dias)</span>
                    <span className="font-display text-lg text-amber-400">
                      R$90 (R$30/mês)
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#B8A99A]">
                  Zero fidelidade, ativação única e mesma lista de 35.000+ canais
                  em 4K, Full HD, HD e SD durante todo o trimestre.
                </p>
              </div>

              <div className="mt-6">
                <Link
                  to="/beneficios"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Conhecer todos os recursos técnicos{" "}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* 4-Item Compact Grid Right Column */}
            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {QUARTERLY_HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                <article
                  key={title}
                  className="glass-card group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40"
                >
                  <div className="grid size-12 place-items-center rounded-2xl border border-amber-500/25 bg-gradient-to-br from-orange-500/20 to-amber-400/10 text-amber-400 transition-transform group-hover:scale-105">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#FAF6F0]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B8A99A]">
                    {desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="planos" className="py-20 sm:py-28 border-t border-amber-500/15">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV Trimestral"
            title={
              <>
                Escolha o período ideal com{" "}
                <span className="gradient-text">preço transparente</span>
              </>
            }
            description="Todos os planos entregam o mesmo catálogo completo de 35.000+ canais em 4K H265. Nosso destaque de 90 dias combina economia imediata e liberdade total."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:underline"
            >
              Comparar todos os detalhes dos planos{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Numbered Stepper with Oversized Amber Outline Numbers & Left Copper Accent Borders */}
      <section className="py-20 sm:py-28 border-t border-amber-500/15">
        <div className="container-page">
          <SectionHeading
            eyebrow="Como funciona"
            title="Do primeiro clique aos 90 dias em 4K"
            description="Sem técnico em casa, sem equipamento alugado e sem burocracia: você ativa no seu aparelho em poucos minutos."
          />

          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {STEPS.map((s) => (
              <li
                key={s.n}
                className="relative rounded-2xl border border-amber-500/15 border-l-2 border-l-primary bg-[#19130F] p-7 transition-colors hover:border-amber-500/35"
              >
                <span
                  className="block font-display text-6xl font-bold leading-none tracking-tighter amber-outline-num"
                  aria-hidden="true"
                >
                  {s.n}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#FAF6F0]">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8A99A]">
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:underline"
            >
              Ver passo a passo detalhado de instalação{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Warm Copper Gradient CTA Panel */}
      <section className="py-20 sm:py-24 border-t border-amber-500/15">
        <div className="container-page">
          <div className="copper-panel relative overflow-hidden rounded-3xl px-7 py-12 sm:px-14 sm:py-16">
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-[#120E0B]/60 px-3.5 py-1 text-xs font-semibold text-amber-300">
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  <span>Teste antes de assinar • Sem cartão</span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold text-[#FAF6F0] sm:text-5xl">
                  Experimente o 4K agora e garanta seu{" "}
                  <span className="gradient-text">plano de 90 dias</span>
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E2D3C4]">
                  Solicite o teste grátis no WhatsApp, confira a fluidez dos
                  canais esportivos e filmes na sua TV e ative o IPTV Trimestral
                  por R$90 quando estiver 100% convencido.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                <WhatsAppButton
                  keyword="Teste Grátis IPTV Trimestral"
                  label="Solicitar Teste Grátis"
                  variant="whatsapp"
                  size="lg"
                  className="w-full lg:w-72"
                />
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Assinar IPTV Trimestral R$90"
                  label="Assinar 90 Dias — R$90"
                  variant="primary"
                  size="lg"
                  className="w-full lg:w-72"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 sm:py-28 border-t border-amber-500/15">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="Tudo sobre o plano IPTV Trimestral"
            description="Respostas objetivas sobre preço, economia de 90 dias, compatibilidade de dispositivos e renovação."
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#B8A99A]">
              Quer tirar outra dúvida?{" "}
              <Link to="/faq" className="text-amber-400 hover:underline">
                Veja o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="text-amber-400 hover:underline">
                fale com nossa equipe
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Blog Strip */}
      <section className="py-20 sm:py-24 border-t border-amber-500/15">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Guias IPTV Trimestral"
              title="Conteúdo prático para economizar e assistir melhor"
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:underline shrink-0"
            >
              Ver todos os artigos{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group glass-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/45"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#18120E]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#FAF6F0] group-hover:text-amber-300 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#B8A99A] line-clamp-2 flex-1">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-[#9C8D7E]">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3" aria-hidden="true" />{" "}
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
