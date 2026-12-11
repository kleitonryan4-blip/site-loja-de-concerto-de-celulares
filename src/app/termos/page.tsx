import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { businessConfig } from "@/config/business";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Termos de uso do site da Mario Celulares: finalidade informativa, funcionamento do orçamento, responsabilidades e regras de utilização.",
  robots: { index: true, follow: true },
};

export default function TermosPage() {
  return (
    <LegalPage title="Termos de Uso" updatedAt="dezembro de 2026">
      <h2>1. Aceitação dos termos</h2>
      <p>
        Ao navegar neste site, você concorda com estes Termos de Uso. Caso não
        concorde, pedimos que interrompa a utilização da página.
      </p>

      <h2>2. Finalidade do site</h2>
      <p>
        O site da {businessConfig.name} tem caráter informativo e comercial:
        apresenta os serviços de assistência técnica, mostra como entrar em
        contato e facilita a montagem de uma mensagem de solicitação de
        orçamento.
      </p>

      <h2>3. Serviços e orçamentos</h2>
      <p>
        Nenhum serviço, orçamento, prazo ou valor é confirmado automaticamente
        pelo site. A mensagem preparada pelo formulário apenas inicia o
        contato: a avaliação do aparelho, a disponibilidade da peça, o preço e o
        prazo são definidos <strong>diretamente pelo técnico</strong> após o
        atendimento.
      </p>
      <p>
        A compatibilidade de peças e a viabilidade de cada reparo dependem do
        modelo, do estado do aparelho e da disponibilidade de componentes.
      </p>

      <h2>4. Demonstração</h2>
      <p>
        Enquanto os dados de contato da loja (WhatsApp, endereço e horários)
        não forem informados, o site pode ser apresentado em modo
        demonstração, com identificação visível. Nesse estado, o formulário
        apenas exibe a mensagem pronta para cópia, sem simular o envio de
        solicitações.
      </p>

      <h2>5. Uso adequado</h2>
      <p>O visitante se compromete a:</p>
      <ul>
        <li>Utilizar o site para fins lícitos;</li>
        <li>Não tentar invadir, sobrecarregar ou comprometer a segurança do site;</li>
        <li>Não inserir conteúdo ofensivo, ilícito ou enganoso nos formulários;</li>
        <li>Não se passar por terceiros ao solicitar um atendimento.</li>
      </ul>

      <h2>6. Propriedade intelectual</h2>
      <p>
        O nome {businessConfig.name}, a identidade visual e os textos deste site
        são de uso próprio da loja. As fotografias e imagens com marcação de
        exemplo são ilustrativas, obtidas sob licença livre, e não representam
        trabalhos realizados.
      </p>

      <h2>7. Links externos</h2>
      <p>
        O site direciona para páginas de terceiros (Instagram e, quando
        configurado, WhatsApp). A navegação nessas plataformas está sujeita aos
        termos e políticas de privacidade de seus respectivos responsáveis.
      </p>

      <h2>8. Responsabilidade</h2>
      <p>
        O conteúdo é apresentado de boa-fé e pode conter erros ou informações
        desatualizadas. O site não se responsabiliza por decisões tomadas
        exclusivamente com base no conteúdo informativo, tampouco por
        indisponibilidades temporárias de terceiros (Instagram, WhatsApp,
        hospedagem).
      </p>

      <h2>9. Alterações</h2>
      <p>
        Estes termos podem ser atualizados a qualquer momento. A versão vigente
        estará sempre disponível nesta página, com a data da última atualização
        no topo.
      </p>

      <h2>10. Contato</h2>
      <p>
        Dúvidas sobre estes termos podem ser enviadas pelo Instagram oficial:{" "}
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
    </LegalPage>
  );
}
