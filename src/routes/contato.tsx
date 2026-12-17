import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV Trimestral — Suporte Humano no WhatsApp";
const DESCRIPTION =
  "Fale com a equipe IPTV Trimestral pelo WhatsApp. Atendimento humano todos os dias para teste grátis, assinatura 90 dias, renovação e suporte técnico.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV Trimestral",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Contato" }]}
        />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Fale direto com o{" "}
              <span className="gradient-text">suporte IPTV Trimestral</span>
            </>
          }
          description="Atendimento humano todos os dias pelo WhatsApp — sem robôs travados. Escolha o assunto abaixo para iniciar sua conversa."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Assinatura e Teste Grátis",
              d: "Quer testar o 4K antes ou contratar o plano de 90 dias por R$100? Liberamos na hora.",
              k: "Assinatura e Teste IPTV Trimestral",
            },
            {
              icon: Clock,
              t: "Renovação de 90 Dias",
              d: "Seu trimestre está terminando? Renove no mesmo login sem perder favoritos nem organização.",
              k: "Renovação IPTV Trimestral",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Precisa configurar Smart TV, TV Box, Fire Stick ou celular? Orientamos passo a passo.",
              k: "Suporte Técnico IPTV Trimestral",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article
              key={t}
              className="glass-card rounded-2xl p-7 flex flex-col hover:border-amber-500/40 transition-colors"
            >
              <div className="grid size-11 place-items-center rounded-xl border border-amber-500/25 bg-primary/15 text-amber-400">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#FAF6F0]">
                {t}
              </h2>
              <p className="mt-2 text-sm text-[#B8A99A] flex-1 leading-relaxed">
                {d}
              </p>
              <div className="mt-6">
                <WhatsAppButton
                  keyword={k}
                  label="Abrir WhatsApp"
                  variant="whatsapp"
                  size="sm"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 copper-panel rounded-3xl p-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Canal oficial • Atendimento diário
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-[#FAF6F0] sm:text-3xl">
            WhatsApp: {WHATSAPP_DISPLAY}
          </p>
        </div>
      </section>
    </div>
  );
}
