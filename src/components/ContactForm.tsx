'use client'

import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'

export default function ContactForm() {
  const [form, setForm] = useState({ nome: '', email: '', telefone: '', mensagem: '' })
  const [enviado, setEnviado] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.nome.trim()) e.nome = 'Nome é obrigatório'
    if (!form.email.trim()) e.email = 'Email é obrigatório'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email inválido'
    if (!form.mensagem.trim()) e.mensagem = 'Mensagem é obrigatória'
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    // Aqui você pode integrar com um backend, Resend, Formspree, etc.
    setEnviado(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  if (enviado) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
        <h3 className="text-2xl font-bold text-primary mb-2">Mensagem enviada!</h3>
        <p className="text-foreground-muted">Entraremos em contato em breve. Obrigado!</p>
        <button
          onClick={() => { setEnviado(false); setForm({ nome: '', email: '', telefone: '', mensagem: '' }) }}
          className="mt-6 btn-outline"
        >
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="nome">
          Nome completo *
        </label>
        <input
          id="nome"
          name="nome"
          type="text"
          value={form.nome}
          onChange={handleChange}
          placeholder="Seu nome"
          className={`w-full border rounded-lg px-4 py-3 text-sm outline-none transition-colors focus:border-secondary ${errors.nome ? 'border-red-400' : 'border-gray-200'}`}
        />
        {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="email">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="seu@email.com"
            className={`w-full border rounded-lg px-4 py-3 text-sm outline-none transition-colors focus:border-secondary ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="telefone">
            Telefone
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            value={form.telefone}
            onChange={handleChange}
            placeholder="(11) 99999-9999"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none transition-colors focus:border-secondary"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5" htmlFor="mensagem">
          Mensagem *
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={5}
          value={form.mensagem}
          onChange={handleChange}
          placeholder="Como podemos te ajudar?"
          className={`w-full border rounded-lg px-4 py-3 text-sm outline-none transition-colors focus:border-secondary resize-none ${errors.mensagem ? 'border-red-400' : 'border-gray-200'}`}
        />
        {errors.mensagem && <p className="text-red-500 text-xs mt-1">{errors.mensagem}</p>}
      </div>

      <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
        <Send size={16} />
        Enviar mensagem
      </button>
    </form>
  )
}
