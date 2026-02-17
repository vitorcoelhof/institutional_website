import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import SectionTitle from '@/components/SectionTitle'
import EmpreendimentoCard from '@/components/EmpreendimentoCard'
import { empreendimentos } from '@/data/empreendimentos'
import { ArrowRight, Building2, Users, Award, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Conheça nossos empreendimentos imobiliários de alto padrão.',
}

const stats = [
  { icon: Clock, label: 'Anos de mercado', value: '20+' },
  { icon: Building2, label: 'Empreendimentos entregues', value: '45+' },
  { icon: Users, label: 'Famílias atendidas', value: '3.500+' },
  { icon: Award, label: 'Prêmios conquistados', value: '12' },
]

export default function HomePage() {
  const destaques = empreendimentos.filter((e) => e.destaque)

  return (
    <>
      {/* Hero */}
      <HeroSection
        title="Realizamos sonhos com qualidade e inovação"
        subtitle="Empreendimentos de alto padrão planejados para oferecer conforto, segurança e valorização para você e sua família."
        ctaLabel="Ver Empreendimentos"
        ctaHref="/empreendimentos"
        imageUrl="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80"
      />

      {/* Stats Bar */}
      <section className="bg-secondary py-10">
        <div className="container-max px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-7 h-7 text-white mx-auto mb-2 opacity-80" />
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-white/80 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Empreendimentos em Destaque */}
      <section className="section-padding bg-background-muted">
        <div className="container-max">
          <SectionTitle
            title="Empreendimentos em Destaque"
            subtitle="Conheça nossos projetos mais recentes e encontre o imóvel ideal para você."
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destaques.map((emp) => (
              <EmpreendimentoCard key={emp.id} empreendimento={emp} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/empreendimentos" className="btn-primary">
              Ver todos os empreendimentos
            </Link>
          </div>
        </div>
      </section>

      {/* Sobre a Empresa */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="Quem Somos"
                subtitle="Há mais de 20 anos no mercado imobiliário, construímos não apenas imóveis, mas histórias de vida."
              />
              <p className="text-foreground-muted leading-relaxed mb-6">
                Nossa empresa nasceu com a missão de entregar qualidade, inovação e segurança em cada projeto. Ao longo dos anos, conquistamos a confiança de milhares de famílias e nos tornamos referência no setor de empreendimentos residenciais de alto padrão.
              </p>
              <p className="text-foreground-muted leading-relaxed mb-8">
                Cada empreendimento é planejado com atenção aos detalhes, pensando no bem-estar dos moradores e na valorização do patrimônio.
              </p>
              <Link href="/empresa" className="flex items-center gap-2 text-secondary font-semibold hover:gap-3 transition-all duration-200">
                Conheça nossa história <ArrowRight size={18} />
              </Link>
            </div>
            <div className="relative h-80 lg:h-96 rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                alt="Nossa empresa"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section
        className="relative section-padding text-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a2b4a 0%, #2d4a7a 100%)' }}
      >
        <div className="relative z-10 container-max">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronto para encontrar seu imóvel ideal?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
            Entre em contato e nossos especialistas vão te ajudar a escolher o melhor empreendimento.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contato" className="btn-primary">
              Fale com um especialista
            </Link>
            <Link href="/empreendimentos" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
              Ver empreendimentos
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
