import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE =
  "Planos IPTV Trimestral — 3 Meses por R$100 (R$33,33/mês) e Mais Opções";
const DESCRIPTION =
  "Confira os planos do IPTV Trimestral: Mensal R$35, Trimestral R$100 (90 dias), Semestral R$170 e Anual R$300. 35.000+ canais em 4K H265 sem travar.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV Trimestral",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV Trimestral — Plano ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos e Preços"
          title={
            <>
              Escolha seu ciclo de acesso com{" "}
              <span className="gradient-text">economia de verdade</span>
            </>
          }
          description="Todos os planos liberam a mesma grade completa de 35.000+ canais em 4K H265, filmes, séries e futebol. O plano IPTV Trimestral de R$100 é o favorito de quem quer 90 dias sem preocupação."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-16 copper-panel rounded-3xl p-8 sm:p-12 text-center">
          <h2 className="font-display text-2xl font-bold text-[#FAF6F0] sm:text-3xl">
            Quer testar antes de fechar os 90 dias?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#D8C9BA]">
            Chame no WhatsApp para liberar um teste gratuito na sua Smart TV, TV
            Box ou celular, ou siga direto para ativar seu plano agora mesmo.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos IPTV Trimestral"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar Plano IPTV Trimestral"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
