# Plano: Site Institucional para Empreendimentos

## Contexto
Criar um site institucional para uma empresa de empreendimentos imobiliários, inspirado no estilo do site [rvj.com.br](https://www.rvj.com.br/). O site deve apresentar a empresa e seus empreendimentos com design moderno e clean. Todo o código ficará em `site_institucional/`.

## Stack Tecnológica
- **Next.js 14** (App Router) — framework React com SSR/SSG
- **Tailwind CSS** — estilização utilitária para design clean
- **TypeScript** — tipagem segura
- **Framer Motion** — animações suaves (transições entre seções)

## Paleta de Cores (inspirada no RVJ)
- **Primária**: Azul escuro `#1a2b4a` (confiança, seriedade)
- **Secundária**: Dourado/Amber `#c8a45c` (sofisticação)
- **Fundo**: Branco `#ffffff` e Cinza claro `#f5f5f5`
- **Texto**: Cinza escuro `#333333`
- **Accent hover**: Azul médio `#2d4a7a`

## Estrutura de Páginas

### 1. Home (`/`)
- **Hero Section**: Imagem grande do empreendimento principal com texto overlay e CTA
- **Seção Destaques**: Cards dos principais empreendimentos (grid 3 colunas)
- **Seção Sobre Resumida**: Breve texto + foto da empresa com link para "Conheça nossa história"
- **CTA Final**: Banner com chamada para contato

### 2. Empresa (`/empresa`)
- **Hero com imagem** da empresa/equipe
- **Timeline/História**: Seção com marcos da empresa em formato visual
- **Missão, Visão e Valores**: Grid com ícones
- **Números da empresa**: Contador (anos de mercado, empreendimentos entregues, etc.)

### 3. Empreendimentos (`/empreendimentos`)
- **Grid de Cards**: Cada empreendimento com imagem, nome, localização e status (em obra/entregue)
- **"Saiba mais"**: Ao clicar, scroll suave para seção expandida abaixo do card com:
  - Galeria de imagens
  - Descrição detalhada
  - Plantas/tipologias
  - Localização (mapa embed)
  - Ficha técnica

### 4. Contato (`/contato`)
- **Formulário**: Nome, email, telefone, mensagem
- **Informações de contato**: Endereço, telefone, email
- **Mapa embed** (Google Maps)
- **Links para redes sociais**

### Componentes Globais (todas as páginas)
- **Header**: Logo + navegação horizontal, responsivo com menu hamburger no mobile
- **Footer**: Links, informações da empresa, redes sociais
- **Botão WhatsApp flutuante**: Ícone fixo no canto inferior direito, redireciona para `https://wa.me/NUMERO`

## Estrutura de Arquivos

```
site_institucional/
├── public/
│   ├── images/           # Imagens placeholder
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout global (Header + Footer + WhatsApp)
│   │   ├── page.tsx            # Home
│   │   ├── empresa/
│   │   │   └── page.tsx        # Empresa
│   │   ├── empreendimentos/
│   │   │   └── page.tsx        # Empreendimentos
│   │   └── contato/
│   │       └── page.tsx        # Contato
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── WhatsAppButton.tsx
│   │   ├── HeroSection.tsx
│   │   ├── EmpreendimentoCard.tsx
│   │   ├── EmpreendimentoDetails.tsx
│   │   ├── ContactForm.tsx
│   │   └── SectionTitle.tsx
│   ├── data/
│   │   └── empreendimentos.ts  # Dados dos empreendimentos (mock)
│   └── styles/
│       └── globals.css         # Tailwind + custom styles
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## Fases de Implementação

### Fase 1 — Setup e Layout Global
1. Inicializar projeto Next.js com TypeScript + Tailwind
2. Configurar paleta de cores no `tailwind.config.ts`
3. Criar `Header` (responsivo) e `Footer`
4. Criar `WhatsAppButton` flutuante
5. Montar `layout.tsx` global

### Fase 2 — Página Home
1. `HeroSection` com imagem de fundo e CTA
2. Seção de empreendimentos em destaque (cards)
3. Seção resumo da empresa
4. CTA de contato

### Fase 3 — Página Empresa
1. Hero da empresa
2. Timeline com história
3. Missão, visão e valores
4. Números/estatísticas

### Fase 4 — Página Empreendimentos
1. Dados mock em `data/empreendimentos.ts`
2. Grid de cards com imagem e info
3. Seção expandível "Saiba mais" com scroll suave
4. Detalhes: galeria, descrição, localização

### Fase 5 — Página Contato
1. Formulário de contato
2. Informações e mapa
3. Validação básica do formulário

### Fase 6 — Polish
1. Animações com Framer Motion (fade-in nas seções)
2. Responsividade completa (mobile, tablet, desktop)
3. SEO básico (meta tags, Open Graph)
4. Testes visuais e ajustes finais

## Verificação
- `npm run dev` — rodar localmente e verificar todas as 4 páginas
- Testar navegação entre páginas
- Testar responsividade (DevTools mobile)
- Verificar botão WhatsApp em todas as páginas
- Testar "Saiba mais" nos empreendimentos (scroll + expansão)
- Verificar formulário de contato
