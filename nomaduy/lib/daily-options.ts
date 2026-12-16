export const topics = [
  ['comprar-auto', 'Autos a nafta y eléctricos', 'Petrol and electric cars', 'Carros a gasolina e elétricos'],
  [
    'mascotas',
    'Hoteles y servicios para mascotas',
    'Pet boarding and care',
    'Hospedagem e serviços para pets',
  ],
  [
    'alimentacion',
    'Sin gluten y alimentación especial',
    'Gluten-free and specialty foods',
    'Sem glúten e alimentação especial',
  ],
]
export const cars = [
  ['Suzuki Alto', '1.0 GL M/T', 13990, '2020', 7850],
  ['Fiat Mobi', 'Like 1.0', 14390, '2023', 10900],
  ['Renault Kwid', 'Evolution 1.0 SCe', 14500, '2023', 9550],
  ['Citroën C3', '1.0 M/T Live', 15990, '2020', 10400],
  ['Suzuki Celerio', '1.0 GL M/T', 15990, '2020', 9450],
  ['Fiat Strada', 'Endurance Cabina Plus 1.3 M/T', 16490, '2022', 13650],
  ['Hyundai HB20', '1.0 Comfort M/T', 16990, '2022', 12000],
  ['Suzuki Swift', 'Hybrid 1.2 GL M/T', 16990, '2022', 12850],
  ['Fiat Argo', 'Endurance 1.3 M/T', 17990, '2023', 13300],
  ['Peugeot 208', 'Active 1.0 BVM5', 17990, '2022', 12000],
  ['Chevrolet Onix', 'LT 1.0', 18990, '2022', 12450],
  ['Nissan Versa', 'Drive Sense 1.6 M/T', 23990, '2022', 14950],
  ['Renault Duster', 'Intens Plus 1.6 SCe M/T', 24500, '2022', 14250],
  ['Toyota Yaris', 'Hatch 1.5 XLS CVT', 25990, '2023', 14500],
  ['Chevrolet Tracker', 'LT 1.2 Turbo A/T', 27990, '2022', 17450],
  ['Hyundai Creta', 'Safe 1.0 T-GDi A/T', 29990, '2023', 18400],
  ['Nissan Kicks', '1.0T Sense EDC', 31990, '2023', 18200],
  ['Honda HR-V', 'EX-L 1.5 CVT', 34900, '2022', 18300],
  ['Toyota Corolla', 'Hybrid XEI 1.8 e-CVT', 35990, '2020', 20750],
  ['Toyota Hilux', '2.7 VVT-i SR 4x2', 41990, '2020', 41850],
] as const

export function dailyListings(i: number) {
  const t = (es: string, en: string, pt: string) => [es, en, pt][i]
  return [
    [
      [
        'Malú Ranch',
        'https://www.maluranchhotelcanino.com/',
        t('Hotel canino en Montevideo', 'Dog boarding in Montevideo', 'Hotel para cães em Montevidéu'),
      ],
      [
        'Siete Perros',
        'https://sieteperros.uy/',
        t('Guardería y estadías para perros', 'Dog daycare and boarding', 'Creche e hospedagem para cães'),
      ],
      [
        'Purritos',
        'https://animaliahotels.com/uy/hoteles-para-mascotas/purritos/',
        t('Hotel para gatos en Malvín', 'Cat boarding in Malvín', 'Hotel para gatos em Malvín'),
      ],
      [
        'Laikacare',
        'https://care.laika.com.uy/',
        t(
          'Planes de salud para perros y gatos',
          'Health plans for cats and dogs',
          'Planos de saúde para cães e gatos',
        ),
      ],
    ],
    [
      [
        'Cero Gluten',
        'https://cerogluten.uy/collections/all',
        t('Alimentos sin gluten', 'Gluten-free groceries', 'Alimentos sem glúten'),
      ],
      [
        'Delishop',
        'https://delishop.com.uy/',
        t(
          'Filtros sin lactosa, sin azúcar, vegano y sin gluten',
          'Filters for lactose-free, sugar-free, vegan and gluten-free products',
          'Filtros sem lactose, sem açúcar, vegano e sem glúten',
        ),
      ],
      [
        'Ivy Cocina Vegana',
        'https://ivycocina.com/donde-comprar/',
        t(
          'Puntos de venta de comida vegana',
          'Where to buy vegan food',
          'Pontos de venda de alimentos veganos',
        ),
      ],
      [
        'Tienda Inglesa',
        'https://www.tiendainglesa.com.uy/supermercado/categoria/almacen/7852',
        t(
          'Buscá “leches sin lactosa” y elegí tu sucursal',
          'Search for “leches sin lactosa” and select a store',
          'Busque “leches sin lactosa” e selecione a loja',
        ),
      ],
      [
        'MSP',
        'https://www.gub.uy/ministerio-salud-publica/comunicacion/publicaciones/listado-empresas-elaboradoras-alimentos-libres-gluten',
        t(
          'Listado de elaboradores de alimentos libres de gluten',
          'Gluten-free food producer list',
          'Lista de produtores de alimentos sem glúten',
        ),
      ],
      [
        'MonteviData',
        'https://montevidata.montevideo.gub.uy/salud/alimentos-libres-de-gluten',
        t(
          'Registro de alimentos libres de gluten en Montevideo',
          'Montevideo gluten-free food registry',
          'Registro de alimentos sem glúten em Montevidéu',
        ),
      ],
    ],
  ]
}
export const electric = [
  ['Changan Lumin', 'EV', 11990],
  ['JMEV 3', '31,9 kWh', 15990, 2026, 14490, 14990],
  ['Geely EX2', 'Pro', 20790],
  ['BYD Seagull', 'EV380 GSi', 20990, 2025, 17200, 19400],
  ['GAC Aion UT', '44,12 kWh', 21990],
  ['Dongfeng Nammi', '430 EU', 22990, '2025–26', 18990, 19950],
  ['BYD New E2 X', 'GS', 25990, 2024, 18500, 21000],
  ['BYD Yuan Pro', 'GS', 27990, 2025, 23900, 24900],
  ['Geely EX5', 'Urban', 27990, 2026, 32500, 33500],
  ['Volvo EX30', 'Core E40', 39900],
] as const
