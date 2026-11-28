'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Users, Bike, Phone, Mail, MessageCircle } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_URL, EMAIL, EMAIL_URL, WHATSAPP_URL } from '@/lib/utils'

const clientFaqs = [
  {
    q: 'Comment commander sur REDGO ?',
    a: 'Téléchargez l\'application REDGO, créez votre compte, choisissez votre service (Food, Courses ou Mobility), sélectionnez vos produits ou configurez votre trajet, puis confirmez votre commande.',
  },
  {
    q: 'Comment fonctionne la livraison ?',
    a: 'Une fois votre commande confirmée, un livreur REDGO la prend en charge. Vous pouvez suivre sa progression en temps réel sur la carte lorsque la fonctionnalité est disponible, et le contacter directement via l\'application.',
  },
  {
    q: 'Comment réserver un scooter taxi ?',
    a: 'Dans le service REDGO Mobility, indiquez votre point de départ et votre destination sur la carte. Le tarif est calculé automatiquement. Confirmez pour qu\'un chauffeur vous soit assigné.',
  },
  {
    q: 'Comment envoyer un colis ?',
    a: 'Choisissez le service Envoi de colis dans REDGO Mobility. Sélectionnez le lieu de récupération et l\'adresse de destination. Un chauffeur viendra récupérer votre colis et le livrera directement.',
  },
  {
    q: 'Comment puis-je payer ?',
    a: 'Le paiement s\'effectue en espèces à la livraison ou par validation QR code présenté par le livreur. Aucun paiement en ligne n\'est requis.',
  },
  {
    q: 'Comment contacter le support client ?',
    a: `Vous pouvez nous contacter par téléphone au ${PHONE_DISPLAY}, par email à ${EMAIL}, ou via WhatsApp. Notre équipe est disponible pour vous aider.`,
  },
]

const driverFaqs = [
  {
    q: 'Comment devenir chauffeur REDGO ?',
    a: 'Remplissez le formulaire de candidature sur notre page Chauffeurs, ou contactez-nous directement au ' + PHONE_DISPLAY + '. Notre équipe vous guidera dans le processus d\'intégration.',
  },
  {
    q: 'Comment recevoir les missions ?',
    a: 'Une fois votre compte chauffeur activé, vous recevez des notifications de missions en temps réel classées par priorité et disponibilité géographique. Vous acceptez ou refusez selon vos disponibilités.',
  },
  {
    q: 'Comment consulter mes gains ?',
    a: 'L\'interface chauffeur REDGO affiche vos revenus journaliers et hebdomadaires en temps réel. Vous avez un suivi complet de vos courses et commissions.',
  },
  {
    q: 'Comment fonctionne la commission ?',
    a: 'Pour le service Scooter Taxi, la commission chauffeur est indicativement de 85% du montant de la course. Ce taux est soumis aux conditions contractuelles applicables et sera confirmé lors de votre inscription. Les conditions peuvent varier selon le service.',
  },
  {
    q: 'Comment contacter REDGO en tant que chauffeur ?',
    a: `Contactez notre équipe au ${PHONE_DISPLAY}, par email à ${EMAIL}, ou via WhatsApp. Un support dédié est disponible pour les chauffeurs.`,
  },
]

function AccordionItem({ q, a }: { q: string, a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-[var(--elevated-bg)] transition-colors duration-200"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-[var(--foreground)]">{q}</span>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-[var(--foreground-secondary)] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-5 pb-5 text-sm text-[var(--foreground-secondary)] leading-relaxed border-t border-[var(--border-color)] pt-4">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FaqPageContent() {
  const [tab, setTab] = useState<'client' | 'driver'>('client')

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-20 bg-[var(--secondary-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Support
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--foreground)]">FAQ & Support</h1>
            <p className="mt-4 text-[var(--foreground-secondary)] text-lg max-w-xl mx-auto">
              Toutes les réponses à vos questions sur REDGO.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl mb-8">
          <button
            onClick={() => setTab('client')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
              tab === 'client'
                ? 'bg-[#FF202A] text-white shadow-sm'
                : 'text-[var(--foreground-secondary)] hover:text-[var(--foreground)]'
            }`}
          >
            <Users size={16} /> Clients
          </button>
          <button
            onClick={() => setTab('driver')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
              tab === 'driver'
                ? 'bg-[#FF202A] text-white shadow-sm'
                : 'text-[var(--foreground-secondary)] hover:text-[var(--foreground)]'
            }`}
          >
            <Bike size={16} /> Chauffeurs
          </button>
        </div>

        {/* FAQ items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            {(tab === 'client' ? clientFaqs : driverFaqs).map((item) => (
              <AccordionItem key={item.q} q={item.q} a={item.a} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Contact section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 card p-6 md:p-8 text-center"
        >
          <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">
            Vous n&apos;avez pas trouvé votre réponse ?
          </h3>
          <p className="text-[var(--foreground-secondary)] text-sm mb-6">
            Notre équipe de support est disponible pour vous aider directement.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={PHONE_URL}
              className="inline-flex items-center gap-2 bg-[#FF202A] hover:bg-[#CC1A22] text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
            >
              <Phone size={16} /> {PHONE_DISPLAY}
            </a>
            <a
              href={EMAIL_URL}
              className="inline-flex items-center gap-2 bg-[var(--elevated-bg)] hover:bg-[var(--border-color)] text-[var(--foreground)] px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border border-[var(--border-color)]"
            >
              <Mail size={16} /> {EMAIL}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#22C55E]/10 hover:bg-[#22C55E]/20 text-[#22C55E] px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 border border-[#22C55E]/20"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
