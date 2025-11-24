# America Corretora de Seguros - Next.js + Tailwind scaffold
Projeto pronto para deploy imediato em Vercel.

## O que há aqui
- Next.js (Pages router)
- TailwindCSS (configurado)
- Home page com Hero + Formulário de Cotação Rápida, Cards, Diferencial, Parceiros (placeholders SVG) e CTA WhatsApp 24h.

## Como rodar localmente
1. Instale dependências:
   ```bash
   npm install
   # ou
   yarn
   ```
2. Rode em desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse http://localhost:3000

## Deploy rápido (Vercel)
1. Crie repositório no GitHub e faça push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - America Corretora"
   git branch -M main
   git remote add origin <SEU_REPO_URL>
   git push -u origin main
   ```
2. No Vercel, clique em "New Project" e importe o repositório. Deploy automático.

## Observações
- Para adicionar integrações reais (Stripe, API de cotações, CRM), posso gerar rotas e integrações.
- Para usar shadcn/ui ou outros componentes, instale e eu adapto o projeto.
