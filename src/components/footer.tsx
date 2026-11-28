import Link from 'next/link'
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react'
import { Logo } from '@/components/logo'
import { PHONE_DISPLAY, PHONE_URL, EMAIL, EMAIL_URL, WHATSAPP_URL } from '@/lib/utils'

const serviceLinks = [
  { href: '/services#food', label: 'REDGO Food' },
  { href: '/services#market', label: 'Courses REDGO' },
  { href: '/services#mobility', label: 'REDGO Mobility' },
]

const companyLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/how-it-works', label: 'Comment ça marche' },
  { href: '/drivers', label: 'Espace Chauffeur' },
  { href: '/partners', label: 'Partenaires' },
  { href: '/faq', label: 'FAQ & Support' },
  { href: '/contact', label: 'Contact' },
]

const legalLinks = [
  { href: '/privacy', label: 'Politique de confidentialité' },
  { href: '/terms', label: 'Conditions d\'utilisation' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--secondary-bg)] border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer grid */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo size="md" />
            <p className="mt-4 text-sm text-[var(--foreground-secondary)] leading-relaxed max-w-xs">
              Votre plateforme locale de livraison et de mobilité à M&apos;Saken et Messaadine,
              Tunisie.
            </p>
            {/* Zone badge */}
            <div className="mt-4 inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-3 py-1.5 rounded-full text-xs font-semibold">
              <MapPin size={12} />
              M&apos;Saken &amp; Messaadine
            </div>
            {/* Social links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                aria-label="REDGO sur Facebook"
                className="p-2 rounded-xl bg-[var(--elevated-bg)] text-[var(--foreground-secondary)] hover:text-[#FF202A] hover:bg-[#FF202A]/10 transition-all duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="REDGO sur Instagram"
                className="p-2 rounded-xl bg-[var(--elevated-bg)] text-[var(--foreground-secondary)] hover:text-[#FF202A] hover:bg-[#FF202A]/10 transition-all duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">
              Nos Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--foreground-secondary)] hover:text-[#FF202A] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">
              Entreprise
            </h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--foreground-secondary)] hover:text-[#FF202A] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={PHONE_URL}
                  className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)] hover:text-[#FF202A] transition-colors duration-200"
                >
                  <Phone size={14} />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={EMAIL_URL}
                  className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)] hover:text-[#FF202A] transition-colors duration-200"
                >
                  <Mail size={14} />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)] hover:text-[#22C55E] transition-colors duration-200"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)]">
                <MapPin size={14} className="flex-shrink-0" />
                M&apos;Saken &amp; Messaadine, Tunisie
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--foreground-secondary)]">
            &copy; {year} REDGO Sahel. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-[var(--foreground-secondary)] hover:text-[#FF202A] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
