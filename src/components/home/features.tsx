'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, MessageCircle, XCircle, Banknote, QrCode, Star } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const features = [
  {
    icon: <MapPin size={22} />,
    title: 'Suivi GPS en direct',
    description:
      'Suivez votre livreur en temps réel sur la carte lorsque la fonctionnalité est disponible pour votre commande.',
    color: '#22C55E',
  },
  {
    icon: <Phone size={22} />,
    title: 'Contact direct',
    description:
      'Contactez votre livreur directement par téléphone ou WhatsApp depuis l\'application.',
    color: '#38BDF8',
  },
  {
    icon: <XCircle size={22} />,
    title: 'Annulation flexible',
    description:
      'Annulez votre commande avant prise en charge selon les conditions applicables à chaque service.',
    color: '#F59E0B',
  },
  {
    icon: <Banknote size={22} />,
    title: 'Paiement en espèces',
    description:
      'Payez en espèces à la livraison, en toute simplicité et sans intermédiaire.',
    color: '#FF202A',
  },
  {
    icon: <QrCode size={22} />,
    title: 'Validation QR Code',
    description:
      'Validez votre paiement facilement grâce au QR code présenté par votre livreur.',
    color: '#8B5CF6',
  },
  {
    icon: <Star size={22} />,
    title: 'Notation du service',
    description:
      'Évaluez votre expérience de 1 à 5 étoiles et aidez-nous à améliorer constamment la qualité.',
    color: '#F59E0B',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Fonctionnalités"
          title="Une expérience "
          highlight="pensée pour vous"
          description="REDGO met l'accent sur la transparence, la simplicité et la confiance à chaque étape de votre commande."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card p-6 hover:border-[var(--border-color)] hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: f.color + '15', color: f.color }}
              >
                {f.icon}
              </div>
              <h3 className="text-base font-semibold text-[var(--foreground)] mb-2">{f.title}</h3>
              <p className="text-sm text-[var(--foreground-secondary)] leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
