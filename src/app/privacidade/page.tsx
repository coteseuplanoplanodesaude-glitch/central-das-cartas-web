import type { Metadata } from "next";
import Container from "@/components/Container";
import { EMAIL_CONTATO, WHATSAPP_NUMERO, temWhatsApp } from "@/lib/config";
import { VERSAO_POLITICA } from "@/lib/consentimentoLead";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Como a Central das Cartas trata os dados que você envia pelos formulários, pelo chat e pelo WhatsApp.",
  alternates: { canonical: "/privacidade" },
};

/**
 * Política de privacidade (LGPD, art. 9). Descreve só o que o código faz
 * hoje: formulários de comprar, vender e contato; chat; notificações;
 * HubSpot; Google Analytics só depois do aceite; retenção de 24 meses
 * (api/cron/limpeza-lgpd). O nome do encarregado vem de
 * NEXT_PUBLIC_ENCARREGADO_LGPD e depende de confirmação do controlador.
 */
// Encarregado e controlador confirmados pelo fundador em 24/12/2026 (MCC #420, registro 8034507773;
// texto final do controlador no registro 8163478090). CNPJ transcrito do registro, não digitado de memória.
const ENCARREGADO = process.env.NEXT_PUBLIC_ENCARREGADO_LGPD || "Cláudio Márcio Nascimento Moreira";
const CONTROLADOR = process.env.NEXT_PUBLIC_RAZAO_SOCIAL_CENTRAL || "MELHOR CORRETORA DE SEGUROS LTDA (CNPJ 24.345.644/0001-80)";
// A mesma versão que o servidor grava no aceite do formulário.
const VERSAO = VERSAO_POLITICA;

export default function PrivacidadePage() {
  const canal = EMAIL_CONTATO || (temWhatsApp() ? `WhatsApp ${WHATSAPP_NUMERO}` : "nossos canais de contato");
  return (
    <Container>
      <article className="prose prose-slate mx-auto max-w-3xl py-12">
        <h1>Política de privacidade</h1>
        <p className="text-sm text-slate-500">Versão {VERSAO}</p>

        <h2>Quem trata os seus dados</h2>
        <p>
          A controladora dos dados enviados por este site é {CONTROLADOR}. Para qualquer pedido sobre os
          seus dados, fale com a gente em {canal}. O encarregado pelo tratamento de dados é {ENCARREGADO}.
        </p>

        <h2>Quais dados coletamos e para quê</h2>
        <ul>
          <li>
            <strong>Formulários de comprar, vender e contato:</strong> nome, e-mail, telefone, tipo de
            consórcio, a mensagem que você escreve e, ao anunciar uma carta, os dados da carta que você
            informar. Usamos esses dados só para responder ao seu pedido e acompanhar a negociação que
            você solicitou (procedimentos preliminares a um contrato, LGPD art. 7º, V).
          </li>
          <li>
            <strong>Chat do site:</strong> as mensagens que você digita, para gerar a resposta. Não pedimos
            dados pessoais no chat.
          </li>
          <li>
            <strong>WhatsApp:</strong> se você nos chamar pelo botão do site, recebemos seu número, nome de
            perfil e as mensagens da conversa, só para atender o seu pedido. A conversa é tratada pelo WhatsApp
            (Meta) conforme as regras dele, e você pode pedir a exclusão do histórico pelo próprio WhatsApp ou
            pelos nossos canais.
          </li>
          <li>
            <strong>Segurança:</strong> o endereço IP de quem envia um formulário, por pouco tempo, para
            limitar envios automáticos (legítimo interesse, art. 7º, IX).
          </li>
          <li>
            <strong>Medição de audiência:</strong> o Google Analytics só é carregado se você aceitar no aviso
            de cookies. Sem o aceite, nenhum cookie de medição é gravado (consentimento, art. 7º, I).
          </li>
        </ul>

        <h2>Com quem compartilhamos</h2>
        <p>
          Usamos fornecedores que operam os dados em nosso nome, só para as finalidades acima: hospedagem do
          site e banco de dados; envio de e-mail de confirmação e de aviso interno; aviso interno por
          WhatsApp à nossa equipe; organização dos contatos no CRM HubSpot; geração das respostas do chat
          (Anthropic); e, com o seu aceite, Google Analytics. Alguns desses fornecedores podem tratar dados
          fora do Brasil, com as garantias do art. 33 da LGPD. Não vendemos dados.
        </p>

        <h2>Por quanto tempo</h2>
        <p>
          Contatos que não viraram negócio são apagados depois de 24 meses sem atualização. Dados de
          negociações concluídas ficam pelo prazo exigido em lei.
        </p>

        <h2>Seus direitos</h2>
        <p>
          Você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade,
          eliminação, informação sobre compartilhamento e revogação do consentimento (art. 18), pelo canal
          acima. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>

        <h2>Cookies</h2>
        <p>
          O site usa só o necessário para funcionar. Cookies de medição (Google Analytics) dependem do seu
          aceite, e você pode mudar a escolha a qualquer momento pelo link “Preferências de cookies” no
          rodapé.
        </p>
      </article>
    </Container>
  );
}
