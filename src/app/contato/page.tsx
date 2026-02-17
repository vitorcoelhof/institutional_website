import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import SectionTitle from '@/components/SectionTitle'
import ContactForm from '@/components/ContactForm'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Entre em contato conosco. Estamos prontos para te ajudar a encontrar o empreendimento ideal.',
}

const infoContato = [
  {
    icon: MapPin,
    titulo: 'Endereço',
    linhas: ['Av. Principal, 1000 — Centro', 'São Paulo - SP, 01310-000'],
  },
  {
    icon: Phone,
    titulo: 'Telefone',
    linhas: ['(11) 99999-9999', '(11) 3333-4444'],
  },
  {
    icon: Mail,
    titulo: 'Email',
    linhas: ['contato@empresa.com.br', 'vendas@empresa.com.br'],
  },
  {
    icon: Clock,
    titulo: 'Horário de Atendimento',
    linhas: ['Seg - Sex: 8h às 18h', 'Sáb: 9h às 13h'],
  },
]

export default function ContatoPage() {
  return (
    <>
      <HeroSection
        title="Fale Conosco"
        subtitle="Nossa equipe está pronta para te ajudar a encontrar o empreendimento ideal. Entre em contato!"
        imageUrl="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80"
        height="medium"
      />

      <section className="section-padding bg-background-muted">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Info */}
            <div>
              <SectionTitle title="Informações de Contato" />

              <div className="space-y-6 mb-8">
                {infoContato.map((info) => (
                  <div key={info.titulo} className="flex gap-4">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon size={18} className="text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-primary text-sm mb-1">{info.titulo}</p>
                      {info.linhas.map((l) => (
                        <p key={l} className="text-foreground-muted text-sm">{l}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp direto */}
              <a
                href="https://wa.me/NUMERO?text=Olá! Gostaria de mais informações."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-lg font-semibold text-sm transition-colors w-full justify-center"
              >
                <MessageCircle size={18} />
                Chamar no WhatsApp
              </a>
            </div>

            {/* Formulário */}
            <div className="lg:col-span-2 bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-bold text-primary mb-6">Envie uma mensagem</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="h-80 bg-gray-200">
        <iframe
          src="https://maps.google.com/maps?q=São+Paulo+SP&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Nossa localização"
        />
      </section>
    </>
  )
}
