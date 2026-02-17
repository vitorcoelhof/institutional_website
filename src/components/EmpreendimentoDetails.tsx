'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MapPin, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Empreendimento } from '@/data/empreendimentos'

const statusColors: Record<string, string> = {
  'Em obras': 'bg-amber-500',
  'Entregue': 'bg-green-600',
  'Lançamento': 'bg-blue-600',
}

interface EmpreendimentoDetailsProps {
  empreendimento: Empreendimento
  onClose: () => void
}

export default function EmpreendimentoDetails({ empreendimento, onClose }: EmpreendimentoDetailsProps) {
  const [activeImg, setActiveImg] = useState(0)

  const prev = () => setActiveImg((i) => (i === 0 ? empreendimento.galeria.length - 1 : i - 1))
  const next = () => setActiveImg((i) => (i === empreendimento.galeria.length - 1 ? 0 : i + 1))

  return (
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-primary">
        <div>
          <h3 className="text-2xl font-bold text-white">{empreendimento.nome}</h3>
          <div className="flex items-center gap-2 text-gray-300 text-sm mt-1">
            <MapPin size={14} className="text-secondary" />
            <span>{empreendimento.localizacao}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`${statusColors[empreendimento.status]} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
            {empreendimento.status}
          </span>
          <button
            onClick={onClose}
            className="text-gray-300 hover:text-white transition-colors p-1"
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Galeria */}
        <div className="relative h-72 lg:h-full min-h-72 bg-gray-100">
          <Image
            src={empreendimento.galeria[activeImg]}
            alt={`${empreendimento.nome} - foto ${activeImg + 1}`}
            fill
            className="object-cover"
          />
          {/* Nav arrows */}
          <button
            onClick={prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {empreendimento.galeria.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === activeImg ? 'bg-secondary' : 'bg-white/60'}`}
              />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="p-8 overflow-y-auto max-h-[600px]">
          <p className="text-foreground-muted leading-relaxed mb-6 text-sm">
            {empreendimento.descricaoCompleta}
          </p>

          {/* Tipologias */}
          <div className="mb-6">
            <h4 className="font-bold text-primary mb-3 text-sm uppercase tracking-wide">Tipologias</h4>
            <ul className="space-y-2">
              {empreendimento.tipologias.map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm text-foreground-muted">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full flex-shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Ficha Técnica */}
          <div className="mb-6">
            <h4 className="font-bold text-primary mb-3 text-sm uppercase tracking-wide">Ficha Técnica</h4>
            <div className="bg-background-muted rounded-lg p-4 space-y-2">
              {empreendimento.fichaTecnica.map((item) => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-foreground-muted">{item.label}</span>
                  <span className="font-semibold text-primary">{item.valor}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA WhatsApp */}
          <a
            href={`https://wa.me/NUMERO?text=${encodeURIComponent(`Olá! Tenho interesse no empreendimento ${empreendimento.nome}. Pode me dar mais informações?`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full text-center block"
          >
            Tenho interesse — Falar no WhatsApp
          </a>
        </div>
      </div>

      {/* Mapa */}
      <div className="border-t border-gray-100">
        <div className="p-6">
          <h4 className="font-bold text-primary mb-4 text-sm uppercase tracking-wide">Localização</h4>
          <div className="rounded-lg overflow-hidden h-52 bg-gray-100">
            <iframe
              src={empreendimento.mapaUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title={`Mapa - ${empreendimento.nome}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
