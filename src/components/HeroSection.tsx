import Link from 'next/link'
import Image from 'next/image'

interface HeroSectionProps {
  title: string
  subtitle: string
  ctaLabel?: string
  ctaHref?: string
  imageUrl: string
  height?: 'full' | 'medium'
}

export default function HeroSection({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  imageUrl,
  height = 'full',
}: HeroSectionProps) {
  return (
    <section className={`relative flex items-center ${height === 'full' ? 'min-h-[90vh]' : 'min-h-[50vh]'} overflow-hidden`}>
      {/* Background Image */}
      <Image
        src={imageUrl}
        alt={title}
        fill
        className="object-cover"
        priority
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container-max section-padding w-full">
        <div className="max-w-2xl animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-0.5 bg-secondary" />
            <span className="text-secondary font-medium text-sm tracking-widest uppercase">
              Empreendimentos de Alto Padrão
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {title}
          </h1>
          <p className="text-gray-200 text-lg md:text-xl leading-relaxed mb-8">
            {subtitle}
          </p>
          {ctaLabel && ctaHref && (
            <div className="flex flex-wrap gap-4">
              <Link href={ctaHref} className="btn-primary">
                {ctaLabel}
              </Link>
              <Link href="/contato" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
                Fale Conosco
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
