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
    id: 'manete',
    title: 'Manete de mudanças com peso',
    short: 'Mais peso na mão, passagens de caixa mais suaves.',
    why: 'Uma manete mais pesada torna as passagens mais fáceis e precisas. É das coisas em que toco sempre que conduzo.',
    buy: ['Manete com peso (metal ou delrin) compatível com MX-5 NC.'],
    tip: 'Confirma que a rosca serve no MX-5 NC antes de comprar.',
    priceMin: 30,
    priceMax: 80,
    priceLabel: '≈ 30–80 €',
    tier: 2,
    where: [{ label: 'Procurar online', url: google('weighted shift knob Mazda MX-5 NC') }],
    spot: { x: 452, y: 146 },
    bulb: BULBS.white,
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
    bulb: BULBS.red,
  },
  {
    id: 'defletor',
    title: 'Defletor de vento',
    short: 'Para andar de capota aberta no inverno.',
    why: 'Encaixa atrás dos bancos e corta o vento que vem por trás. Com ele dá para andar de capota aberta mesmo com frio.',
    buy: ['Defletor de vento (wind deflector) para MX-5 NC.'],
    priceMin: 50,
    priceMax: 150,
    priceLabel: '≈ 50–150 €',
    tier: 3,
    where: [{ label: 'Procurar online', url: google('wind deflector Mazda MX-5 NC') }],
    spot: { x: 508, y: 124 },
    bulb: BULBS.green,
  },
  {
    id: 'hardtop',
    title: 'Capa ou suporte para guardar o hardtop',
    short: 'Para o hardtop não se riscar quando está guardado.',
    why: 'O hardtop é a próxima grande modificação. No verão vai ficar guardado na garagem e não quero que fique encostado à parede a riscar-se.',
    buy: ['Capa acolchoada para hardtop de MX-5 NC, ou um suporte de parede/carrinho para hardtop.'],
    priceMin: 50,
    priceMax: 150,
    priceLabel: '≈ 50–150 €',
    tier: 3,
    where: [{ label: 'Procurar online', url: google('hardtop storage cover stand Mazda MX-5 NC') }],
    spot: { x: 686, y: 150 },
    bulb: BULBS.amber,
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
    bulb: BULBS.blue,
  },
  {
    id: 'buzina',
    title: 'Buzina mais forte',
    short: 'A de origem quase não se ouve.',
    why: 'A buzina de origem é tão fraca que ninguém a ouve. É uma questão de segurança, mais do que um capricho.',
    buy: ['Buzina de 12 V homologada (com marcação E), por exemplo Stebel Nautilus Compact ou Hella.'],
    tip: 'Tem de ser homologada para passar na inspeção.',
    priceMin: 25,
    priceMax: 60,
    priceLabel: '≈ 25–60 €',
    tier: 1,
    where: [{ label: 'Procurar online', url: google('Stebel Nautilus Compact buzina homologada') }],
    spot: { x: 74, y: 198 },
    bulb: BULBS.white,
  },
  {
    id: 'trackday',
    title: 'Track day ou curso de condução',
    short: 'Uma experiência em vez de uma peça.',
    why: 'Aprender a conduzir melhor é a modificação que mais rende num MX-5, e não ocupa espaço na garagem.',
    buy: [
      'Uma inscrição num track day ou num curso de condução em circuito.',
      'Por exemplo no Circuito Vasco Sameiro, em Braga.',
    ],
    priceMin: 100,
    priceMax: 300,
    priceLabel: '≈ 100–300 €',
    tier: 3,
    where: [{ label: 'Procurar online', url: google('track day curso condução Circuito Vasco Sameiro Braga') }],
    spot: { x: 742, y: 168 },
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
