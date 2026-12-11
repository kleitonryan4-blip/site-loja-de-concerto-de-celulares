import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { businessConfig } from "@/config/business";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de privacidade do site da Mario Celulares: quais dados são tratados, como o contato pelo WhatsApp funciona e quais são os direitos do titular.",
  robots: { index: true, follow: true },
};

export default function PrivacidadePage() {
  return (
    <LegalPage title="Política de Privacidade" updatedAt="dezembro de 2026">
      <h2>1. Sobre esta política</h2>
      <p>
        Esta política explica como o site da {businessConfig.name} trata
        informações pessoais quando você navega pelas páginas ou preenche o
        formulário de solicitação de orçamento. Ela foi elaborada conforme a
        Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
      </p>

      <h2>2. Dados que este site coleta</h2>
      <p>O site coleta apenas os dados que você digita voluntariamente no formulário de orçamento:</p>
      <ul>
        <li>Nome;</li>
        <li>Marca e modelo do celular;</li>
        <li>Serviço desejado;</li>
        <li>Descrição do problema;</li>
        <li>Telefone para contato (opcional).</li>
      </ul>
      <p>
        Essas informações são processadas <strong>no seu próprio navegador</strong>.
        O site não possui banco de dados, não cria contas de usuário e não envia
        esses dados para servidores próprios.
      </p>

      <h2>3. Como o contato pelo WhatsApp funciona</h2>
      <p>
        Ao enviar o formulário, o site monta uma mensagem personalizada com os
        dados informados e abre o aplicativo WhatsApp (ou o WhatsApp Web) para
        que <strong>você mesmo envie</strong> a mensagem. Nada é enviado
        automaticamente.
      </p>
      <p>
        Enquanto o número de WhatsApp da loja não estiver configurado, o site
        funciona em modo demonstrativo: a mensagem é exibida na tela para você
        copiar, e nenhuma informação sai do seu dispositivo.
      </p>
      <p>
        Quando você envia uma mensagem pelo WhatsApp, os dados passam a ser
        tratados pela Meta (empresa responsável pelo WhatsApp), conforme a
        política de privacidade dessa plataforma.
      </p>

      <h2>4. Finalidade do tratamento</h2>
      <p>
        Os dados informados são usados exclusivamente para montar a mensagem de
        contato e permitir que o técnico da {businessConfig.name} responda à sua
        solicitação de orçamento, avaliação ou atendimento.
      </p>

      <h2>5. Compartilhamento com terceiros</h2>
      <p>
        Os dados não são vendidos, alugados nem compartilhados para fins de
        publicidade. O único compartilhamento possível acontece com o WhatsApp
        (Meta), quando você decide enviar a mensagem pela plataforma. O site não
        instala rastreadores, pixels de publicidade ou ferramentas de análise de
        comportamento.
      </p>

      <h2>6. Cookies</h2>
      <p>
        Este site não utiliza cookies de publicidade ou de análise. O
        funcionamento básico do site não exige o armazenamento de informações
        pessoais em cookies.
      </p>

      <h2>7. Segurança</h2>
      <p>
        Adotamos boas práticas de segurança, como cabeçalhos de proteção HTTP,
        validação dos dados no navegador e ausência de armazenamento de dados
        sensíveis. Nenhum sistema é 100% livre de riscos, e este site nunca
        solicita senhas de aparelhos, códigos de autenticação ou credenciais de
        contas Apple e Google.
      </p>

      <h2>8. Seus direitos (LGPD)</h2>
      <p>Você pode solicitar, a qualquer momento:</p>
      <ul>
        <li>Confirmação da existência de tratamento dos seus dados;</li>
        <li>Acesso aos dados informados;</li>
        <li>Correção de dados incompletos ou desatualizados;</li>
        <li>Anonimização, bloqueio ou eliminação de dados desnecessários;</li>
        <li>Informações sobre compartilhamento de dados.</li>
      </ul>

      <h2>9. Canal de contato</h2>
      <p>
        Para solicitações relacionadas aos seus dados, entre em contato pelo
        Instagram oficial:{" "}
        <a
          href={businessConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-orange underline-offset-2 hover:underline"
        >
          {businessConfig.instagram}
        </a>
        .
      </p>

      <h2>10. Alterações nesta política</h2>
      <p>
        Esta política pode ser atualizada conforme o site evoluir. A versão
        sempre vigente estará disponível nesta página, com a data da última
        atualização no topo.
      </p>
    </LegalPage>
  );
}
