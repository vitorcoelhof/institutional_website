export type StatusEmpreendimento = 'Em obras' | 'Entregue' | 'Lançamento'

export interface Empreendimento {
  id: string
  nome: string
  localizacao: string
  status: StatusEmpreendimento
  descricao: string
  descricaoCompleta: string
  imagem: string
  galeria: string[]
  tipologias: string[]
  fichaTecnica: {
    label: string
    valor: string
  }[]
  mapaUrl: string
  destaque: boolean
}

export const empreendimentos: Empreendimento[] = [
  {
    id: 'residencial-aurora',
    nome: 'Residencial Aurora',
    localizacao: 'Bairro Jardim, São Paulo - SP',
    status: 'Em obras',
    descricao: 'Apartamentos modernos com acabamento premium e infraestrutura completa de lazer.',
    descricaoCompleta:
      'O Residencial Aurora é um empreendimento de alto padrão localizado em uma das regiões mais valorizadas da cidade. Com fachada contemporânea e amplas áreas de lazer, os apartamentos foram projetados para oferecer conforto e qualidade de vida. Cada unidade conta com acabamentos de primeira linha, varandas espaçosas e vista privilegiada.',
    imagem: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    galeria: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    ],
    tipologias: ['2 quartos (68m²)', '3 quartos (92m²)', '3 quartos + suíte (115m²)'],
    fichaTecnica: [
      { label: 'Torres', valor: '2' },
      { label: 'Andares', valor: '18' },
      { label: 'Unidades', valor: '144' },
      { label: 'Vagas', valor: '1 a 2 por unidade' },
      { label: 'Previsão de entrega', valor: 'Dezembro 2025' },
    ],
    mapaUrl: 'https://maps.google.com/maps?q=São+Paulo&output=embed',
    destaque: true,
  },
  {
    id: 'torres-do-parque',
    nome: 'Torres do Parque',
    localizacao: 'Parque Verde, Campinas - SP',
    status: 'Entregue',
    descricao: 'Condomínio entregue com 200 unidades, área verde preservada e lazer completo.',
    descricaoCompleta:
      'O Torres do Parque foi concebido para integrar natureza e urbanidade. Localizado às margens de uma reserva ambiental, o empreendimento preserva a vegetação nativa e oferece trilhas ecológicas para os moradores. Com 200 unidades distribuídas em 4 torres, é um dos condomínios mais completos da região.',
    imagem: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    galeria: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80',
    ],
    tipologias: ['2 quartos (72m²)', '3 quartos (98m²)'],
    fichaTecnica: [
      { label: 'Torres', valor: '4' },
      { label: 'Andares', valor: '12' },
      { label: 'Unidades', valor: '200' },
      { label: 'Vagas', valor: '1 a 2 por unidade' },
      { label: 'Entregue em', valor: 'Junho 2023' },
    ],
    mapaUrl: 'https://maps.google.com/maps?q=Campinas&output=embed',
    destaque: true,
  },
  {
    id: 'village-central',
    nome: 'Village Central',
    localizacao: 'Centro, Ribeirão Preto - SP',
    status: 'Lançamento',
    descricao: 'Novo lançamento no coração da cidade, studios e apartamentos de 1 e 2 quartos.',
    descricaoCompleta:
      'O Village Central é o mais novo lançamento da empresa, estrategicamente localizado no centro de Ribeirão Preto. Com studios compactos e funcionais, o empreendimento foi desenvolvido para atender ao público jovem e investidores. Excelente potencial de valorização e rentabilidade para locação por temporada.',
    imagem: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80',
    galeria: [
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ],
    tipologias: ['Studio (32m²)', '1 quarto (48m²)', '2 quartos (65m²)'],
    fichaTecnica: [
      { label: 'Torres', valor: '1' },
      { label: 'Andares', valor: '22' },
      { label: 'Unidades', valor: '88' },
      { label: 'Vagas', valor: '1 por unidade' },
      { label: 'Previsão de entrega', valor: 'Março 2027' },
    ],
    mapaUrl: 'https://maps.google.com/maps?q=Ribeirão+Preto&output=embed',
    destaque: true,
  },
]
