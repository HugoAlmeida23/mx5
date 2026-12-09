// Lista de prendas — edita aqui para acrescentar, tirar ou mudar prendas.
// `spot` é a posição da luz no desenho do carro (viewBox 0 0 800 300).

export type Tier = 1 | 2 | 3 | 4

export interface Gift {
  id: string
  title: string
  /** Uma linha curta, mostrada na lista */
  short: string
  /** Porque é que o Hugo quer isto (na voz dele) */
  why: string
  /** O que comprar exatamente */
  buy: string[]
  /** Dica para quem vai comprar */
  tip?: string
  /** Preço aproximado em euros, para o filtro de orçamento */
  priceMin: number
  priceMax: number
  /** Texto do preço mostrado */
  priceLabel: string
  tier: Tier
  /** Ordem nas "mais desejadas" (1, 2, 3). Sem valor = extra. */
  top?: 1 | 2 | 3
  group?: boolean
  where: { label: string; url: string }[]
  /** Posição da luz no carro. Só as prendas do carro têm. */
  spot?: { x: number; y: number }
  bulb: string
}

const google = (q: string) => `https://www.google.com/search?q=${encodeURIComponent(q)}`

export const BULBS = {
  red: '#ff5a5f',
  amber: '#ffc35a',
  green: '#4cd18f',
  blue: '#6cb4ff',
  white: '#fff4e0',
} as const

export const gifts: Gift[] = [
  {
    id: 'deposito',
    title: 'Depósito de expansão original + tampa',
    short: 'O depósito do líquido de refrigeração, peça original Mazda.',
    why: 'No NC o depósito de plástico é pressurizado e fica quebradiço com a idade. Se rachar, o motor aquece, e o motor acabou de ser retificado. Um depósito novo é a forma mais barata de o proteger.',
    buy: [
      'Depósito de expansão original Mazda para MX-5 NC (2005–2015).',
      'Tampa de pressão original nova, se não vier incluída com o depósito.',
    ],
    tip: 'Na BOFI Racing chama-se “Genuine Coolant Expansion Tank for Mazda MX-5 NC” e custa £60.90 com IVA. Entregam em Portugal.',
    priceMin: 70,
    priceMax: 95,
    priceLabel: '≈ 70–95 €',
    tier: 2,
    where: [
      { label: 'BOFI Racing', url: 'https://www.bofiracing.com' },
      { label: 'Procurar online', url: google('Genuine Coolant Expansion Tank Mazda MX-5 NC') },
    ],
    spot: { x: 262, y: 150 },
    bulb: BULBS.red,
  },
  {
    id: 'casquilhos',
    title: 'Casquilhos das portas em poliuretano',
    short: 'Acabam com os chocalhos e a folga das portas.',
    why: 'As portas do NC ganham folga com os anos e começam a chocalhar em piso irregular. São peças pequenas, mas o carro fica com outro toque ao fechar e a andar.',
    buy: ['Kit de casquilhos de porta em poliuretano para MX-5 NC (as duas portas).'],
    tip: 'Marcas conhecidas: Polybush, Jass Performance e Goodwin Racing. Às vezes têm de ser lixados ligeiramente para encaixar bem.',
    priceMin: 20,
    priceMax: 45,
    priceLabel: '≈ 20–45 €',
    tier: 1,
    where: [
      { label: 'BOFI Racing', url: 'https://www.bofiracing.com' },
      { label: 'Procurar online', url: google('poly door bushings Mazda MX-5 NC') },
    ],
    spot: { x: 312, y: 192 },
    bulb: BULBS.green,
  },
  {
    id: 'ferrugem',
    title: 'Conversor de ferrugem + cera de cavidades',
    short: 'Para tratar o suporte junto ao pilar A antes que piore.',
    why: 'Tenho ferrugem no suporte junto ao pilar A, do lado onde entra água. Quero tratá-la já, enquanto ainda é pouca.',
    buy: [
      'Um conversor de ferrugem (por exemplo Fertan).',
      'Uma cera de cavidades em spray com tubo comprido (por exemplo Dinitrol ou Bilt Hamber Dynax).',
    ],
    priceMin: 30,
    priceMax: 60,
    priceLabel: '≈ 30–60 €',
    tier: 2,
    where: [{ label: 'Procurar online', url: google('Fertan conversor ferrugem Dinitrol cera cavidades') }],
    spot: { x: 366, y: 168 },
    bulb: BULBS.amber,
  },
  {
    id: 'carplay',
    title: 'Rádio CarPlay / Android Auto + colunas',
    short: 'O rádio que faz o carro parecer de 2026.',
    why: 'Música, mapas e chamadas no ecrã do carro, sem andar com o telemóvel na mão. As colunas das portas de origem já estão cansadas.',
    buy: [
      'Rádio 2-DIN com CarPlay e Android Auto.',
      'Moldura 2-DIN específica para MX-5 NC.',
      'Adaptador para os comandos do volante.',
      'Colunas de 16,5 cm para as portas (opcional).',
    ],
    tip: 'Funciona bem como prenda de grupo. Quem reservar fica a organizar.',
    priceMin: 300,
    priceMax: 600,
    priceLabel: '≈ 300–600 €',
    tier: 4,
    group: true,
    where: [{ label: 'Procurar online', url: google('kit rádio 2 DIN CarPlay Mazda MX-5 NC moldura') }],
    spot: { x: 404, y: 132 },
    bulb: BULBS.blue,
  },
  {
    id: 'tapetes',
    title: 'Tapetes de borracha à medida',
    short: 'Para a alcatifa não sofrer quando chove lá dentro.',
    why: 'Quando chove muito entra água do lado do passageiro. Enquanto não resolvo isso, os tapetes de borracha protegem a alcatifa.',
    buy: ['Tapetes de borracha à medida para MX-5 NC, volante à esquerda.'],
    priceMin: 40,
    priceMax: 80,
    priceLabel: '≈ 40–80 €',
    tier: 2,
    where: [{ label: 'Procurar online', url: google('tapetes borracha à medida Mazda MX-5 NC') }],
    spot: { x: 430, y: 206 },
    bulb: BULBS.white,
  },
  {
    id: 'detalhe',
    title: 'Kit de detalhe + produto para a capota',
    short: 'Champô, microfibras e proteção para a lona.',
    why: 'O carro dorme à chuva. A capota de lona precisa de ser limpa e impermeabilizada, e a pintura agradece um bom champô.',
    buy: [
      'Champô auto de pH neutro e luvas/panos de microfibra.',
      'Limpador e impermeabilizante para capota de lona (por exemplo 303 ou RaggTopp).',
    ],
    priceMin: 40,
    priceMax: 70,
    priceLabel: '≈ 40–70 €',
    tier: 2,
    where: [{ label: 'Procurar online', url: google('impermeabilizante capota lona 303 RaggTopp') }],
    spot: { x: 528, y: 198 },
    bulb: BULBS.green,
  },
  {
    id: 'jantes',
    title: 'Jantes 17" de raios com lábio',
    short: 'Jantes de inspiração japonesa para o NC.',
    why: 'São a modificação que mais muda o aspeto do carro. Quero umas 17" de raios com lábio, ao estilo das jantes japonesas clássicas.',
    buy: [
      'Jogo de 4 jantes 17", de raios com lábio.',
      'Medidas para o NC: furação 5x114.3, centro 67.1 mm, largura 7" a 7.5", ET à volta de 40.',
    ],
    tip: 'Antes de comprar, mostra-me as jantes. O estilo conta muito nesta.',
    priceMin: 600,
    priceMax: 1200,
    priceLabel: '≈ 600–1.200 €',
    tier: 4,
    group: true,
    where: [{ label: 'Procurar online', url: google('jantes 17 5x114.3 raios lábio estilo japonês MX-5 NC') }],
    spot: { x: 152, y: 232 },
    bulb: BULBS.amber,
  },
  {
    id: 'pneus',
    title: 'Pneus 205/45 R17',
    short: 'Quatro pneus novos para as jantes de 17".',
    why: 'Se vierem jantes novas, vêm com elas pneus novos. A medida 205/45 R17 já está no documento do carro como alternativa.',
    buy: ['4 pneus 205/45 R17 de gama desportiva de estrada (por exemplo Michelin ou Continental).'],
    tip: 'Só fazem sentido junto com as jantes de 17". Combina com quem reservar as jantes.',
    priceMin: 350,
    priceMax: 600,
    priceLabel: '≈ 350–600 €',
    tier: 4,
    group: true,
    where: [{ label: 'Procurar online', url: google('pneus 205/45 R17 preço') }],
    spot: { x: 652, y: 236 },
    bulb: BULBS.white,
  },
  {
    id: 'molas',
    title: 'Suspensão Bilstein B12 Pro-Kit',
    short: 'Baixa o carro cerca de 30 mm e melhora a condução.',
    why: 'Amortecedores Bilstein B8 com molas Eibach Pro-Kit. Baixa o carro cerca de 30 mm e tira-lhe o balanço da carroçaria. Quem já o fez num NC diz que transforma o carro.',
    buy: [
      'Kit Bilstein B12 Pro-Kit para Mazda MX-5 NC (amortecedores + molas).',
      'Um alinhamento depois de montar.',
    ],
    priceMin: 700,
    priceMax: 1000,
    priceLabel: '≈ 700–1.000 €',
    tier: 4,
    group: true,
    where: [{ label: 'Procurar online', url: google('Bilstein B12 Pro-Kit Mazda MX-5 NC') }],
    spot: { x: 200, y: 164 },
    bulb: BULBS.blue,
  },
  {
    id: 'hardtop',
    title: 'Contribuição para o hardtop',
    short: 'Ajuda para o hardtop original que ando a procurar.',
    why: 'O hardtop original da Mazda é a próxima grande modificação. Deixa o carro mais quente e silencioso no inverno, e não entra água pela capota. Eu trato de o encontrar. Uma ajuda faz toda a diferença.',
    buy: [
      'Não é para comprar: é uma contribuição em dinheiro para o hardtop amovível original do MX-5 NC.',
    ],
    tip: 'Quem reservar fica a juntar as contribuições da família.',
    priceMin: 1000,
    priceMax: 2500,
    priceLabel: '≈ 1.000–2.500 €',
    tier: 4,
    group: true,
    where: [{ label: 'Ver como é', url: google('Mazda MX-5 NC hardtop original') }],
    spot: { x: 558, y: 130 },
    bulb: BULBS.red,
  },
  {
    id: 'ducktail',
    title: 'Duck tail',
    short: 'Um pequeno spoiler na tampa da mala.',
    why: 'Dá ao carro um ar mais desportivo atrás, sem exagero.',
    buy: [
      'Spoiler traseiro tipo duck tail para a tampa da mala do MX-5 NC1 (2005–2008).',
      'Pintura na cor do carro: Radiant Ebony Mica, código Mazda 28W.',
    ],
    tip: 'Confirma que é para NC1 e conta com a pintura no preço.',
    priceMin: 100,
    priceMax: 300,
    priceLabel: '≈ 100–300 €',
    tier: 3,
    where: [{ label: 'Procurar online', url: google('duck tail spoiler Mazda MX-5 NC1') }],
    spot: { x: 712, y: 152 },
    bulb: BULBS.amber,
  },
]

// Prendas fora do mundo do carro: aparecem penduradas numa grinalda.
export const extras: Gift[] = [
  {
    id: 'calcas',
    title: 'Calças de ganga',
    short: 'Baggy, tamanho 42.',
    why: 'Calças de ganga fazem sempre falta.',
    buy: ['Calças de ganga com corte baggy, tamanho 42.'],
    priceMin: 40,
    priceMax: 80,
    priceLabel: '≈ 40–80 €',
    tier: 2,
    top: 3,
    where: [{ label: 'Procurar online', url: google('calças de ganga baggy homem') }],
    bulb: BULBS.blue,
  },
  {
    id: 'tshirts',
    title: 'T-shirts pretas da Zara',
    short: 'Básicas, pretas, tamanho M.',
    why: 'T-shirts pretas básicas nunca são demais.',
    buy: ['T-shirts pretas básicas da Zara, tamanho M (uma ou várias).'],
    tip: 'Dá para várias pessoas oferecerem uma cada. Quem reservar pode combinar com os outros.',
    priceMin: 10,
    priceMax: 20,
    priceLabel: '≈ 10–20 € cada',
    tier: 1,
    where: [{ label: 'Zara', url: 'https://www.zara.com/pt/' }],
    bulb: BULBS.white,
  },
  {
    id: 'leds',
    title: 'Fita de LEDs para o quarto',
    short: 'Luz ambiente para o quarto, com cores.',
    why: 'Para dar outro ambiente ao quarto à noite.',
    buy: ['Fita de LEDs RGB de 5 m ou mais, com comando ou controlo por app (Wi-Fi).'],
    tip: 'As que se controlam pelo telemóvel são as mais práticas.',
    priceMin: 20,
    priceMax: 50,
    priceLabel: '≈ 20–50 €',
    tier: 1,
    where: [{ label: 'Procurar online', url: google('fita LED RGB wifi app 5m quarto') }],
    bulb: BULBS.green,
  },
  {
    id: 'lego',
    title: 'LEGO',
    short: 'Um set de LEGO para montar.',
    why: 'Montar LEGO é uma ótima forma de desligar a cabeça.',
    buy: ['Um set de LEGO. Pergunta-me qual antes de comprar.'],
    priceMin: 30,
    priceMax: 200,
    priceLabel: '≈ 30–200 €',
    tier: 3,
    top: 1,
    where: [{ label: 'LEGO', url: 'https://www.lego.com/pt-pt' }],
    bulb: BULBS.red,
  },
  {
    id: 'perfume',
    title: 'Perfume',
    short: 'Preciso mesmo de um perfume novo.',
    why: 'Preciso mesmo de perfume. Esta é das que eu ia usar todos os dias.',
    buy: ['Um perfume de homem (eau de parfum ou eau de toilette). Se não souberes qual, pergunta-me.'],
    priceMin: 50,
    priceMax: 120,
    priceLabel: '≈ 50–120 €',
    tier: 3,
    top: 2,
    where: [{ label: 'Procurar online', url: google('perfume homem') }],
    bulb: BULBS.amber,
  },
  {
    id: 'powerbank',
    title: 'Power bank',
    short: 'Bateria portátil para o telemóvel.',
    why: 'Para não ficar sem bateria entre o trabalho, os treinos e as viagens.',
    buy: ['Power bank de 10.000 a 20.000 mAh com USB-C e carregamento rápido (20 W ou mais).'],
    tip: 'Para levar no avião, tem de ter menos de 100 Wh. Qualquer uma até 20.000 mAh cumpre.',
    priceMin: 25,
    priceMax: 50,
    priceLabel: '≈ 25–50 €',
    tier: 1,
    where: [{ label: 'Procurar online', url: google('power bank 20000mAh USB-C PD') }],
    bulb: BULBS.blue,
  },
]

export const allGifts: Gift[] = [...gifts, ...extras]

