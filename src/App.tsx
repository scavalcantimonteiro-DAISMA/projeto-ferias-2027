import { useState } from 'react';
import {
  Plane,
  Car,
  Calendar,
  Users,
  AlertTriangle,
  MapPin,
  Baby,
  Compass,
  ExternalLink,
  XCircle,
  Building2,
  Utensils,
  CheckCircle2,
  ShoppingBag,
  Clock,
  Coffee,
  Ticket
} from 'lucide-react';

type TabKey = 'flights' | 'itinerary' | 'hotels' | 'cars' | 'restaurants';

interface HotelSearchStop {
  id: string;
  city: string;
  datesLabel: string;
  checkin: string;
  checkout: string;
  nights: number;
  purpose: string;
  lateCheckinWarning?: string;
  suggestions: {
    name: string;
    neighborhood: string;
    estimatedNote: string;
    highlights: string[];
  }[];
  bookingUrl: string;
  googleHotelsUrl: string;
}

const CONFIRMED_TRIP = {
  decolarReservation: '570211365700',
  golLocator: 'YUKITY',
  paidTotal: 3935,
  passengers: [
    { name: 'Saulo Monteiro', type: 'Adulto', eTicket: '1272316926514' },
    { name: 'Marcela Monteiro', type: 'Adulto', eTicket: '1272316926516' },
    { name: 'Isaac Monteiro', type: 'Criança (5 anos)', eTicket: '1272316926519' },
    { name: 'Davi Monteiro', type: 'Criança (2,5 anos)', eTicket: '1272316926521' }
  ],
  outbound: [
    {
      flight: 'GOL 1589',
      date: 'Sex. 23/04/2027',
      from: 'REC (Recife - Guararapes)',
      depTime: '18:10',
      to: 'GRU (São Paulo - Guarulhos)',
      arrTime: '21:30',
      duration: '3h20'
    },
    {
      flight: 'GOL 1182',
      date: 'Sex. 23/04 ➔ Sáb. 24/04/2027',
      from: 'GRU (São Paulo - Guarulhos)',
      depTime: '22:50',
      to: 'IGU (Foz do Iguaçu - Cataratas)',
      arrTime: '00:35',
      duration: '1h45'
    }
  ],
  inbound: [
    {
      flight: 'GOL 1113',
      date: 'Dom. 02/05/2027',
      from: 'CWB (Curitiba - Afonso Pena)',
      depTime: '12:20',
      to: 'CGH (São Paulo - Congonhas)',
      arrTime: '13:20',
      duration: '1h00'
    },
    {
      flight: 'GOL 1620',
      date: 'Dom. 02/05/2027',
      from: 'CGH (São Paulo - Congonhas)',
      depTime: '14:25',
      to: 'REC (Recife - Guararapes)',
      arrTime: '17:30',
      duration: '3h05'
    }
  ]
};

function buildBookingUrl(cityQuery: string, checkin: string, checkout: string, maxPrice = 280) {
  const encodedCity = encodeURIComponent(cityQuery);
  // 2 adultos + 2 crianças (5 e 2 anos), café da manhã incluído (mealplan=1) e preço máx por noite
  return `https://www.booking.com/searchresults.pt-br.html?ss=${encodedCity}&checkin=${checkin}&checkout=${checkout}&group_adults=2&no_rooms=1&group_children=2&age=5&age=2&nflt=mealplan%3D1%3Bprice%3DBRL-min-${maxPrice}-1`;
}

function buildGoogleHotelsUrl(cityQuery: string, checkin: string, checkout: string) {
  const q = encodeURIComponent(`hotéis com café da manhã em ${cityQuery} até 280 reais`);
  return `https://www.google.com/travel/hotels?q=${q}&dates=${checkin}_${checkout}&adults=2&children=2`;
}

const HOTEL_STOPS: HotelSearchStop[] = [
  {
    id: 'foz',
    city: 'Foz do Iguaçu (PR)',
    datesLabel: 'Sex 23/04 (madrugada) ➔ Seg 26/04/2027',
    checkin: '2027-04-23',
    checkout: '2027-04-26',
    nights: 3,
    purpose: 'Base para Cataratas, Parque das Aves, Itaipu e Compras no Paraguai na segunda-feira (26/04).',
    lateCheckinWarning:
      'Seu voo pousa às 00h35 de sábado (24/04). A diária precisa começar na sexta (23/04) e é essencial avisar o hotel sobre o check-in de madrugada.',
    suggestions: [
      {
        name: 'Tarobá Express Hotel',
        neighborhood: 'Centro de Foz',
        estimatedNote: 'Faixa econômica familiar • Café da manhã incluído',
        highlights: ['Café da manhã bem avaliado', 'Fácil acesso à Ponte da Amizade (Paraguai)', 'Estacionamento']
      },
      {
        name: 'Pousada Evelina / Pousada Quati',
        neighborhood: 'Centro / Vila Yolanda',
        estimatedNote: 'Pousada simples • Quarto quádruplo familiar',
        highlights: ['Ambiente familiar tranquilo', 'Café da manhã caseiro', 'Bom custo-benefício']
      },
      {
        name: 'Ibis Foz do Iguaçu (ou similar econômico)',
        neighborhood: 'Centro',
        estimatedNote: 'Recepção 24h garantida (ótimo p/ chegada 00h35)',
        highlights: ['Check-in sem estresse na madrugada', 'Perto de restaurantes e mercados', 'Cama extra / berço']
      }
    ],
    bookingUrl: buildBookingUrl('Foz do Iguaçu, Paraná', '2027-04-23', '2027-04-26', 280),
    googleHotelsUrl: buildGoogleHotelsUrl('Foz do Iguaçu', '2027-04-23', '2027-04-26')
  },
  {
    id: 'cascavel-guarapuava',
    city: 'Parada na Estrada: Guarapuava ou Cascavel (PR)',
    datesLabel: 'Seg 26/04 ➔ Ter 27/04/2027',
    checkin: '2027-04-26',
    checkout: '2027-04-27',
    nights: 1,
    purpose:
      'Para não dirigir 9h direto de Foz a Pomerode com as crianças: durma 1 noite no meio do caminho (Cascavel fica a 2h de Foz; Guarapuava divide a viagem ao meio: 4h30 na segunda + 4h30 na terça até Pomerode).',
    suggestions: [
      {
        name: 'Ibis Guarapuava / Grande Hotel Guarapuava',
        neighborhood: 'Guarapuava (divide a estrada ao meio)',
        estimatedNote: 'Diária econômica • Café da manhã incluso',
        highlights: ['4h30 de Foz e 4h30 até Pomerode', 'Parque do Lago perto para esticar as pernas', 'Recepção 24h']
      },
      {
        name: 'Ibis Cascavel / Hotel Maestro',
        neighborhood: 'Cascavel (só 2h de Foz)',
        estimatedNote: 'Ideal se quiser dirigir pouco após as compras',
        highlights: ['Zoológico Municipal gratuito na terça de manhã', 'Perto da BR-277', 'Café da manhã incluso']
      }
    ],
    bookingUrl: buildBookingUrl('Guarapuava, Paraná', '2027-04-26', '2027-04-27', 280),
    googleHotelsUrl: buildGoogleHotelsUrl('Guarapuava PR', '2027-04-26', '2027-04-27')
  },
  {
    id: 'pomerode',
    city: 'Pomerode (SC) — Atrações Kids Imperdíveis',
    datesLabel: 'Ter 27/04 ➔ Qui 29/04/2027',
    checkin: '2027-04-27',
    checkout: '2027-04-29',
    nights: 2,
    purpose:
      'A cidade mais alemã do Brasil e um paraíso para crianças de 2 e 5 anos: Zoo Pomerode, Vila Encantada (Dinossauros) e Alles Park (Vila da Neve). Fica a apenas 2h30 de Curitiba!',
    suggestions: [
      {
        name: 'Pousada De Maas',
        neighborhood: 'Centro / Próximo ao Zoo',
        estimatedNote: 'Pousada familiar simples • Café colonial',
        highlights: ['Quarto família amplo', 'Café da manhã incluso', 'Perto do Zoo e Vila Encantada']
      },
      {
        name: 'Pousada Pomerode / Pousada Casa Branca',
        neighborhood: 'Centro / Testo Rega',
        estimatedNote: 'Estilo enxaimel acolhedor • Diária econômica',
        highlights: ['Jardim para as crianças brincarem', 'Estacionamento gratuito', 'Café da manhã caseiro']
      },
      {
        name: 'Hotel Bergblick / Pousadas Familiares',
        neighborhood: 'Centro de Pomerode',
        estimatedNote: 'Fácil acesso a pé aos restaurantes e parques',
        highlights: ['Ambiente super seguro', 'Ótimo custo-benefício fora da alta temporada de inverno']
      }
    ],
    bookingUrl: buildBookingUrl('Pomerode, Santa Catarina', '2027-04-27', '2027-04-29', 280),
    googleHotelsUrl: buildGoogleHotelsUrl('Pomerode SC', '2027-04-27', '2027-04-29')
  },
  {
    id: 'curitiba',
    city: 'Curitiba (PR) — 3 Noites Finais',
    datesLabel: 'Qui 29/04 ➔ Dom 02/05/2027',
    checkin: '2027-04-29',
    checkout: '2027-05-02',
    nights: 3,
    purpose: '3 dias completos em Curitiba: Jardim Botânico, Parque Barigui, Tanguá, Trem da Serra/Morretes e restaurantes temáticos.',
    suggestions: [
      {
        name: 'Go Inn Curitiba',
        neighborhood: 'Centro',
        estimatedNote: 'Econômico e moderno • Café da manhã incluso',
        highlights: ['Quartos família conjugados/amplos', 'Fácil saída para os parques e aeroporto', 'Ótimo custo-benefício']
      },
      {
        name: 'Ibis Budget / Ibis Curitiba Centro Cívico',
        neighborhood: 'Centro / Centro Cívico',
        estimatedNote: 'Perto do Museu do Olho (MON) e Bosque',
        highlights: ['Localização estratégica para os parques', 'Recepção 24h', 'Café da manhã cedo']
      },
      {
        name: 'Hotel Pinheiros / Pousadas em Santa Felicidade',
        neighborhood: 'Santa Felicidade / Batel',
        estimatedNote: 'Tranquilo e perto dos restaurantes familiares',
        highlights: ['Estacionamento amplo', 'Acesso rápido ao Parque Barigui e Tanguá', 'Ambiente familiar']
      }
    ],
    bookingUrl: buildBookingUrl('Curitiba, Paraná', '2027-04-29', '2027-05-02', 280),
    googleHotelsUrl: buildGoogleHotelsUrl('Curitiba PR', '2027-04-29', '2027-05-02')
  }
];

const ITINERARY_DAYS = [
  {
    day: 'Sex 23/04 ➔ Sáb 24/04',
    city: 'Recife ➔ Foz do Iguaçu',
    badge: 'Embarque + Chegada Madrugada',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    plan: [
      'Embarque em Recife às 18:10 (GOL 1589), conexão em Guarulhos (1h20) e pouso em Foz às 00:35 de sábado.',
      'Check-in de madrugada no hotel em Foz (reserve a diária começando na sexta 23/04 e avise o hotel).'
    ]
  },
  {
    day: 'Sáb 24/04 (Dia 1 em Foz)',
    city: 'Foz do Iguaçu (PR)',
    badge: 'Cataratas + Parque das Aves',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    plan: [
      'Manhã: Descansar até ~08h30. Se não pegou o carro na madrugada, retire o carro pela manhã.',
      'Tarde: Parque das Aves (araras e tucanos bem pertinho das crianças) + Cataratas do Iguaçu (ônibus interno + passarela plana, dá para ir de carrinho).',
      'Fim de tarde: Marco das 3 Fronteiras (parquinho infantil ótimo e apresentações culturais).'
    ]
  },
  {
    day: 'Dom 25/04 (Dia 2 em Foz)',
    city: 'Foz do Iguaçu (PR)',
    badge: 'Itaipu + Dinossauros',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    plan: [
      'Manhã: Usina de Itaipu (passeio Itaipu Panorâmica ou Refúgio Biológico Bela Vista, com animais e trilha leve).',
      'Tarde: Dreams Park Show — Vale dos Dinossauros (dinossauros em tamanho real que se mexem e fazem som; crianças de 2,5 e 5 anos adoram).'
    ]
  },
  {
    day: 'Seg 26/04 (Dia 3: Compras + Estrada)',
    city: 'Foz / Paraguai ➔ Guarapuava ou Cascavel (PR)',
    badge: 'Compras Paraguai + Parada Estrada',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    plan: [
      '07h30 às 13h30: Compras em Ciudad del Este (Paraguai). Na segunda-feira é mais tranquilo que no sábado! Atravesse de van/Uber/táxi (locadoras não autorizam entrar no Paraguai com o carro alugado).',
      '14h30/15h00: Almoce em Foz e pegue a BR-277. Se quiser dirigir só 2h, durma em Cascavel (140 km). Se quiser dividir a viagem ao meio rumo a Pomerode, siga até Guarapuava (~4h30 / 385 km).'
    ]
  },
  {
    day: 'Ter 27/04 (Chegada em Pomerode)',
    city: 'Guarapuava/Cascavel ➔ Pomerode (SC)',
    badge: 'Estrada + Vila Encantada',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    plan: [
      'Manhã: Se dormiu em Cascavel, passe rápido no Zoológico Municipal gratuito (08h30–10h00). Saindo de Guarapuava, são ~4h30 até Pomerode (via União da Vitória / São Bento do Sul).',
      'Tarde em Pomerode: Check-in na pousada + passeio no Centro Enxaimel e Vila Encantada (parque temático com dinossauros gigantes e área de brincadeiras ao ar livre).'
    ]
  },
  {
    day: 'Qua 28/04 (Dia Inteiro em Pomerode)',
    city: 'Pomerode (SC)',
    badge: 'Zoo Pomerode + Alles Park (Neve)',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    plan: [
      'Manhã: Zoo Pomerode (um dos melhores zoológicos do Brasil para crianças de 2 e 5 anos — plano, sombreado e fácil de andar com carrinho).',
      'Tarde: Alles Park Pomerode (Vila da Neve com neve de verdade para brincar, carrossel, infláveis gigantes e kinderplatz) + parada na Fábrica de Chocolates Nugali (degustação e tour).'
    ]
  },
  {
    day: 'Qui 29/04 (Dia 1 em Curitiba)',
    city: 'Pomerode ➔ Curitiba (PR)',
    badge: '180 km (2h30) + Jardim Botânico',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    plan: [
      'Manhã: Passeio rápido pela Rota do Enxaimel e saída tranquila às 09h30 rumo a Curitiba pela BR-101/BR-376 (~2h30 de viagem!).',
      'Tarde em Curitiba: Chegada para o almoço + Check-in no hotel + Jardim Botânico de Curitiba (estufa famosa e gramado plano) + Museu Oscar Niemeyer (Museu do Olho).'
    ]
  },
  {
    day: 'Sex 30/04 (Dia 2 em Curitiba)',
    city: 'Curitiba (PR)',
    badge: 'Parques + Capivaras',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    plan: [
      'Manhã: Parque Tanguá (mirante lindo e cascata) + Ópera de Arame (passarela sobre o lago com peixes).',
      'Tarde: Parque Barigui (parquinho infantil grande e capivaras soltas no gramado) + Bosque Alemão (trilha curtinha da história de João e Maria).'
    ]
  },
  {
    day: 'Sáb 01/05 (Dia 3 em Curitiba)',
    city: 'Curitiba / Morretes (PR)',
    badge: 'Feriado • Trem da Serra ou Zoo',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    plan: [
      'Opção A (Clássico): Passeio de Trem da Serra do Mar até Morretes (3h30 descendo a serra por pontes e cachoeiras — mágico para crianças, almoço de Barreado e volta de van).',
      'Opção B (Mais leve de carro): Zoológico de Curitiba (gratuito, enorme) + Parque São Lourenço + noite em restaurante temático infantil.'
    ]
  },
  {
    day: 'Dom 02/05 (Retorno a Recife)',
    city: 'Curitiba ➔ Recife',
    badge: 'Devolução Carro + Embarque 12:20',
    badgeColor: 'bg-slate-200 text-slate-800 border-slate-300',
    plan: [
      '09h30: Sair do hotel rumo ao Aeroporto Afonso Pena (CWB) para devolver o carro com calma até 10h20.',
      '12:20: Voo GOL 1113 (CWB ➔ CGH) + GOL 1620 (CGH ➔ REC), pousando no Recife às 17:30.'
    ]
  }
];

const RESTAURANTS = {
  foz: [
    {
      name: 'Barracão Restaurante',
      category: 'Em Conta • Comida Caseira',
      highlight: 'Buffet livre farto de comida mineira/caseira com ótimo preço e espaço amplo para famílias.',
      priceRange: '~R$ 45 a R$ 59 / adulto (criança pequena paga metade ou isenta)',
      address: 'Av. Silvio Américo Sasdelli, 1010 - Foz'
    },
    {
      name: 'Búfalo Branco / Porto Canoas',
      category: 'Experiência na Catarata',
      highlight: 'O Porto Canoas fica dentro do Parque das Cataratas de frente para o rio — prático no dia do passeio.',
      priceRange: '~R$ 85 a R$ 115 / adulto',
      address: 'Parque Nacional / Centro - Foz'
    },
    {
      name: 'Hamburguerias & Espaço Kids na Av. Jorge Schimmelpfeng',
      category: 'Lanche Rápido',
      highlight: 'Várias opções de pizzarias e lanches práticos no centro perto dos hotéis econômicos.',
      priceRange: '~R$ 35 a R$ 60 / pessoa',
      address: 'Centro - Foz do Iguaçu'
    }
  ],
  estrada: [
    {
      name: 'Torten Paradies (Pomerode)',
      category: 'Café Colonial & Em Conta',
      highlight: 'Um dos cafés coloniais e almoços mais famosos e econômicos de Pomerode, ótimo para famílias com crianças.',
      priceRange: '~R$ 45 a R$ 70 / pessoa',
      address: 'Rua XV de Novembro, 211 - Centro, Pomerode'
    },
    {
      name: 'Restaurantes do Alles Park & Centro Enxaimel (Pomerode)',
      category: 'Temático Alemão • Kids',
      highlight: 'Lanches rápidos, pratos típicos e área segura para os pequenos brincarem entre um passeio e outro.',
      priceRange: '~R$ 40 a R$ 75 / pessoa',
      address: 'Av. 21 de Janeiro - Centro, Pomerode'
    }
  ],
  curitiba: [
    {
      name: 'Cara de Pizza (Temático Show Infantil)',
      category: 'Temático Kids • Pizzaria',
      highlight: 'Personagens infantis fazem show durante o jantar e há brinquedoteca grande para crianças de 2 a 8 anos.',
      priceRange: '~R$ 79 a R$ 99 / adulto',
      address: 'Av. Manoel Ribas - Mercês / Santa Felicidade'
    },
    {
      name: 'Kandos Grill / Restaurante Madalosso',
      category: 'Em Conta & Tradicional',
      highlight: 'Em Santa Felicidade: o Madalosso (ou o Velho Madalosso, mais em conta) serve rodízio de massas e frango que crianças amam.',
      priceRange: '~R$ 65 a R$ 95 / adulto (criança até 5 anos geralmente isenta)',
      address: 'Av. Manoel Ribas - Santa Felicidade'
    },
    {
      name: 'Hard Rock Cafe Curitiba ou Parque Barigui (Quiosques)',
      category: 'Temático / Prático',
      highlight: 'Excelente opção de hambúrguer/lanche após os parques da tarde.',
      priceRange: '~R$ 50 a R$ 90 / pessoa',
      address: 'Batel / Parque Barigui - Curitiba'
    }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('itinerary');

  // Links pré-preenchidos para aluguel de carro (IGU -> CWB)
  const rentcarsUrl =
    'https://www.rentcars.com/pt-br/busca?pickup=IGU&dropoff=CWB&pickupDate=2027-04-24&pickupTime=09:00&dropoffDate=2027-05-02&dropoffTime=10:00';

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans pb-20 selection:bg-sky-500 selection:text-white">
      {/* Barra Superior de Viagem Confirmada */}
      <div className="bg-emerald-700 text-white px-4 py-2.5 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200 shrink-0" />
            <span className="font-bold">Passagens Confirmadas!</span>
            <span className="text-emerald-200 hidden sm:inline">•</span>
            <span className="bg-emerald-800/80 px-2.5 py-0.5 rounded-md font-mono font-bold">
              Decolar: {CONFIRMED_TRIP.decolarReservation} | GOL: {CONFIRMED_TRIP.golLocator}
            </span>
          </div>
          <div className="text-emerald-100 font-medium">
            23/04/2027 ➔ 02/05/2027 • 4 Passageiros • Pago: R$ 3.935
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="max-w-6xl mx-auto px-4 pt-6 pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white p-1 shadow-md border border-slate-200/80 flex items-center justify-center shrink-0">
              <img src="/logo.svg" alt="SCM Férias 2027" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold uppercase tracking-wider mb-1">
                <Compass className="w-3 h-3" />
                Guia Oficial da Viagem • Família Monteiro
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Foz + Compras ➔ Pomerode (SC) ➔ Curitiba
              </h1>
              <p className="text-slate-500 text-xs md:text-sm mt-0.5">
                Planejamento completo com hotéis até R$ 280/dia (c/ café), carro IGU ➔ CWB e passeios para as crianças.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white border border-slate-200 p-3 rounded-2xl shadow-xs shrink-0">
            <div className="p-2.5 bg-sky-50 text-sky-600 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="font-bold text-slate-800">4 Passageiros</div>
              <div className="text-slate-500">Saulo, Marcela, Isaac (5) e Davi (2,5)</div>
            </div>
          </div>
        </div>

        {/* Abas de Navegação */}
        <div className="flex gap-2 border-b border-slate-200 mt-6 overflow-x-auto pb-2 text-sm font-medium">
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all shrink-0 ${
              activeTab === 'itinerary'
                ? 'bg-sky-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <MapPin className="w-4 h-4" />
            Roteiro & Passeios
          </button>
          <button
            onClick={() => setActiveTab('hotels')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all shrink-0 ${
              activeTab === 'hotels'
                ? 'bg-sky-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Building2 className="w-4 h-4" />
            Hotéis até R$ 280/dia
          </button>
          <button
            onClick={() => setActiveTab('cars')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all shrink-0 ${
              activeTab === 'cars'
                ? 'bg-sky-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Car className="w-4 h-4" />
            Aluguel de Carro (IGU ➔ CWB)
          </button>
          <button
            onClick={() => setActiveTab('flights')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all shrink-0 ${
              activeTab === 'flights'
                ? 'bg-sky-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Plane className="w-4 h-4" />
            Meus Voos (GOL)
          </button>
          <button
            onClick={() => setActiveTab('restaurants')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all shrink-0 ${
              activeTab === 'restaurants'
                ? 'bg-sky-600 text-white font-semibold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Utensils className="w-4 h-4" />
            Restaurantes Kids
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-4">
        {/* ABA 1: ROTEIRO & PASSEIOS */}
        {activeTab === 'itinerary' && (
          <div className="space-y-6">
            {/* Resumo dos 3 Blocos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-emerald-200 rounded-2xl p-4 shadow-xs">
                <span className="text-[11px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  Bloco 1 • 3 Noites (23/04 a 26/04)
                </span>
                <h3 className="font-extrabold text-slate-900 text-base mt-2 flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-emerald-600" />
                  Foz + Compras na Segunda
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Sábado e Domingo nos parques (Cataratas, Aves, Itaipu, Dinossauros). Segunda de manhã: compras no Paraguai e saída às 15h.
                </p>
              </div>

              <div className="bg-white border border-indigo-200 rounded-2xl p-4 shadow-xs">
                <span className="text-[11px] font-bold uppercase text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                  Bloco 2 • 3 Noites (26/04 a 29/04)
                </span>
                <h3 className="font-extrabold text-slate-900 text-base mt-2 flex items-center gap-1.5">
                  <Baby className="w-4 h-4 text-indigo-600" />
                  Parada Estrada + Pomerode (SC)
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  1 noite no caminho (Guarapuava ou Cascavel) + 2 noites em Pomerode (Zoo Pomerode, Vila Encantada dos Dinossauros e Alles Park).
                </p>
              </div>

              <div className="bg-white border border-sky-200 rounded-2xl p-4 shadow-xs">
                <span className="text-[11px] font-bold uppercase text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-full">
                  Bloco 3 • 3 Noites (29/04 a 02/05)
                </span>
                <h3 className="font-extrabold text-slate-900 text-base mt-2 flex items-center gap-1.5">
                  <Ticket className="w-4 h-4 text-sky-600" />
                  3 Dias em Curitiba
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Jardim Botânico, Parque Barigui (capivaras), Tanguá, Ópera de Arame e opção do Trem da Serra até Morretes no sábado.
                </p>
              </div>
            </div>

            {/* Roteiro Dia a Dia */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-7 shadow-xs">
              <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2 mb-5">
                <Calendar className="w-5 h-5 text-sky-600" />
                Roteiro Dia a Dia Sugerido (23/04 a 02/05/2027)
              </h2>

              <div className="space-y-4">
                {ITINERARY_DAYS.map((item, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div>
                        <span className="font-extrabold text-slate-900 text-sm md:text-base">{item.day}</span>
                        <span className="text-slate-400 mx-2">•</span>
                        <span className="text-sky-700 font-bold text-xs md:text-sm">{item.city}</span>
                      </div>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    </div>
                    <ul className="space-y-1.5 text-xs md:text-sm text-slate-700">
                      {item.plan.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-sky-600 font-bold mt-0.5">•</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ABA 2: HOTÉIS ATÉ R$ 280/DIA COM CAFÉ */}
        {activeTab === 'hotels' && (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs md:text-sm text-amber-900">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Transparência nos valores:</strong> As sugestões abaixo são referências de hotéis/pousadas simples e familiares. Para ver a disponibilidade e o valor exato ao vivo para <strong>2 adultos + 2 crianças (5 e 2 anos)</strong>, clique nos botões de cada cidade — eles já abrem o <strong>Booking.com filtrado até R$ 280/diária com café da manhã</strong> nas datas exatas da sua viagem!
              </div>
            </div>

            <div className="space-y-5">
              {HOTEL_STOPS.map((stop) => (
                <div key={stop.id} className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-xs">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 bg-sky-100 text-sky-800 text-xs font-bold rounded-full">
                          {stop.nights} {stop.nights === 1 ? 'noite' : 'noites'}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">{stop.datesLabel}</span>
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-1">{stop.city}</h3>
                      <p className="text-xs text-slate-600 mt-0.5">{stop.purpose}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 shrink-0">
                      <a
                        href={stop.bookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs"
                      >
                        <Coffee className="w-3.5 h-3.5" />
                        <span>Buscar até R$ 280 c/ Café (Booking)</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={stop.googleHotelsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5 border border-slate-200"
                      >
                        <span>Google Hotéis</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {stop.lateCheckinWarning && (
                    <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-start gap-2">
                      <Clock className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Atenção à chegada de madrugada:</strong> {stop.lateCheckinWarning}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    {stop.suggestions.map((hotel, i) => (
                      <div key={i} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/70">
                        <div className="text-[11px] font-bold text-emerald-700">{hotel.neighborhood}</div>
                        <h4 className="font-bold text-slate-900 text-sm mt-0.5">{hotel.name}</h4>
                        <p className="text-[11px] text-slate-500 mt-1">{hotel.estimatedNote}</p>
                        <ul className="mt-2.5 space-y-1 text-xs text-slate-700">
                          {hotel.highlights.map((h, j) => (
                            <li key={j} className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA 3: ALUGUEL DE CARRO (IGU -> CWB) */}
        {activeTab === 'cars' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  Retirada em Foz (IGU) ➔ Devolução em Curitiba (CWB)
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                  Estratégia do Carro para a Família (8 diárias)
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Como você comprou passagem Multidestino, a devolução em cidade diferente inclui uma taxa de retorno da locadora. Use os links abaixo para comparar <strong>Localiza, Movida e Unidas</strong> já com as datas e aeroportos corretos.
                </p>
              </div>

              {/* Dica de Ouro da Madrugada */}
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-xs md:text-sm text-sky-900 space-y-1.5">
                <div className="font-extrabold flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-sky-600" />
                  Dica para economizar 1 diária na chegada (Sáb 24/04 às 00:35):
                </div>
                <p>
                  Muitas locadoras fecham o balcão às 23h00 ou cobram taxa de madrugada. Vale pegar um Uber do aeroporto para o hotel em Foz à 00h45 e <strong>retirar o carro às 09h00 da manhã de sábado (24/04)</strong>, devolvendo no <strong>domingo (02/05) às 10h00</strong> em Curitiba (exatamente 8 diárias!).
                </p>
              </div>

              {/* Regras de Porta-Malas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-emerald-200 bg-emerald-50/40 rounded-2xl p-5">
                  <h3 className="font-bold text-emerald-900 text-sm flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Categorias Recomendadas (Porta-malas grande)
                  </h3>
                  <ul className="text-xs text-slate-700 space-y-1.5">
                    <li>• <strong>Sedan Médio/Compacto:</strong> VW Virtus, Chevrolet Onix Plus, Fiat Cronos ou HB20S (~470L a 520L — cabe malas + carrinho de bebê + compras do Paraguai).</li>
                    <li>• <strong>SUV Compacto:</strong> Chevrolet Tracker, VW T-Cross, Hyundai Creta (mais conforto na BR-277).</li>
                    <li>• <strong>Cadeirinhas:</strong> Leve as suas no voo (despacho gratuito pela regra infantil, economiza ~R$ 45/dia por cadeirinha na locadora).</li>
                  </ul>
                </div>

                <div className="border border-rose-200 bg-rose-50/40 rounded-2xl p-5">
                  <h3 className="font-bold text-rose-900 text-sm flex items-center gap-2 mb-2">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    Modelos Proibidos para esta Viagem
                  </h3>
                  <ul className="text-xs text-slate-700 space-y-1.5">
                    <li>• <strong>Fiat Mobi e Renault Kwid:</strong> Porta-malas (~200L a 290L) não comporta bagagens de 4 pessoas + carrinho + compras + 2 cadeirinhas instaladas atrás.</li>
                    <li>• <strong>Atenção Paraguai:</strong> Locadoras brasileiras <strong>não autorizam</strong> entrar no Paraguai com o carro alugado (o seguro não cobre). Na segunda-feira de compras, vá de Uber/van até a Ponte da Amizade!</li>
                  </ul>
                </div>
              </div>

              {/* Links de Cotação Real */}
              <div className="pt-2">
                <h3 className="text-sm font-bold text-slate-800 mb-3">Consultar Preço Real ao Vivo (24/04/2027 IGU ➔ 02/05/2027 CWB):</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <a
                    href={rentcarsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-sky-600 hover:bg-sky-700 text-white rounded-2xl font-bold text-xs flex items-center justify-between shadow-xs"
                  >
                    <span>Comparar Todas (Rentcars)</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.localiza.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-2xl font-bold text-xs flex items-center justify-between"
                  >
                    <span>Site Oficial Localiza</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.movida.com.br"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-orange-50 hover:bg-orange-100 text-orange-900 border border-orange-200 rounded-2xl font-bold text-xs flex items-center justify-between"
                  >
                    <span>Site Oficial Movida</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.unidas.com.br"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 rounded-2xl font-bold text-xs flex items-center justify-between"
                  >
                    <span>Site Oficial Unidas</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABA 4: MEUS VOOS CONFIRMADOS */}
        {activeTab === 'flights' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Bilhetes Emitidos • Multidestino GOL
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                    Reserva Decolar {CONFIRMED_TRIP.decolarReservation} • Código GOL {CONFIRMED_TRIP.golLocator}
                  </h2>
                </div>
                <a
                  href="https://www.voegol.com.br"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs shrink-0"
                >
                  <span>Gerenciar na GOL (Código {CONFIRMED_TRIP.golLocator})</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Trechos */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-sky-200 bg-sky-50/40 rounded-2xl p-5 space-y-4">
                  <div className="font-extrabold text-sky-900 text-sm">
                    Trecho 1: Ida (Recife ➔ Foz do Iguaçu) • Conexão 1h20 em GRU
                  </div>
                  {CONFIRMED_TRIP.outbound.map((leg, i) => (
                    <div key={i} className="bg-white border border-sky-100 rounded-xl p-3.5 text-xs space-y-1">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{leg.flight}</span>
                        <span className="text-sky-700">{leg.date}</span>
                      </div>
                      <div className="text-slate-600">
                        <strong>{leg.depTime}</strong> {leg.from} ➔ <strong>{leg.arrTime}</strong> {leg.to} ({leg.duration})
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border border-emerald-200 bg-emerald-50/40 rounded-2xl p-5 space-y-4">
                  <div className="font-extrabold text-emerald-900 text-sm">
                    Trecho 2: Volta (Curitiba ➔ Recife) • Conexão 1h05 em CGH
                  </div>
                  {CONFIRMED_TRIP.inbound.map((leg, i) => (
                    <div key={i} className="bg-white border border-emerald-100 rounded-xl p-3.5 text-xs space-y-1">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{leg.flight}</span>
                        <span className="text-emerald-700">{leg.date}</span>
                      </div>
                      <div className="text-slate-600">
                        <strong>{leg.depTime}</strong> {leg.from} ➔ <strong>{leg.arrTime}</strong> {leg.to} ({leg.duration})
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Passageiros */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Passageiros & eTickets</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {CONFIRMED_TRIP.passengers.map((p, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
                      <div className="font-bold text-slate-900">{p.name}</div>
                      <div className="text-slate-500">{p.type}</div>
                      <div className="text-[11px] font-mono text-slate-600 mt-1">eTicket: {p.eTicket}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABA 5: RESTAURANTES KIDS & EM CONTA */}
        {activeTab === 'restaurants' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  Gastronomia Lúdica & Econômica
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
                  Restaurantes Temáticos & Em Conta para a Família
                </h2>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  Foz do Iguaçu (PR)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {RESTAURANTS.foz.map((r, i) => (
                    <div key={i} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/70 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                          {r.category}
                        </span>
                        <h4 className="font-bold text-slate-900 text-base mt-2">{r.name}</h4>
                        <p className="text-xs text-slate-600 mt-1">{r.highlight}</p>
                        <span className="text-[11px] text-slate-400 block mt-2">📍 {r.address}</span>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-200 text-xs font-bold text-slate-800">{r.priceRange}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-indigo-600" />
                  Pomerode (SC) & Parada na Estrada
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {RESTAURANTS.estrada.map((r, i) => (
                    <div key={i} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/70 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-indigo-800 bg-indigo-100 px-2 py-0.5 rounded-md">
                          {r.category}
                        </span>
                        <h4 className="font-bold text-slate-900 text-base mt-2">{r.name}</h4>
                        <p className="text-xs text-slate-600 mt-1">{r.highlight}</p>
                        <span className="text-[11px] text-slate-400 block mt-2">📍 {r.address}</span>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-200 text-xs font-bold text-slate-800">{r.priceRange}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-sky-600" />
                  Curitiba (PR)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {RESTAURANTS.curitiba.map((r, i) => (
                    <div key={i} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/70 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-sky-800 bg-sky-100 px-2 py-0.5 rounded-md">
                          {r.category}
                        </span>
                        <h4 className="font-bold text-slate-900 text-base mt-2">{r.name}</h4>
                        <p className="text-xs text-slate-600 mt-1">{r.highlight}</p>
                        <span className="text-[11px] text-slate-400 block mt-2">📍 {r.address}</span>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-200 text-xs font-bold text-slate-800">{r.priceRange}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
