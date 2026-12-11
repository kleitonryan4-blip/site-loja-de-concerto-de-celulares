# Mario Celulares — Site Institucional

Site profissional, responsivo e animado para a **Mario Celulares**, assistência
técnica de celulares em **Paço do Lumiar – MA**. Projeto em modo demonstração
(pronto para apresentação comercial), construído conforme o briefing do cliente.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Motion** (Framer Motion) para animações
- **Lucide React** para ícones (ícones de marca customizados em `src/components/BrandIcons.tsx`)

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Outros comandos

```bash
npm run build   # gera o build de produção (.next)
npm run start   # inicia o servidor de produção
npm run lint    # verifica o código com ESLint
```

> **Nota:** a pasta do projeto se chama `mario-celulares` porque nomes com
> espaços não são aceitos pelo npm. Rode os comandos de dentro dessa pasta.

## Configuração — dados do negócio

**Todo dado comercial fica em um único arquivo:**
[`src/config/business.ts`](src/config/business.ts). Todos os componentes leem
daqui — não edite dados espalhados pelo código.

Também é possível configurar por variáveis de ambiente (ver [`.env.example`](.env.example)):

- `NEXT_PUBLIC_WHATSAPP_NUMBER` — número no formato `5599999999999` (sobrepõe o arquivo)
- `NEXT_PUBLIC_SITE_URL` — domínio final em produção (usado em SEO/canonical/sitemap)

### Modo demonstração (atual)

Enquanto `whatsapp: ""` e `isDemo: true`:

- O formulário de orçamento **não simula envio**: ele prepara a mensagem,
  mostra o aviso *"Modo demonstração: nada foi enviado"* e oferece o botão
  **Copiar mensagem** + link para o Instagram.
- O botão flutuante de WhatsApp indica "Em configuração" e leva à seção de contato.
- Um aviso no topo do site identifica o protótipo em demonstração.

## Dados pendentes (preenchidos pelo proprietário)

| Campo | Arquivo | Situação atual |
| --- | --- | --- |
| `whatsapp` | `src/config/business.ts` | `""` → modo demo |
| `address` | `src/config/business.ts` | vazio (não inventado) |
| `neighborhood` | `src/config/business.ts` | vazio |
| `openingHours` | `src/config/business.ts` | vazio |
| `googleMapsUrl` | `src/config/business.ts` | vazio |
| `logo` | `src/config/business.ts` | vazio (usado o logotipo tipográfico) |
| `siteUrl` | `src/config/business.ts` | vazio (SEO sem canonical/OG url) |
| `isDemo` | `src/config/business.ts` | `true` → trocar para `false` quando configurado |

Após preencher `whatsapp` (ou definir `NEXT_PUBLIC_WHATSAPP_NUMBER`) e trocar
`isDemo` para `false`, o formulário passa a abrir o WhatsApp com a mensagem
pronta e os avisos de demonstração somem automaticamente.

## Estrutura

```
src/
├── app/                  # páginas (App Router)
│   ├── layout.tsx        # fontes, metadata SEO, MotionProvider
│   ├── page.tsx          # página inicial (todas as seções)
│   ├── privacidade/      # Política de Privacidade (LGPD)
│   ├── termos/           # Termos de Uso
│   ├── robots.ts         # robots.txt
│   └── sitemap.ts        # sitemap.xml
├── components/           # Hero, Services, BudgetForm, Gallery, FAQ, etc.
├── config/business.ts    # ⭐ configuração centralizada do negócio
├── data/                 # serviços (8) e perguntas frequentes
└── lib/                  # helpers de WhatsApp, orçamento e utilitários
public/images/            # fotos de banco de imagens (ilustrativas)
```

## Seções do site

1. Hero com chamada e faixa animada de serviços
2. Diferenciais
3. Serviços (8 cards com pré-seleção no formulário)
4. Formulário de orçamento → mensagem para WhatsApp (ou modo demo)
5. Sobre a Mario Celulares
6. Galeria com lightbox (fotos **ilustrativas**, rotuladas como exemplos)
7. Perguntas frequentes (acordeão)
8. Contato (Instagram, localização, WhatsApp)
9. Rodapé com links legais

## Conteúdo e dados reais usados

- **Instagram:** [@mariocelulares08](https://www.instagram.com/mariocelulares08/)
- **Localização:** Paço do Lumiar – MA (cidade/estado confirmados)
- **Não há dados inventados:** endereço, telefone, horários, avaliações e
  certificações ficam vazios até o proprietário preencher.

## Imagens

Fotos de banco de imagens **Pexels** (livres para uso), baixadas para
`public/images/`. São **exemplos ilustrativos** — a galeria exibe aviso
visível de que as fotos não representam trabalhos reais da loja.

Créditos (ID da foto em pexels.com/photo/):

| Arquivo | Pexels ID |
| --- | --- |
| hero/hero-repair.jpg | 6754839 |
| about/about-technician.jpg | 6755064 |
| about/about-bench.jpg | 31862950 |
| about/about-tools.jpg | 6755049 |
| gallery/gallery-tela.jpg | 11921157 |
| gallery/gallery-bateria.jpg | 31862953 |
| gallery/gallery-placa.jpg | 6755138 |
| gallery/gallery-microsoldagem.jpg | 6755053 |
| gallery/gallery-conector.jpg | 6755075 |
| gallery/gallery-software.jpg | 6755056 |
| gallery/gallery-manutencao.jpg | 14534828 |
| gallery/gallery-diagnostico.jpg | 6755050 |

## Acessibilidade e desempenho

- Respeita `prefers-reduced-motion` (animações desativadas para quem pede)
- Link "Pular para o conteúdo", foco visível e navegação por teclado
- Imagens otimizadas com `next/image` (lazy load + `sizes`)
- Headers de segurança (CSP, X-Frame-Options, etc.) em `next.config.ts`
- Metadata SEO completa: title/description, Open Graph, Twitter Card,
  canonical, `robots.ts` e `sitemap.ts`

## Deploy

Build de produção validado com `npm run build`. Qualquer hospedagem Node
(Vercel, Railway, VPS com PM2, etc.) funciona:

```bash
npm run build
npm run start
```

Lembre-se de definir `NEXT_PUBLIC_SITE_URL` com o domínio final antes de publicar.
