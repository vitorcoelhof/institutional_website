'use client'

import { useState } from 'react'
import HeroSection from '@/components/HeroSection'
import SectionTitle from '@/components/SectionTitle'
import EmpreendimentoCard from '@/components/EmpreendimentoCard'
import EmpreendimentoDetails from '@/components/EmpreendimentoDetails'
import { empreendimentos, type StatusEmpreendimento } from '@/data/empreendimentos'

const filtros: { label: string; value: StatusEmpreendimento | 'Todos' }[] = [
  { label: 'Todos', value: 'Todos' },
  { label: 'Em obras', value: 'Em obras' },
  { label: 'Entregues', value: 'Entregue' },
  { label: 'Lançamentos', value: 'Lançamento' },
]

export default function EmpreendimentosPage() {
  const [filtroAtivo, setFiltroAtivo] = useState<StatusEmpreendimento | 'Todos'>('Todos')
  const [selecionado, setSelecionado] = useState<string | null>(null)

  const filtrados =
    filtroAtivo === 'Todos'
      ? empreendimentos
      : empreendimentos.filter((e) => e.status === filtroAtivo)

  const empreendimentoSelecionado = empreendimentos.find((e) => e.id === selecionado)

  const handleSaibaMais = (id: string) => {
    setSelecionado(id === selecionado ? null : id)
    if (id !== selecionado) {
      setTimeout(() => {
        document.getElementById(`details-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }

  return (
    <>
      <HeroSection
        title="Nossos Empreendimentos"
        subtitle="Conheça todos os nossos projetos e encontre o imóvel perfeito para você."
        imageUrl="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
        height="medium"
      />

      <section className="section-padding bg-background-muted">
        <div className="container-max">
          <SectionTitle
            title="Portfólio Completo"
            subtitle="Filtre por status e explore nossos empreendimentos."
            centered
          />

          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {filtros.map((f) => (
              <button
                key={f.value}
                onClick={() => {
                  setFiltroAtivo(f.value)
                  setSelecionado(null)
                }}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                  filtroAtivo === f.value
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-foreground border-gray-200 hover:border-secondary hover:text-secondary'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid de Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtrados.map((emp) => (
              <div key={emp.id}>
                {/* Card */}
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={emp.imagem}
                      alt={emp.nome}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-4 left-4 text-white text-xs font-semibold px-3 py-1 rounded-full ${
                        emp.status === 'Em obras'
                          ? 'bg-amber-500'
                          : emp.status === 'Entregue'
                          ? 'bg-green-600'
                          : 'bg-blue-600'
                      }`}
                    >
                      {emp.status}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-primary mb-2">{emp.nome}</h3>
                    <div className="flex items-center gap-2 text-foreground-muted text-sm mb-3">
                      <svg className="w-3.5 h-3.5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{emp.localizacao}</span>
                    </div>
                    <p className="text-foreground-muted text-sm leading-relaxed flex-1">{emp.descricao}</p>
                    <div className="mt-5 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => handleSaibaMais(emp.id)}
                        className="flex items-center gap-2 text-secondary font-semibold text-sm hover:gap-3 transition-all duration-200"
                      >
                        {selecionado === emp.id ? 'Fechar detalhes ↑' : 'Saiba mais →'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Details (expande abaixo do card) */}
                {selecionado === emp.id && (
                  <div id={`details-${emp.id}`} className="mt-4 col-span-full">
                    <EmpreendimentoDetails
                      empreendimento={emp}
                      onClose={() => setSelecionado(null)}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {filtrados.length === 0 && (
            <p className="text-center text-foreground-muted py-16">
              Nenhum empreendimento encontrado para este filtro.
            </p>
          )}
        </div>
      </section>
    </>
  )
}
