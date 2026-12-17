import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarCheck,
  Film,
  Globe,
  Headphones,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
  Trophy,
  Tv,
  Zap,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE =
  "Benefícios do IPTV Trimestral — 90 Dias em 4K H265 Sem Travar";
const DESCRIPTION =
  "Conheça os diferenciais do IPTV Trimestral: economia de R$5 no ciclo de 3 meses, 35.000+ canais em 4K H265, filmes, séries, futebol e suporte humano diário.";

const BENEFITS = [
  {
    icon: CalendarCheck,
    t: "90 dias sem renovação mensal",
    d: "Você paga R$100 uma única vez (R$33,33/mês) e passa três meses inteiros sem se preocupar com vencimentos ou cortes no fim de semana.",
  },
  {
    icon: Zap,
    t: "Servidores H265 sem travar",
    d: "Codificação moderna HEVC/H265 e rotas otimizadas para o Brasil entregam imagem fluida em 4K, Full HD, HD e SD.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade nacional e internacional organizada por categorias: filmes, notícias, variedades, documentários, infantis e regionais.",
  },
  {
    icon: Film,
    t: "Biblioteca VOD atualizada",
    d: "Filmes em destaque e temporadas completas de séries dubladas e legendadas adicionados continuamente durante o trimestre.",
  },
  {
    icon: Trophy,
    t: "Futebol e esportes completos",
    d: "Brasileirão, Libertadores, Champions League, Premier League, UFC, F1, NBA e canais pay-per-view inclusos na assinatura.",
  },
  {
    icon: MonitorPlay,
    t: "Multiplataforma de verdade",
    d: "Instale em Smart TV Samsung, LG, Roku, Android TV, TV Box, Fire Stick, Android, iPhone, computador e receptores MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Compatibilidade ampla com os melhores players do mercado como IPTV Smarters Pro, TiviMate, XCIPTV e SmartOne.",
  },
  {
    icon: ShieldCheck,
    t: "Sem fidelidade nem letras miúdas",
    d: "Pagamento seguro via Pix, cartão ou boleto sem renovação automática indesejada. Você decide quando renovar.",
  },
  {
    icon: Headphones,
    t: "Suporte humano todos os dias",
    d: "Equipe real no WhatsApp auxiliando na instalação, troca de aparelho e renovação mantendo sua lista de favoritos.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Benefícios",
              item: `${SITE_URL}/beneficios`,
            },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]}
        />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Diferenciais IPTV Trimestral"
          title={
            <>
              Infraestrutura de cinema para{" "}
              <span className="gradient-text">90 dias de tranquilidade</span>
            </>
          }
          description="Mais do que uma lista de canais: estabilidade H265, catálogo atualizado semanalmente, economia real e atendimento humano de ponta a ponta."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40"
            >
              <div className="grid size-11 place-items-center rounded-xl border border-amber-500/25 bg-primary/15 text-amber-400">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#FAF6F0]">
                {t}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8A99A]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 copper-panel rounded-3xl p-10 text-center">
          <Sparkles className="mx-auto size-8 text-amber-400" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold text-[#FAF6F0]">
            Comprove a estabilidade na sua tela hoje mesmo
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#D8C9BA]">
            Peça um teste grátis sem compromisso ou ative agora seu plano IPTV
            Trimestral de 90 dias por R$100.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios IPTV Trimestral"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV Trimestral"
              label="Assinar 90 Dias"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
