'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Instagram } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/empresa', label: 'Empresa' },
  { href: '/empreendimentos', label: 'Empreendimentos' },
  { href: '/contato', label: 'Contato' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="container-max px-4 md:px-8 lg:px-16">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <div>
              <p className="text-white font-bold text-lg leading-tight">EMPREENDIMENTOS</p>
              <p className="text-secondary text-xs tracking-widest">INSTITUCIONAL</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  pathname === link.href
                    ? 'text-secondary'
                    : 'text-gray-300 hover:text-secondary'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.instagram.com/empresa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-gray-300 hover:text-secondary transition-colors duration-200"
            >
              <Instagram size={20} />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <nav className="md:hidden border-t border-white/10 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block py-2 px-2 text-sm font-medium rounded transition-colors duration-200 ${
                  pathname === link.href
                    ? 'text-secondary'
                    : 'text-gray-300 hover:text-secondary'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://www.instagram.com/empresa"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 py-2 px-2 text-sm font-medium text-gray-300 hover:text-secondary transition-colors duration-200"
            >
              <Instagram size={16} /> Instagram
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
