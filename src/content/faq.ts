export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que está incluído no plano IPTV Trimestral de R$100?",
    a: "O plano IPTV Trimestral libera 90 dias corridos de acesso ao catálogo completo com mais de 35.000 canais ao vivo, filmes, séries dubladas e legendadas, futebol, esportes, desenhos e opção Adulto (+18) em 4K, Full HD, HD e SD — saindo por apenas R$ 33,33 por mês.",
  },
  {
    q: "Quanto eu economizo escolhendo o IPTV 3 meses em vez do mensal?",
    a: "Enquanto três ciclos mensais avulsos custam R$105 (3 × R$35), a assinatura IPTV 90 dias custa R$100 à vista. Você economiza R$15 no trimestre, evita renovações mensais repetitivas e mantém sua grade intacta durante campeonatos e temporadas inteiras.",
  },
  {
    q: "O IPTV Trimestral trava nos jogos de futebol ou horários de pico?",
    a: "Não. Nossa infraestrutura combina compressão H265 (HEVC), servidores balanceados e rotas brasileiras de baixa latência, mantendo transmissões 4K e Full HD estáveis mesmo em clássicos de Brasileirão, Libertadores e Champions League.",
  },
  {
    q: "Posso fazer um teste grátis antes de assinar os 90 dias?",
    a: "Sim. Antes de investir no plano trimestral ou em qualquer outro ciclo, você solicita um teste grátis pelo WhatsApp para comprovar a qualidade 4K, a organização da grade e a velocidade de troca de canais na sua própria TV.",
  },
  {
    q: "Em quais aparelhos o IPTV Trimestral funciona?",
    a: "Funciona em Smart TVs Samsung (Tizen), LG (webOS), Android TV, Google TV, Roku, TV Box, Amazon Fire Stick, celulares Android, iPhone, iPad, computadores e receptores MAG, com suporte total a M3U, HLS, MPEGTS e RTMP.",
  },
  {
    q: "O plano de 3 meses tem fidelidade ou renovação automática no cartão?",
    a: "Não existe fidelidade nem cobrança recorrente escondida. Você paga uma única vez pelos 90 dias via Pix, cartão ou boleto no link oficial e, ao final do trimestre, decide livremente se deseja renovar mantendo todos os seus favoritos.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Como funciona a renovação após os 90 dias do IPTV Trimestral?",
    a: "Quando faltar poucos dias para completar os 3 meses, basta chamar nossa equipe no WhatsApp. Renovamos diretamente sobre o seu mesmo login, preservando lista de favoritos, histórico de filmes e organização do aplicativo.",
  },
  {
    q: "Qual a velocidade de internet ideal para rodar IPTV Trimestral em 4K?",
    a: "Recomendamos pelo menos 15 Mbps estáveis para canais Full HD e 30 Mbps para transmissões em 4K H265. Usar cabo de rede Ethernet ou Wi-Fi 5 GHz garante resposta imediata e zero quedas.",
  },
  {
    q: "Em quantas telas simultâneas posso usar minha assinatura IPTV 90 dias?",
    a: "A assinatura padrão inclui 1 conexão simultânea ativa, podendo ser instalada em vários aparelhos para uso alternado. Se quiser assistir em duas ou mais telas ao mesmo tempo, basta solicitar pontos extras no WhatsApp.",
  },
  {
    q: "Como recebo suporte caso precise configurar outro aparelho durante o trimestre?",
    a: "Nosso suporte humano atende todos os dias no WhatsApp, inclusive finais de semana e feriados. Ajudamos desde a instalação inicial do player até migrações para uma TV nova ou ajustes de protocolo.",
  },
];
