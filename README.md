# Herbert Neto — Desenvolvedor de Software

> **Tecnologia aplicada a problemas reais.**

Portfólio profissional desenvolvido em React, TypeScript e Tailwind CSS para apresentar serviços de desenvolvimento web, projetos demonstrativos, stack técnica e canais diretos de contato de **Herbert Neto** (Pelotas, RS — Brasil • Atendimento presencial e remoto).

---

## Stack Tecnológica

- **React** (`^18.3.1`) — interface componentizada e semântica
- **TypeScript** (`~5.6.2`) — tipagem estática e validação via `tsc`
- **Vite** (`^6.0.1`) — ambiente de desenvolvimento e empacotamento de produção
- **Tailwind CSS** (`^3.4.17`) — tokens visuais centralizados em `tailwind.config.js` e modo dark fixo (`#0B1120`)
- **Lucide React** (`^0.468.0`) — ícones vetoriais consistentes

Tipografia configurada via Google Fonts no `index.html`:
- Títulos: `Space Grotesk`
- Corpo de texto: `Inter`
- Elementos técnicos e badges: `JetBrains Mono`

---

## Estrutura do Projeto

```text
protifolio-pessoal/
├── index.html                  # HTML base, fontes, meta tags SEO/Open Graph e JSON-LD
├── package.json                # Scripts e dependências do projeto
├── tailwind.config.js          # Tokens de cores e fontes do tema dark
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts
├── public/
│   ├── favicon.svg             # Monograma técnico HN
│   ├── og-preview.svg          # Cartão de pré-visualização social (1200x630)
│   ├── robots.txt              # Diretivas de indexação
│   ├── sitemap.xml             # Mapa do site para mecanismos de busca
│   └── projects/               # Mockups SVG dos projetos demonstrativos
│       ├── oficina-mecanica.svg
│       ├── sistema-agendamento.svg
│       └── gestao-estoque.svg
└── src/
    ├── App.tsx                 # Composição principal da landing page
    ├── main.tsx                # Ponto de entrada React
    ├── styles/
    │   └── index.css           # Diretivas Tailwind, variáveis CSS e preferências de movimento
    ├── types/
    │   ├── portfolio.ts        # Interfaces e tipos do portfólio
    │   └── index.ts
    ├── config/
    │   └── site.ts             # Dados institucionais, contatos, redes e helpers de URL
    ├── data/
    │   ├── navigation.ts       # Itens de navegação por âncora
    │   ├── services.ts         # Serviços oferecidos e entregáveis
    │   ├── projects.ts         # Projetos demonstrativos exibidos na vitrine
    │   ├── technologies.ts     # Stack técnica agrupada por categoria
    │   └── index.ts
    ├── components/
    │   ├── Badge.tsx
    │   ├── Button.tsx
    │   ├── Container.tsx
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── SectionHeading.tsx
    │   ├── SocialIcon.tsx
    │   └── index.ts
    └── sections/
        ├── Hero.tsx
        ├── About.tsx
        ├── Services.tsx
        ├── Projects.tsx
        ├── Technologies.tsx
        ├── Contact.tsx
        └── index.ts
```

---

## Como Executar Localmente

Pré-requisito: **Node.js 20+** e **npm**.

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Validar tipagem TypeScript
npm run lint

# 4. Gerar build de produção (pasta dist/)
npm run build

# 5. Visualizar localmente o build gerado em dist/
npm run preview
```

---

## Guia Rápido de Manutenção

Todo o conteúdo do site está centralizado para facilitar atualizações sem precisar alterar os componentes visuais:

- **Dados pessoais, contatos, localização e redes sociais:** edite `src/config/site.ts`.
  - O número do WhatsApp, mensagem padrão (`whatsappDefaultMessage`) e e-mail são usados automaticamente pelos helpers `getWhatsAppUrl()` e `getMailtoUrl()`.
  - Redes sociais com `url` vazia são ocultadas automaticamente pelo filtro `getActiveSocials()`.
- **Navegação:** edite `src/data/navigation.ts`.
- **Serviços:** edite `src/data/services.ts` (`title`, `description`, `iconName` e `deliverables`).
- **Projetos:** edite `src/data/projects.ts`.
  - Os três projetos atuais possuem `isDemo: true` e `statusLabel: 'Demo • Em Desenvolvimento'` exibidos com transparência na interface.
  - Quando publicar uma demonstração ou repositório público, preencha `demoUrl` e/ou `repoUrl` para que os botões correspondentes apareçam automaticamente no card.
- **Tecnologias:** edite `src/data/technologies.ts` (categorias `frontend`, `backend`, `database` e `tools`).

---

## Itens Opcionais Pendentes

- [ ] Adicionar a URL real do **LinkedIn** em `src/config/site.ts` (campo `socials` com `id: 'linkedin'`).
- [ ] Preencher `demoUrl` e/ou `repoUrl` em `src/data/projects.ts` quando os repositórios ou previews públicos dos projetos demonstrativos estiverem no ar.
- [ ] Configurar e apontar o domínio planejado **`https://herbertneto.dev`** no provedor de hospedagem selecionado (Vercel, Cloudflare Pages, Netlify ou equivalente), mantendo `index.html`, `public/robots.txt` e `public/sitemap.xml` alinhados ao domínio final.
