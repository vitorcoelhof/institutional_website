import Image from 'next/image'
import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import type { Empreendimento } from '@/data/empreendimentos'

const statusColors: Record<string, string> = {
  'Em obras': 'bg-amber-500',
  'Entregue': 'bg-green-600',
  'Lançamento': 'bg-blue-600',
}

interface EmpreendimentoCardProps {
  empreendimento: Empreendimento
  linkTo?: string
}

export default function EmpreendimentoCard({ empreendimento, linkTo }: EmpreendimentoCardProps) {
  const { nome, localizacao, status, descricao, imagem } = empreendimento

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group flex flex-col">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={imagem}
          alt={nome}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className={`absolute top-4 left-4 ${statusColors[status]} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
          {status}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-primary mb-2">{nome}</h3>
        <div className="flex items-center gap-2 text-foreground-muted text-sm mb-3">
          <MapPin size={14} className="text-secondary flex-shrink-0" />
          <span>{localizacao}</span>
        </div>
        <p className="text-foreground-muted text-sm leading-relaxed flex-1">{descricao}</p>

        <div className="mt-5 pt-4 border-t border-gray-100">
          {linkTo ? (
            <Link
              href={linkTo}
              className="flex items-center gap-2 text-secondary font-semibold text-sm hover:gap-3 transition-all duration-200"
            >
              Saiba mais <ArrowRight size={16} />
            </Link>
          ) : (
            <a
              href={`/empreendimentos#${empreendimento.id}`}
              className="flex items-center gap-2 text-secondary font-semibold text-sm hover:gap-3 transition-all duration-200"
            >
              Saiba mais <ArrowRight size={16} />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
