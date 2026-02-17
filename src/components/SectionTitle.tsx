interface SectionTitleProps {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export default function SectionTitle({ title, subtitle, centered = false, light = false }: SectionTitleProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-3 mb-3 ${centered ? 'justify-center' : ''}`}>
        <div className="w-10 h-0.5 bg-secondary" />
        <h2 className={`text-3xl md:text-4xl font-bold ${light ? 'text-white' : 'text-primary'}`}>
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed max-w-2xl ${centered ? 'mx-auto' : ''} ${light ? 'text-gray-300' : 'text-foreground-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
