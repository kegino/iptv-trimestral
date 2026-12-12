import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — IPTV Trimestral";
const DESCRIPTION =
  "Política de Privacidade do IPTV Trimestral: saiba como protegemos e tratamos seus dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/politica-de-privacidade",
    }),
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
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Política de Privacidade" },
          ]}
        />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#FAF6F0] sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-[#9C8D7E]">
          Última atualização: 22 de abril de 2026
        </p>

        <div className="mt-8 space-y-6 text-[#CFC0B1] leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              1. Dados coletados
            </h2>
            <p className="mt-2">
              O IPTV Trimestral coleta apenas as informações estritamente
              necessárias para ativação, suporte e renovação da sua assinatura:
              nome, contato de WhatsApp, e-mail (quando fornecido) e confirmação
              de pagamento emitida pelo gateway oficial. Dados completos de
              cartão de crédito jamais são armazenados em nossos servidores.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              2. Finalidade do tratamento
            </h2>
            <p className="mt-2">
              As informações são usadas exclusivamente para enviar suas
              credenciais de acesso, orientar a instalação nos seus dispositivos,
              avisar sobre vencimentos de ciclo e prestar atendimento técnico.
              Não vendemos, alugamos nem compartilhamos dados de clientes com
              terceiros para fins publicitários.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              3. Cookies e métricas
            </h2>
            <p className="mt-2">
              Utilizamos cookies essenciais para desempenho e navegação do site,
              bem como estatísticas agregadas e anônimas de visitação para
              aprimorar nossos conteúdos e páginas.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              4. Direitos do titular (LGPD)
            </h2>
            <p className="mt-2">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº
              13.709/2018), você pode solicitar a consulta, correção ou exclusão
              dos seus dados pessoais a qualquer momento através do nosso canal
              oficial de suporte.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              5. Canal de contato
            </h2>
            <p className="mt-2">
              Para solicitações relacionadas à privacidade ou proteção de dados,
              entre em contato pelo WhatsApp oficial {WHATSAPP_DISPLAY}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
