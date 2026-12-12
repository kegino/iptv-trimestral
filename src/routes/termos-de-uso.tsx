import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV Trimestral";
const DESCRIPTION =
  "Termos de Uso do serviço IPTV Trimestral: regras de contratação, vigência dos planos de 30 a 365 dias, renovação e suporte técnico.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/termos-de-uso",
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
              name: "Termos de Uso",
              item: `${SITE_URL}/termos-de-uso`,
            },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]}
        />
      </div>
      <article className="container-page pb-20 mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-[#FAF6F0] sm:text-5xl">
          Termos de Uso
        </h1>
        <p className="mt-4 text-sm text-[#9C8D7E]">
          Última atualização: 22 de abril de 2026
        </p>

        <div className="mt-8 space-y-6 text-[#CFC0B1] leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              1. Aceitação das condições
            </h2>
            <p className="mt-2">
              Ao solicitar um teste ou contratar qualquer plano do IPTV
              Trimestral (mensal, trimestral de 90 dias, semestral ou anual), o
              usuário declara estar ciente e de acordo com estes Termos de Uso e
              com a nossa Política de Privacidade.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              2. Objeto do serviço
            </h2>
            <p className="mt-2">
              O IPTV Trimestral fornece credenciais de acesso a listas de
              streaming compatíveis com M3U, MAG, HLS, MPEGTS e RTMP, válidas
              durante exatamente o ciclo contratado.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              3. Uso individual e conexões
            </h2>
            <p className="mt-2">
              As credenciais são pessoais e intransferíveis. O plano padrão
              contempla 1 conexão simultânea ativa; o compartilhamento indevido
              simultâneo pode gerar bloqueio temporário de segurança, podendo o
              assinante contratar pontos adicionais a qualquer momento.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              4. Pagamento, teste e renovação
            </h2>
            <p className="mt-2">
              Disponibilizamos teste gratuito antes da compra para avaliação
              prévia de compatibilidade e qualidade. Não há cobrança recorrente
              automática: ao fim dos 90 dias (ou do ciclo contratado), o cliente
              escolhe livremente se deseja renovar.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              5. Suporte técnico
            </h2>
            <p className="mt-2">
              O atendimento humano funciona diariamente via WhatsApp para
              auxiliar na configuração de players, ajustes de conexão e dúvidas
              sobre a assinatura.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-bold text-[#FAF6F0]">
              6. Atualizações deste termo
            </h2>
            <p className="mt-2">
              Estes Termos de Uso podem ser atualizados periodicamente para
              refletir melhorias técnicas ou adequações legais, vigorando a
              partir de sua publicação nesta página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
