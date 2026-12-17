import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE =
  "Como Funciona o IPTV Trimestral — Ativação em Minutos Passo a Passo";
const DESCRIPTION =
  "Veja como funciona o IPTV Trimestral: solicite teste grátis ou escolha o plano de 90 dias, pague via Pix ou cartão, instale o app e assista em 4K.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou peça teste",
    d: "Você pode começar validando o sinal com um teste grátis no WhatsApp ou contratar direto o plano IPTV Trimestral de R$100 (90 dias).",
  },
  {
    n: "02",
    t: "Pagamento rápido e seguro",
    d: "Finalize pelo link oficial usando Pix (confirmação imediata), cartão de crédito ou boleto bancário — sem fidelidade nem cobrança recorrente.",
  },
  {
    n: "03",
    t: "Receba login e guia ilustrado",
    d: "Em poucos minutos nosso time envia usuário, senha, URL M3U/Xtream e o passo a passo exato para o modelo do seu aparelho.",
  },
  {
    n: "04",
    t: "Instale o aplicativo compatível",
    d: "Baixe o player ideal na loja da sua Smart TV (Samsung, LG, Roku, Android TV), TV Box, Fire Stick, celular Android ou iPhone.",
  },
  {
    n: "05",
    t: "Carregue os 35.000+ canais",
    d: "Informe os dados recebidos no player compatível com M3U, MAG, HLS, MPEGTS ou RTMP e aguarde poucos segundos para carregar toda a grade.",
  },
  {
    n: "06",
    t: "Aproveite 90 dias com suporte",
    d: "Assista em 4K H265 durante todo o trimestre com suporte humano no WhatsApp e renovação simples no mesmo login mantendo favoritos.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/como-funciona",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar e configurar o IPTV Trimestral",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
          })),
        }),
      },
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
              name: "Como Funciona",
              item: `${SITE_URL}/como-funciona`,
            },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]}
        />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Passo a passo"
          title={
            <>
              Instalação simples e{" "}
              <span className="gradient-text">ativação em minutos</span>
            </>
          }
          description="Você não precisa de antena, cabeamento novo nem técnico em casa. Veja como começar seus 90 dias de IPTV em 4K."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="rounded-2xl border border-amber-500/18 border-l-2 border-l-primary bg-[#19130F] p-7 transition-colors hover:border-amber-500/40"
            >
              <span className="block font-display text-5xl font-bold leading-none amber-outline-num">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#FAF6F0]">
                {s.t}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B8A99A]">
                {s.d}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Como Funciona IPTV Trimestral"
            label="Fazer Teste Grátis"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Ativação Plano IPTV Trimestral"
            label="Assinar 90 Dias Agora"
            variant="primary"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
