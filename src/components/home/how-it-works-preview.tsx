'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const steps = [
  {
    num: '01',
    title: 'Choisissez votre service',
    desc: 'Sélectionnez REDGO Food, Courses ou Mobility selon vos besoins.',
    color: '#FF202A',
  },
  {
    num: '02',
    title: 'Passez votre commande',
    desc: 'Choisissez vos produits, configurez votre trajet et confirmez.',
    color: '#F59E0B',
  },
  {
    num: '03',
    title: 'Suivez en direct',
    desc: 'Suivez votre livreur sur la carte et restez en contact.',
    color: '#38BDF8',
  },
  {
    num: '04',
    title: 'Recevez et payez',
    desc: 'Réceptionnez votre commande et payez en espèces ou par QR code.',
    color: '#22C55E',
  },
]

export function HowItWorksPreview() {
  return (
    <section className="py-20 lg:py-28 bg-[var(--secondary-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Simple & Rapide"
          title="Comment ça "
          highlight="marche ?"
          description="En 4 étapes simples, recevez ce dont vous avez besoin à M'Saken ou Messaadine."
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-px border-t-2 border-dashed border-[var(--border-color)]" />
              )}

              <div className="relative">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-black text-lg shadow-lg"
                  style={{ backgroundColor: step.color }}
                >
                  {step.num}
                </div>
                <h3 className="text-base font-bold text-[var(--foreground)] mb-2">{step.title}</h3>
                <p className="text-sm text-[var(--foreground-secondary)] leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 text-center"
        >
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-[#FF202A] font-semibold hover:gap-3 transition-all duration-200"
          >
            Voir le guide complet <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
