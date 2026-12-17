import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV Trimestral — Experimente em 4K Sem Cartão";
const DESCRIPTION =
  "Solicite agora seu teste grátis do IPTV Trimestral pelo WhatsApp e avalie os 35.000+ canais, filmes, séries e futebol em 4K H265 antes de assinar os 90 dias.";

const INCLUDES = [
  "Liberação rápida direto no WhatsApp",
  "Acesso ao catálogo completo de 35.000+ canais",
  "Filmes e séries dublados e legendados em 4K H265",
  "Canais de futebol, UFC, F1 e pay-per-view ao vivo",
  "Compatível com Smart TV, TV Box, Fire Stick e celular",
  "Zero cadastro de cartão de crédito e zero compromisso",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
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
              name: "Teste Grátis",
              item: `${SITE_URL}/teste`,
            },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]}
        />
      </div>
      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Teste Grátis IPTV Trimestral"
              title={
                <>
                  Teste na sua TV{" "}
                  <span className="gradient-text">antes de assinar 90 dias</span>
                </>
              }
              description="Confirme na prática a estabilidade dos nossos servidores H265, a qualidade 4K e a organização da grade antes de investir R$100 no plano trimestral."
              center={false}
            />
            <ul className="mt-8 space-y-3">
              {INCLUDES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[#D4C5B6]"
                >
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Trimestral"
                label="Solicitar Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinar IPTV Trimestral 90 Dias"
                label="Assinar Agora — R$100"
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 copper-panel rounded-3xl p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              Liberação imediata
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#FAF6F0] sm:text-3xl">
              3 passos rápidos para testar
            </h2>
            <ol className="mt-6 space-y-5 text-sm text-[#D8C9BA]">
              <li className="border-l-2 border-primary pl-4">
                <strong className="block font-display text-base text-[#FAF6F0]">
                  1. Chame no WhatsApp
                </strong>
                Clique em "Solicitar Teste Grátis" e informe qual aparelho você
                usa (Smart TV, TV Box, Fire Stick ou celular).
              </li>
              <li className="border-l-2 border-primary pl-4">
                <strong className="block font-display text-base text-[#FAF6F0]">
                  2. Receba o acesso temporário
                </strong>
                Nosso atendente envia o aplicativo ideal e suas credenciais de
                avaliação em poucos minutos.
              </li>
              <li className="border-l-2 border-primary pl-4">
                <strong className="block font-display text-base text-[#FAF6F0]">
                  3. Aprove e garanta 90 dias
                </strong>
                Gostou da fluidez em 4K? Ative seu plano IPTV Trimestral no
                mesmo app sem precisar reconfigurar nada.
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
