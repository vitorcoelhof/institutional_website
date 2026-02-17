# Site Institucional — Empreendimentos

Site institucional moderno para empresa de empreendimentos imobiliários, desenvolvido com Next.js 14, Tailwind CSS e TypeScript.

---

## Visão Geral

O projeto apresenta a empresa, seus empreendimentos e canais de contato em um layout clean e profissional, inspirado no estilo do site [rvj.com.br](https://www.rvj.com.br/).

**Páginas:**
- **Home** — Hero, destaques de empreendimentos, resumo da empresa e CTA
- **Empresa** — História, timeline, missão/visão/valores e números
- **Empreendimentos** — Grid com filtros por status e seção "Saiba mais" expansível
- **Contato** — Formulário, informações e mapa

**Funcionalidades globais:**
- Header responsivo com menu hamburger no mobile
- Botão flutuante do WhatsApp em todas as páginas
- Ícone do Instagram no header
- Footer com links de navegação e informações de contato

---

## Stack

| Tecnologia | Versão | Uso |
|---|---|---|
| [Next.js](https://nextjs.org/) | 14 | Framework React com App Router |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Tipagem estática |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Estilização utilitária |
| [Lucide React](https://lucide.dev/) | 0.400 | Ícones |
| [Framer Motion](https://www.framer.com/motion/) | 11 | Animações (disponível para uso) |

---

## Estrutura de Arquivos

```
site_institucional/
├── .planning/
│   └── PLANO.md                    # Planejamento completo do projeto
├── public/
│   └── images/                     # Imagens estáticas (adicionar aqui)
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Layout global (Header + Footer + WhatsApp)
│   │   ├── page.tsx                # Página Home
│   │   ├── empresa/
│   │   │   └── page.tsx            # Página Empresa
│   │   ├── empreendimentos/
│   │   │   └── page.tsx            # Página Empreendimentos
│   │   └── contato/
│   │       └── page.tsx            # Página Contato
│   ├── components/
│   │   ├── Header.tsx              # Navbar com menu responsivo e Instagram
│   │   ├── Footer.tsx              # Rodapé com links e contato
│   │   ├── WhatsAppButton.tsx      # Botão flutuante WhatsApp
│   │   ├── HeroSection.tsx         # Seção hero reutilizável
│   │   ├── SectionTitle.tsx        # Título de seção padronizado
│   │   ├── EmpreendimentoCard.tsx  # Card de empreendimento
│   │   ├── EmpreendimentoDetails.tsx # Detalhe expansível (galeria, ficha, mapa)
│   │   └── ContactForm.tsx         # Formulário de contato com validação
│   ├── data/
│   │   └── empreendimentos.ts      # Dados mock dos empreendimentos
│   └── styles/
│       └── globals.css             # Estilos globais + Tailwind
├── tailwind.config.ts              # Paleta de cores e configurações
├── next.config.js                  # Configuração Next.js
├── tsconfig.json
└── package.json
```

---

## Instalação e Uso

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Rodando localmente

```bash
# 1. Clone o repositório
git clone https://github.com/vitorcoelhof/institutional_website.git
cd institutional_website

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Build para produção

```bash
npm run build
npm start
```

---

## Paleta de Cores

Definida em `tailwind.config.ts` e facilmente alterável:

| Token | Cor | Hex | Uso |
|---|---|---|---|
| `primary` | Azul escuro | `#1a2b4a` | Header, textos principais |
| `primary-hover` | Azul médio | `#2d4a7a` | Hover states |
| `secondary` | Dourado | `#c8a45c` | Destaques, botões, ícones |
| `secondary-hover` | Dourado escuro | `#b8943c` | Hover dos botões |
| `background-muted` | Cinza claro | `#f5f5f5` | Fundos de seção |
| `foreground-muted` | Cinza | `#666666` | Textos secundários |

---

## Personalização

### 1. Nome e logo da empresa

Edite `src/components/Header.tsx` e `src/components/Footer.tsx`, substituindo o texto e o ícone pelo logo real da empresa.

### 2. Número do WhatsApp

Substitua `NUMERO` pelo número real (formato internacional sem `+` nem espaços, ex: `5511999999999`) em:

- `src/components/WhatsAppButton.tsx` — linha 2
- `src/components/EmpreendimentoDetails.tsx` — botão de interesse

### 3. Instagram

Atualize o link em `src/components/Header.tsx`:

```tsx
href="https://www.instagram.com/SEU_PERFIL"
```

### 4. Empreendimentos

Edite `src/data/empreendimentos.ts` para adicionar, remover ou atualizar os empreendimentos. Cada item segue a interface `Empreendimento`:

```ts
{
  id: string               // Slug único (usado no anchor link)
  nome: string
  localizacao: string
  status: 'Em obras' | 'Entregue' | 'Lançamento'
  descricao: string        // Resumo exibido no card
  descricaoCompleta: string // Texto no "Saiba mais"
  imagem: string           // URL da imagem principal
  galeria: string[]        // URLs das fotos (mínimo 1)
  tipologias: string[]     // Ex: ['2 quartos (68m²)', '3 quartos (92m²)']
  fichaTecnica: { label: string; valor: string }[]
  mapaUrl: string          // URL embed do Google Maps
  destaque: boolean        // true = aparece na Home
}
```

### 5. Informações de contato (Footer e página Contato)

Atualize endereço, telefone e email em:
- `src/components/Footer.tsx`
- `src/app/contato/page.tsx`

### 6. Formulário de contato

O formulário em `src/components/ContactForm.tsx` atualmente faz apenas validação client-side. Para enviar emails de verdade, integre com um dos serviços abaixo:

- **[Resend](https://resend.com/)** — recomendado para Next.js
- **[Formspree](https://formspree.io/)** — solução sem backend
- **[EmailJS](https://www.emailjs.com/)** — direto do client-side

---

## Deploy

### Vercel (recomendado)

1. Importe o repositório no [Vercel](https://vercel.com/)
2. As configurações são detectadas automaticamente (Next.js)
3. Clique em **Deploy**

### Outras opções
- **Netlify** — suporte a Next.js via plugin
- **Railway / Render** — para deploy com servidor Node.js

---

## Roadmap

- [ ] Integrar formulário de contato com serviço de email
- [ ] Substituir dados mock por CMS (Sanity ou Contentful)
- [ ] Adicionar imagens reais dos empreendimentos
- [ ] Configurar domínio personalizado no Vercel
- [ ] Adicionar animações com Framer Motion
- [ ] Implementar SEO avançado (sitemap, robots.txt)
- [ ] Adicionar Google Analytics

---

## Licença

Projeto privado — todos os direitos reservados.
