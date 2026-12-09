# Lista de Natal do MX-5 🎄

Site interativo com a lista de Natal para o meu Mazda MX-5 NC1. Cada luz de Natal pendurada no carro é uma prenda: a família toca numa, vê o que é e onde comprar, e reserva-a para ninguém oferecer a mesma coisa.

## O que tem

- Carro em SVG com animação de entrada, luzes que acendem uma a uma e neve que reage ao rato
- Uma luz por prenda: clicar abre o painel com o porquê, o que comprar e onde encontrar
- Reservas anónimas: o Hugo não vê quem reservou o quê, e só quem reservou pode cancelar
- “Escolhe uma prenda por mim”: roleta com as luzes do carro, respeitando o orçamento escolhido
- Filtro de orçamento e opção para esconder as prendas que já têm dono
- Ficha do carro para levar à loja e partilha por WhatsApp
- Acessível por teclado e com “reduzir movimento” respeitado
- Easter egg: escreve `miata` em qualquer sítio da página

## Editar as prendas

Está tudo em [`src/data/gifts.ts`](src/data/gifts.ts): título, porquê, o que comprar, preço, links e a posição da luz no carro (`spot`, em coordenadas do desenho 800×340). As prendas que não são para o carro estão no array `extras` e aparecem na grinalda “Fora da garagem”.

## Correr no computador

```bash
npm install
npm run dev
```

Em desenvolvimento não há API, por isso as reservas ficam guardadas só no browser.

## Publicar na Vercel (grátis)

1. Entra em [vercel.com](https://vercel.com) com a conta do GitHub.
2. **Add New → Project** → importa o repositório `mx5`.
3. A Vercel deteta o Vite sozinha. Carrega em **Deploy**.

### Reservas partilhadas entre toda a família

Sem base de dados, cada pessoa só vê as suas próprias reservas. Para todos verem as mesmas:

1. No projeto da Vercel: **Storage → Create Database → Upstash for Redis** (plano grátis).
2. Liga-a ao projeto. A Vercel cria sozinha as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN`.
3. Faz **Redeploy**.

A função [`api/reservas.js`](api/reservas.js) passa a guardar as reservas no Redis. Quando estiver ligada, a nota “As reservas estão a ser guardadas só neste dispositivo” desaparece do rodapé.

Para limpar todas as reservas: no painel do Upstash, apaga a chave `natal-mx5:reservas`.

## Stack

Vite, React, TypeScript, Motion, canvas-confetti, Bricolage Grotesque. Função serverless da Vercel com Upstash Redis.
