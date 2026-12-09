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
  spot: { x: number; y: number }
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
    top: 1,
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
    tip: 'Marcas conhecidas: Jass Performance e Goodwin Racing.',
    priceMin: 20,
    priceMax: 45,
    priceLabel: '≈ 20–45 €',
    tier: 1,
    top: 2,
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
    top: 3,
    where: [{ label: 'Procurar online', url: google('Fertan conversor ferrugem Dinitrol cera cavidades') }],
    spot: { x: 366, y: 168 },
    bulb: BULBS.amber,
  },
  {
    id: 'carplay',
    title: 'Rádio CarPlay / Android Auto + colunas',
    short: 'Prenda de grupo: o rádio que faz o carro parecer de 2026.',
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
    spot: { x: 560, y: 192 },
    bulb: BULBS.green,
  },
]

export const car = {
  name: 'Mazda MX-5 NC1',
  facts: [
    { k: 'Modelo', v: 'Mazda MX-5 NC (3.ª geração), fase 1' },
    { k: 'Ano', v: '2007' },
    { k: 'Motor', v: '1.8 a gasolina, 126 cv' },
    { k: 'Cor', v: 'Radiant Ebony' },
    { k: 'Capota', v: 'Lona (não é a PRHT)' },
    { k: 'Volante', v: 'À esquerda' },
  ],
}
