// Lista de prendas para a Kika escolher — edita aqui para acrescentar, tirar ou mudar prendas.
// `spot` é a posição da luz no desenho (viewBox 0 0 800 340).
// Prendas do carro ficam penduradas no carro; as outras ficam na árvore (`tree: true`).

export interface Gift {
  id: string
  title: string
  /** Uma linha curta, mostrada na lista */
  short: string
  /** Porque é que eu quero isto (falado para a Kika) */
  why: string
  /** O que comprar exatamente */
  buy: string[]
  /** Dica para a Kika */
  tip?: string
  /** Texto do preço mostrado */
  priceLabel: string
  /** Para ordenar do mais barato para o mais caro */
  price: number
  /** Ordem no top 3 (1, 2, 3) */
  top?: 1 | 2 | 3
  /** Primeiro link = botão "Comprar aqui" */
  where: { label: string; url: string }[]
  spot: { x: number; y: number }
  tree?: boolean
  bulb: string
}

export const BULBS = {
  red: '#ff5a5f',
  amber: '#ffc35a',
  green: '#4cd18f',
  blue: '#6cb4ff',
  white: '#fff4e0',
} as const

/** Prendas para mim — ficam penduradas no pinheiro. */
export const forMe: Gift[] = [
  {
    id: 'lego',
    title: 'LEGO (até 100 €)',
    short: 'Qualquer um até 100 €. Se for um carro, melhor ainda.',
    why: 'Montar LEGO é a minha forma preferida de desligar a cabeça. Não tenho nenhum em mente: escolhe tu, até 100 €.',
    buy: [
      'Qualquer set LEGO até 100 €.',
      'Se não souberes qual: o LEGO Technic Ferrari 488 Pista (42235, 882 peças) é uma aposta segura.',
    ],
    tip: 'Na loja oficial o Ferrari custa 64,99 € e acima de 55 € a entrega é grátis.',
    priceLabel: 'até 100 €',
    price: 65,
    top: 3,
    where: [
      { label: 'Ver o Ferrari na loja LEGO', url: 'https://www.lego.com/en-pt/product/ferrari-488-pista-car-42235' },
      {
        label: 'Ferrari no Continente',
        url: 'https://www.continente.pt/produto/lego-technic---carro-ferrari-488-pista---42235-8907111.html',
      },
    ],
    spot: { x: 478, y: 62 },
    tree: true,
    bulb: BULBS.red,
  },
  {
    id: 'perfume',
    title: 'Perfume',
    short: 'Um que gostes de sentir em mim.',
    why: 'Preciso mesmo de perfume novo, e quero que sejas tu a escolher. Um cheiro de que gostes em mim, porque esse cheirinho é só para ti.',
    buy: ['Um perfume de homem à tua escolha, o que mais gostares de sentir em mim.'],
    tip: 'Vai a uma perfumaria e cheira com calma. O que tu escolheres, eu uso. Se precisares de inspiração, deixei aqui uma lista.',
    priceLabel: '≈ 50–120 €',
    price: 80,
    where: [
      { label: 'Ver ideias de perfumes', url: 'https://www.primor.eu/blog/pt/melhores-perfumes-masculinos-para-este-ano/' },
    ],
    spot: { x: 500, y: 76 },
    tree: true,
    bulb: BULBS.amber,
  },
  {
    id: 'calcas',
    title: 'Calças de ganga',
    short: 'Direitas, com costura girada. Tamanho 42.',
    why: 'Calças de ganga fazem sempre falta, e estas são mesmo as que eu quero.',
    buy: ['Jeans calças direitas costura girada da Zara, tamanho 42.'],
    tip: 'Na página é só escolher o tamanho 42.',
    priceLabel: '≈ 40–50 €',
    price: 45,
    top: 1,
    where: [
      {
        label: 'Comprar na Zara',
        url: 'https://www.zara.com/pt/pt/jeans-calcas-direitas-costura-girada-p06688300.html?v1=574601448&v2=2432125',
      },
    ],
    spot: { x: 466, y: 96 },
    tree: true,
    bulb: BULBS.blue,
  },
  {
    id: 'tshirts',
    title: 'T-shirts pretas da Zara',
    short: 'Relaxed fit, pretas, tamanho M.',
    why: 'Uso t-shirts pretas quase sempre, e esta é a que eu quero. Nunca são demais.',
    buy: ['T-shirt Relaxed Fit Interlock /04 da Zara, cor preta, tamanho M (uma ou duas).'],
    tip: 'Na página escolhe a cor preta e o tamanho M.',
    priceLabel: '≈ 23 € cada',
    price: 23,
    top: 2,
    where: [
      {
        label: 'Comprar na Zara',
        url: 'https://www.zara.com/pt/pt/t-shirt-relaxed-fit-interlock--04-p05584471.html?v1=605254667&v2=2432014',
      },
    ],
    spot: { x: 512, y: 104 },
    tree: true,
    bulb: BULBS.white,
  },
  {
    id: 'leds',
    title: 'Fita de LEDs para o quarto',
    short: 'Luz colorida, controlada pelo telemóvel.',
    why: 'Para dar outro ambiente ao quarto à noite. Com esta mudo as cores pelo telemóvel.',
    buy: ['Govee H612A, fita LED RGBIC de 5 m com Wi-Fi e Bluetooth.'],
    priceLabel: '≈ 30 €',
    price: 30,
    where: [
      {
        label: 'Comprar na PcComponentes',
        url: 'https://www.pccomponentes.pt/tira-de-luz-inteligente-govee-h612a-rgbic-5m-wi-fi-bluetooth-multicolor-segmentos-individuais',
      },
    ],
    spot: { x: 472, y: 122 },
    tree: true,
    bulb: BULBS.green,
  },
  {
    id: 'powerbank',
    title: 'Power bank',
    short: 'Para nunca ficar sem bateria.',
    why: 'Entre o trabalho, os treinos e os jogos, o telemóvel morre sempre na pior altura.',
    buy: ['Anker PowerBank de 20 000 mAh e 30 W, preta.'],
    priceLabel: '≈ 36 €',
    price: 36,
    where: [{ label: 'Comprar na PcComponentes', url: 'https://www.pccomponentes.pt/anker-powerbank-20000-mah-30w-preto' }],
    spot: { x: 506, y: 128 },
    tree: true,
    bulb: BULBS.blue,
  },
]

/** Prendas para o MX-5 — ficam penduradas no carro. */
export const forCar: Gift[] = [
  {
    id: 'deposito',
    title: 'Depósito de expansão original',
    short: 'Uma peça pequena que protege o motor novo.',
    why: 'O depósito de plástico do MX-5 fica frágil com a idade e, se rachar, o motor aquece. Depois do que gastei no motor, é a forma mais barata de o proteger.',
    buy: ['“Genuine Coolant Expansion Tank for Mazda MX-5 NC” na BOFI Racing.'],
    tip: 'O preço está em libras (£60.90, já com IVA e taxas), mas entregam em Portugal.',
    priceLabel: '≈ 70 €',
    price: 70,
    where: [
      {
        label: 'Comprar na BOFI Racing',
        url: 'https://bofiracing.com/servicing/cooling-heating/expansion-tanks/genuine-coolant-expansion-tank-for-mazda-mx-5-nc/',
      },
    ],
    spot: { x: 262, y: 150 },
    bulb: BULBS.red,
  },
  {
    id: 'ferrugem',
    title: 'Kit anti-ferrugem',
    short: 'Para tratar a ferrugem junto ao pilar antes que piore.',
    why: 'Tenho um bocadinho de ferrugem perto do pilar do para-brisas. Quero tratá-la enquanto ainda é pouca.',
    buy: [
      'Conversor de ferrugem SINTO 31805.',
      'Cera de cavidades PRESTO em spray (157158).',
    ],
    tip: 'As duas coisas estão na Autodoc, por isso dá para encomendar tudo de uma vez.',
    priceLabel: '≈ 20–30 €',
    price: 25,
    where: [
      { label: 'Conversor de ferrugem na Autodoc', url: 'https://www.auto-doc.pt/sinto/21020374' },
      { label: 'Cera de cavidades na Autodoc', url: 'https://www.auto-doc.pt/presto/2230328' },
    ],
    spot: { x: 366, y: 168 },
    bulb: BULBS.amber,
  },
  {
    id: 'capota',
    title: 'Kit para a capota',
    short: 'Impermeabiliza a capota de lona.',
    why: 'O carro dorme à chuva. Com isto a capota fica limpa e a água escorre em vez de entrar.',
    buy: ['Impermeabilizante RENOVO para capotas de lona, garrafa de 500 ml.'],
    tip: 'É da mesma loja dos tapetes (Mecatechnic), por isso dá para juntar as duas coisas numa encomenda.',
    priceLabel: '≈ 25–40 €',
    price: 32,
    where: [
      {
        label: 'Comprar na Mecatechnic',
        url: 'https://www.mecatechnic.com/pt-PT/p/impermeabilizante-renovo-para-topos-de-lona-garrafa-500ml_UC01220',
      },
    ],
    spot: { x: 590, y: 150 },
    bulb: BULBS.green,
  },
  {
    id: 'tapetes',
    title: 'Tapetes de borracha originais',
    short: 'Para a alcatifa não sofrer quando entra água.',
    why: 'Quando chove muito entra água do lado do passageiro. Estes tapetes de borracha são os originais da Mazda para o NC.',
    buy: ['Par de tapetes de borracha Mazda para MX-5 NC (volante à esquerda), referência NE85-V0-351A.'],
    priceLabel: '≈ 95 €',
    price: 95,
    where: [
      {
        label: 'Comprar na Mecatechnic',
        url: 'https://www.mecatechnic.com/en-GB/p/pair-of-mx5-rubber-mats-for-mazda-mx-5-nc_MX15907',
      },
    ],
    spot: { x: 430, y: 206 },
    bulb: BULBS.white,
  },
  {
    id: 'ducktail',
    title: 'Duck tail',
    short: 'Um pequeno spoiler na tampa da mala.',
    why: 'Dá ao carro um ar mais desportivo atrás, sem exagero. Vem por pintar: da pintura trato eu.',
    buy: ['Ducktail DCN Performance para MX-5 NC com capota de lona (“SOFTOP”).'],
    tip: 'Tem de ser a versão SOFTOP, não a PRHT.',
    priceLabel: '≈ 180–220 €',
    price: 200,
    where: [{ label: 'Comprar no eBay', url: 'https://www.ebay.de/itm/315026299081' }],
    spot: { x: 712, y: 152 },
    bulb: BULBS.amber,
  },
]

/** A lista dos sonhos: caro, mas é só para saberes. Ficam no carro. */
export const dreams: Gift[] = [
  {
    id: 'hardtop',
    title: 'Hardtop original',
    short: 'O tejadilho rígido original da Mazda.',
    why: 'É a próxima grande modificação: o carro fica mais quente e silencioso no inverno e deixa de entrar água. Ando à procura de um há semanas.',
    buy: ['Hardtop amovível original Mazda para MX-5 NC (capota de lona). Só aparece usado.'],
    tip: 'Não precisas de o comprar 😅 Isto é só para saberes o que me anda a tirar o sono.',
    priceLabel: '≈ 1.000–2.500 €',
    price: 1750,
    where: [{ label: 'Ver como é', url: 'https://www.google.com/search?q=Mazda+MX-5+NC+hardtop+original&tbm=isch' }],
    spot: { x: 560, y: 128 },
    bulb: BULBS.red,
  },
  {
    id: 'molas',
    title: 'Suspensão Bilstein B12 Pro-Kit',
    short: 'Baixa o carro 30 mm e transforma a condução.',
    why: 'Amortecedores Bilstein com molas Eibach. O carro fica mais baixo, mais bonito e curva muito melhor.',
    buy: ['Kit Bilstein / Eibach B12 Pro-Kit para Mazda MX-5 NC.'],
    priceLabel: '≈ 885 €',
    price: 885,
    where: [
      {
        label: 'Comprar na All Stars Motorsport',
        url: 'https://www.all-stars-motorsport.com/en/chassis-brakes/18819-mazda-mx5-nc-bilstein-eibach-b12-pro-kit-suspension-set-e90-55-010-01-22-4050278032254.html',
      },
    ],
    spot: { x: 200, y: 164 },
    bulb: BULBS.blue,
  },
  {
    id: 'jantes',
    title: 'Jantes 17" de raios com lábio',
    short: 'Jantes ao estilo japonês clássico.',
    why: 'São o que mais muda o aspeto do carro. Quero umas 17" de raios com lábio, estilo japonês.',
    buy: ['Jogo de 4 jantes 17", furação 5x114.3, de raios com lábio.'],
    tip: 'Estas tenho de ser eu a escolher, o estilo conta muito 😄',
    priceLabel: '≈ 600–1.200 €',
    price: 900,
    where: [{ label: 'Ver ideias de jantes', url: 'https://www.google.com/search?q=MX-5+NC+17+inch+lip+wheels+JDM&tbm=isch' }],
    spot: { x: 152, y: 232 },
    bulb: BULBS.amber,
  },
  {
    id: 'pneus',
    title: 'Pneus 205/45 R17',
    short: 'Para as jantes novas.',
    why: 'Se vierem jantes de 17", vêm com elas pneus novos.',
    buy: ['4 pneus 205/45 R17 desportivos de estrada (por exemplo Michelin ou Continental).'],
    priceLabel: '≈ 350–600 €',
    price: 475,
    where: [{ label: 'Procurar pneus', url: 'https://www.google.com/search?q=pneus+205%2F45+R17+Michelin+Pilot+Sport' }],
    spot: { x: 652, y: 236 },
    bulb: BULBS.white,
  },
  {
    id: 'carplay',
    title: 'Rádio CarPlay',
    short: 'Mapas e música no ecrã do carro.',
    why: 'Música, mapas e chamadas no ecrã, sem andar com o telemóvel na mão.',
    buy: ['Rádio 2-DIN com CarPlay e Android Auto, moldura para MX-5 NC e adaptador dos comandos do volante.'],
    priceLabel: '≈ 300–600 €',
    price: 450,
    where: [{ label: 'Procurar kits CarPlay', url: 'https://www.google.com/search?q=r%C3%A1dio+2+DIN+CarPlay+Mazda+MX-5+NC+moldura' }],
    spot: { x: 404, y: 132 },
    bulb: BULBS.green,
  },
]

export const allGifts: Gift[] = [...forMe, ...forCar, ...dreams]
