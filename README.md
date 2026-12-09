# Só para a Kika 🎄

A minha lista de Natal, feita como site só para a Kika. Um MX-5 cheio de luzes de Natal com um pinheiro no lugar do passageiro: cada luz é uma prenda, e cada prenda tem o link para comprar.

## O que tem

- Carro em SVG (Radiant Ebony Mica) com animação de entrada, luzes que acendem uma a uma e neve que reage ao rato
- Luzes da árvore = prendas para mim; luzes do carro = prendas para o MX-5
- Painel de cada prenda com o porquê, o que comprar e o botão para a loja
- “Deixa o carro escolher”: roleta com as luzes que abre uma prenda ao calhas
- Top 3, grinalda com mais coisinhas, lista para o carro e a lista dos sonhos (caros)
- Acessível por teclado e com “reduzir movimento” respeitado
- Easter eggs: escreve `kika` ou `miata` em qualquer sítio da página

## Editar as prendas

Está tudo em [`src/data/gifts.ts`](src/data/gifts.ts):

- `forMe` — prendas para mim (luzes no pinheiro, `tree: true`)
- `forCar` — prendas para o carro
- `dreams` — a lista dos sonhos caros

O primeiro link de `where` é o botão principal. `spot` é a posição da luz no desenho (800×340).

## Correr no computador

```bash
npm install
npm run dev
```

## Publicar na Vercel (grátis)

1. [vercel.com](https://vercel.com) → **Add New → Project** → importar este repositório.
2. A Vercel deteta o Vite sozinha. **Deploy**.

Não precisa de base de dados nem de variáveis de ambiente. Cada `git push` para a `main` publica uma nova versão.

## Stack

Vite, React, TypeScript, Motion, canvas-confetti, Bricolage Grotesque.
