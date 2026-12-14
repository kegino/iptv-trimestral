import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-amber-500/20 bg-[#0E0A08]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5 font-display text-xl font-bold text-[#FAF6F0]">
            <img
              src="/logo.webp"
              alt="Logo IPTV Trimestral"
              title="IPTV Trimestral"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>IPTV Trimestral</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8A99A]">
            Especialistas em assinatura IPTV de 90 dias com economia real: mais
            de 35.000 canais ao vivo, filmes, séries e futebol em 4K H265 sem
            travar, com atendimento humano todos os dias no WhatsApp.
          </p>
          <p className="mt-3 text-xs font-medium text-amber-300/90">
            Atendimento oficial: {WHATSAPP_DISPLAY}
          </p>
          <div className="mt-6">
            <WhatsAppButton
              keyword="IPTV Trimestral"
              label="Falar no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
          </div>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Navegação
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#B8A99A]">
            <li>
              <Link to="/planos" className="hover:text-[#FAF6F0] transition-colors">
                Planos IPTV
              </Link>
            </li>
            <li>
              <Link to="/beneficios" className="hover:text-[#FAF6F0] transition-colors">
                Benefícios 4K
              </Link>
            </li>
            <li>
              <Link to="/como-funciona" className="hover:text-[#FAF6F0] transition-colors">
                Como Funciona
              </Link>
            </li>
            <li>
              <Link to="/teste" className="hover:text-[#FAF6F0] transition-colors">
                Teste Grátis
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-[#FAF6F0] transition-colors">
                Blog & Guias
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-[#FAF6F0] transition-colors">
                Perguntas Frequentes
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#B8A99A]">
            <li>
              <Link to="/contato" className="hover:text-[#FAF6F0] transition-colors">
                Contato e Suporte
              </Link>
            </li>
            <li>
              <Link
                to="/politica-de-privacidade"
                className="hover:text-[#FAF6F0] transition-colors"
              >
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link to="/termos-de-uso" className="hover:text-[#FAF6F0] transition-colors">
                Termos de Uso
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-amber-500/12">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-[#9C8D7E] sm:flex-row">
          <p>© {year} IPTV Trimestral. Todos os direitos reservados.</p>
          <p>Plano IPTV 3 meses (90 dias) • 4K H265 • Brasil</p>
        </div>
      </div>
    </footer>
  );
}
