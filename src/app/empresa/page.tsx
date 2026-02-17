import type { Metadata } from 'next'
import Image from 'next/image'
import HeroSection from '@/components/HeroSection'
import SectionTitle from '@/components/SectionTitle'
import { Target, Eye, Heart, Building2, Users, Award, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Empresa',
  description: 'Conheça nossa história, missão e valores. Há mais de 20 anos construindo sonhos.',
}

const timeline = [
  { ano: '2003', titulo: 'Fundação', descricao: 'A empresa foi fundada com o objetivo de transformar o mercado imobiliário regional, entregando qualidade e inovação.' },
  { ano: '2007', titulo: 'Primeiro Grande Projeto', descricao: 'Entrega do Residencial Primavera com 80 unidades, marcando nossa consolidação no mercado.' },
  { ano: '2012', titulo: 'Expansão Regional', descricao: 'Início das operações em novas cidades, ampliando nossa presença para 3 estados.' },
  { ano: '2016', titulo: 'Prêmio Excelência', descricao: 'Reconhecidos como uma das melhores construtoras do ano pelo Sindicato da Construção Civil.' },
  { ano: '2020', titulo: 'Inovação Digital', descricao: 'Implementação de tecnologia BIM e tour virtual 360° para todos os empreendimentos.' },
  { ano: '2024', titulo: '+3.500 Famílias', descricao: 'Superamos a marca de 3.500 famílias atendidas, consolidando nossa liderança no setor.' },
]

const valores = [
  {
    icon: Target,
    titulo: 'Missão',
    descricao: 'Desenvolver empreendimentos imobiliários de alto padrão que transformem a qualidade de vida das famílias, com inovação, comprometimento e excelência na entrega.',
  },
  {
    icon: Eye,
    titulo: 'Visão',
    descricao: 'Ser a construtora mais admirada do Brasil, reconhecida pela qualidade dos empreendimentos, satisfação dos clientes e impacto positivo nas comunidades onde atuamos.',
  },
  {
    icon: Heart,
    titulo: 'Valores',
    descricao: 'Integridade, qualidade sem concessões, inovação contínua, respeito às pessoas e responsabilidade socioambiental em cada projeto que desenvolvemos.',
  },
]

const numeros = [
  { icon: Clock, label: 'Anos de mercado', value: '20+' },
  { icon: Building2, label: 'Empreendimentos entregues', value: '45+' },
  { icon: Users, label: 'Famílias atendidas', value: '3.500+' },
  { icon: Award, label: 'Prêmios conquistados', value: '12' },
]

export default function EmpresaPage() {
  return (
    <>
      <HeroSection
        title="Nossa História"
        subtitle="Mais de 20 anos transformando sonhos em realidade, com qualidade, inovação e compromisso com cada cliente."
        imageUrl="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80"
        height="medium"
      />

      {/* Sobre */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="Quem Somos"
                subtitle="Construímos não apenas imóveis — construímos histórias."
              />
              <p className="text-foreground-muted leading-relaxed mb-4">
                Fundada em 2003, nossa empresa surgiu da visão de um grupo de engenheiros apaixonados por transformar o mercado imobiliário. Desde o início, nosso compromisso foi entregar empreendimentos que aliam qualidade construtiva, design contemporâneo e localização estratégica.
              </p>
              <p className="text-foreground-muted leading-relaxed mb-4">
                Ao longo de mais de duas décadas, crescemos de uma pequena construtora regional para uma das empresas mais respeitadas do setor, com projetos em várias cidades e um portfólio que representa a confiança de milhares de famílias.
              </p>
              <p className="text-foreground-muted leading-relaxed">
                Cada tijolo assentado carrega nossa responsabilidade com o cliente, com a cidade e com o futuro.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-48 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80"
                  alt="Escritório"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden mt-6">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80"
                  alt="Empreendimento"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
                  alt="Obra"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-48 rounded-lg overflow-hidden mt-6">
                <Image
                  src="https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&q=80"
                  alt="Equipe"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="section-padding bg-primary">
        <div className="container-max">
          <SectionTitle
            title="Nossos Números"
            subtitle="Resultados que refletem dois décadas de dedicação e excelência."
            centered
            light
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {numeros.map((n) => (
              <div key={n.label} className="text-center">
                <n.icon className="w-10 h-10 text-secondary mx-auto mb-3" />
                <p className="text-4xl font-bold text-white mb-2">{n.value}</p>
                <p className="text-gray-400 text-sm">{n.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-background-muted">
        <div className="container-max">
          <SectionTitle
            title="Nossa Trajetória"
            subtitle="Momentos que marcaram nossa história e nos fizeram quem somos hoje."
            centered
          />
          <div className="relative">
            {/* Linha central (desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-secondary/30 -translate-x-1/2" />

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={item.ano}
                  className={`flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                      <span className="text-secondary font-bold text-sm">{item.ano}</span>
                      <h3 className="text-primary font-bold text-lg mt-1 mb-2">{item.titulo}</h3>
                      <p className="text-foreground-muted text-sm leading-relaxed">{item.descricao}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="hidden md:flex w-4 h-4 bg-secondary rounded-full border-4 border-white shadow flex-shrink-0 z-10" />

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionTitle
            title="Missão, Visão e Valores"
            subtitle="Os pilares que guiam cada decisão e cada projeto que desenvolvemos."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valores.map((item) => (
              <div
                key={item.titulo}
                className="text-center p-8 rounded-lg border border-gray-100 hover:border-secondary hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-5">
                  <item.icon className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{item.titulo}</h3>
                <p className="text-foreground-muted leading-relaxed text-sm">{item.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
