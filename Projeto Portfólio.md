# Projeto: Portfólio profissional — Herbert Neto

## Objetivo

Desenvolver um site pessoal profissional para Herbert Neto, desenvolvedor de software.

O site será uma vitrine comercial para apresentar serviços, demonstrar habilidades técnicas, exibir projetos e captar potenciais clientes.

O projeto deve transmitir profissionalismo, domínio técnico, clareza e confiança.

## Identidade

- Nome: Herbert Neto
- Assinatura: Desenvolvedor de Software
- Slogan: Tecnologia aplicada a problemas reais.
- Idioma: Português brasileiro (pt-BR).
- Tema: Dark.
- Domínio planejado: herbertneto.dev.
- Posicionamento: desenvolvimento de sites, sistemas e soluções digitais.

## Stack obrigatória

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Git

Não introduza bibliotecas desnecessárias. Justifique qualquer dependência adicional.

## Direção visual

Criar uma interface dark, moderna e técnica.

Paleta:
- Background: #0B1120
- Surface: #111827
- Surface secondary: #1F2937
- Primary: #2563EB
- Accent: #38BDF8
- Text: #F9FAFB
- Muted: #9CA3AF
- Border: #273449

Tipografia:
- Space Grotesk para títulos.
- Inter para textos.
- JetBrains Mono para pequenos elementos técnicos.

A interface deve apresentar:
- Hierarquia visual clara.
- Espaçamento consistente.
- Layout responsivo.
- Animações discretas.
- Microinterações funcionais.
- Boa legibilidade.
- Aparência profissional.

Evitar:
- Gradientes exagerados.
- Efeitos neon excessivos.
- Elementos decorativos sem propósito.
- Aparência de template genérico.
- Excesso de cards.
- Animações pesadas.

## Estrutura da página

Criar uma landing page com as seguintes seções:

1. Header
   - Nome Herbert Neto.
   - Navegação por âncoras.
   - Botão de contato.
   - Menu mobile funcional.

2. Hero
   - Identificação como desenvolvedor de software.
   - Título: "Desenvolvimento de software com propósito."
   - Texto de apresentação.
   - CTA para projetos.
   - CTA para contato.

3. Sobre
   - Apresentação pessoal.
   - Filosofia de desenvolvimento.
   - Compromisso com qualidade e funcionalidade.

4. Serviços
   - Desenvolvimento de sites.
   - Desenvolvimento de sistemas.
   - Automações e integrações.
   - Manutenção e evolução.

5. Projetos
   - Site demonstrativo para oficina mecânica.
   - Sistema demonstrativo de agendamento.
   - Sistema demonstrativo de gestão de estoque.
   - Cada projeto deve possuir descrição, tecnologias, imagem e status.
   - Não apresentar projetos fictícios como trabalhos realizados para clientes.

6. Tecnologias
   - Exibir tecnologias que o proprietário realmente utiliza ou conhece.
   - Manter os dados centralizados e fáceis de atualizar.
   - Não afirmar domínio de tecnologias sem confirmação.

7. Contato
   - CTA para WhatsApp.
   - Mensagem inicial predefinida.
   - Links sociais somente quando os endereços reais forem fornecidos.

8. Footer
   - Identidade.
   - Navegação.
   - Informações de contato.
   - Copyright dinâmico.

## Arquitetura

Separar componentes, seções, dados e configurações.

Criar:
- src/components/
- src/sections/
- src/data/
- src/config/
- src/styles/

Centralizar informações pessoais e comerciais em src/config/site.ts.

Centralizar projetos, serviços e tecnologias em arquivos próprios dentro de src/data/.

Evitar componentes monolíticos.

## Requisitos técnicos

- TypeScript com tipagem adequada.
- Componentes reutilizáveis.
- HTML semântico.
- Responsividade mobile-first.
- Navegação por teclado.
- Contraste acessível.
- Estados de hover e focus.
- Imagens otimizadas.
- Lazy loading quando apropriado.
- SEO básico.
- Open Graph.
- Favicon.
- Sitemap.
- robots.txt.
- Build de produção sem erros.

## Contato

Implementar link de WhatsApp utilizando uma configuração centralizada.

Não inventar telefone, email ou perfis sociais.

Se os dados ainda não estiverem disponíveis, utilizar placeholders claramente identificados no código e impedir que links incompletos sejam apresentados como funcionais.

## Processo de desenvolvimento

FASE 1 — ANÁLISE
- Inspecionar o diretório e os arquivos existentes.
- Verificar o ambiente e dependências.
- Identificar se o projeto já está inicializado.
- Apresentar uma proposta de arquitetura e plano de execução.
- Não sobrescrever arquivos existentes sem verificar seu conteúdo.

FASE 2 — IMPLEMENTAÇÃO VISUAL
- Implementar tokens de design.
- Criar estrutura global.
- Desenvolver header, hero e seções.
- Criar componentes reutilizáveis.
- Garantir consistência visual.

FASE 3 — CONTEÚDO E FUNCIONALIDADE
- Adicionar textos.
- Criar dados dos projetos.
- Implementar navegação.
- Implementar contato.
- Verificar todos os links e interações.

FASE 4 — QUALIDADE
- Executar build.
- Corrigir erros de TypeScript.
- Verificar responsividade.
- Testar navegação mobile.
- Verificar acessibilidade.
- Verificar metadados e SEO.
- Inspecionar console e problemas de renderização.

FASE 5 — ENTREGA
- Apresentar arquivos criados e modificados.
- Explicar como executar localmente.
- Apresentar resultados dos testes.
- Listar informações ainda pendentes.
- Atualizar README.md.

## Critérios de aceite

O projeto só estará concluído quando:

1. Todas as seções estiverem implementadas.
2. A interface funcionar em desktop e mobile.
3. A identidade visual estiver consistente.
4. A navegação funcionar corretamente.
5. Os contatos não possuírem destinos inventados.
6. Os projetos demonstrativos estiverem identificados corretamente.
7. O build de produção funcionar.
8. Não existirem erros relevantes de TypeScript.
9. O README explicar como executar o projeto.

Trabalhe com autonomia nas decisões de implementação, mas não invente informações pessoais ou profissionais do proprietário.

Priorize qualidade de execução, clareza, simplicidade e facilidade de manutenção.