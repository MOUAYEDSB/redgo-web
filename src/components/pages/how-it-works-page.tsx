'use client'

import { motion } from 'framer-motion'
import { ShoppingBag, Package, Bike, Smartphone, ChevronRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const clientSteps = {
  food: [
    { step: '01', title: 'Ouvrez REDGO', desc: 'Lancez l\'application et sélectionnez « REDGO Food ».' },
    { step: '02', title: 'Choisissez un restaurant', desc: 'Parcourez les restaurants partenaires disponibles.' },
    { step: '03', title: 'Composez votre panier', desc: 'Ajoutez vos plats, variantes et suppléments.' },
    { step: '04', title: 'Confirmez la commande', desc: 'Vérifiez votre adresse et validez.' },
    { step: '05', title: 'Suivez la livraison', desc: 'Suivez votre livreur en temps réel sur la carte.' },
    { step: '06', title: 'Réceptionnez et payez', desc: 'Payez en espèces ou par QR code à la livraison.' },
  ],
  market: [
    { step: '01', title: 'Sélectionnez Courses', desc: 'Choisissez le service « Courses REDGO ».' },
    { step: '02', title: 'Parcourez les produits', desc: 'Eau, lait, épicerie, pharmacie — sélectionnez ce dont vous avez besoin.' },
    { step: '03', title: 'Validez votre commande', desc: 'Confirmez la liste et l\'adresse de livraison.' },
    { step: '04', title: 'Recevez vos courses', desc: 'Votre commande arrive rapidement. Payez 2.500 DT de livraison + prix des produits.' },
  ],
  mobility: [
    { step: '01', title: 'Choisissez Mobility', desc: 'Sélectionnez Scooter Taxi ou Envoi de colis.' },
    { step: '02', title: 'Définissez le trajet', desc: 'Indiquez le départ et la destination sur la carte.' },
    { step: '03', title: 'Consultez le tarif', desc: 'Le prix est calculé automatiquement selon la distance.' },
    { step: '04', title: 'Confirmez', desc: 'Un chauffeur est assigné et vous rejoindra au point de départ.' },
    { step: '05', title: 'Voyage ou livraison', desc: 'Votre trajet ou colis est pris en charge de bout en bout.' },
  ],
}

function StepsGroup({ steps, color }: { steps: typeof clientSteps.food, color: string }) {
  return (
    <div className="space-y-4">
      {steps.map((s, i) => (
        <motion.div
          key={s.step}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
          className="flex gap-4 items-start"
        >
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center text-white text-xs font-black flex-shrink-0"
            style={{ backgroundColor: color }}
          >
            {s.step}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[var(--foreground)]">{s.title}</h4>
            <p className="text-sm text-[var(--foreground-secondary)] mt-0.5">{s.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export function HowItWorksPageContent() {
  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24 bg-[var(--secondary-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              <Smartphone size={12} /> Guide d&apos;utilisation
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--foreground)]">Comment ça marche ?</h1>
            <p className="mt-4 text-[var(--foreground-secondary)] text-lg max-w-2xl mx-auto">
              Découvrez comment utiliser REDGO en quelques étapes simples.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* REDGO Food */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#FF202A] flex items-center justify-center text-white">
              <ShoppingBag size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[var(--foreground)]">Commander un repas</h2>
              <p className="text-sm text-[var(--foreground-secondary)]">REDGO Food</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-12">
            <StepsGroup steps={clientSteps.food} color="#FF202A" />
            <div className="card p-6 h-fit">
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3">📱 Conseils</h3>
              <ul className="space-y-2">
                {[
                  'Vérifiez bien votre adresse avant de confirmer',
                  'Contactez le livreur si nécessaire via l\'app',
                  'Notez le service après réception pour aider la communauté',
                  'Gardez votre téléphone accessible pour les notifications',
                ].map(tip => (
                  <li key={tip} className="flex items-start gap-2 text-sm text-[var(--foreground-secondary)]">
                    <ChevronRight size={14} className="text-[#FF202A] mt-0.5 flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* COURSES */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#38BDF8] flex items-center justify-center text-white">
              <Package size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[var(--foreground)]">Commander vos courses</h2>
              <p className="text-sm text-[var(--foreground-secondary)]">Courses REDGO — Market & Hub</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-12">
            <StepsGroup steps={clientSteps.market} color="#38BDF8" />
            <div className="card p-6 h-fit">
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3">💡 À savoir</h3>
              <div className="p-3 bg-[#F59E0B]/10 rounded-xl border border-[#F59E0B]/20 text-sm text-[var(--foreground-secondary)]">
                Les frais de livraison de <strong className="text-[var(--foreground)]">2.500 DT</strong> sont 
                indépendants du prix des produits commandés. Le total final comprend les deux.
              </div>
            </div>
          </div>
        </div>

        {/* MOBILITY */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-[#22C55E] flex items-center justify-center text-white">
              <Bike size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[var(--foreground)]">Réserver un trajet ou envoyer un colis</h2>
              <p className="text-sm text-[var(--foreground-secondary)]">REDGO Mobility</p>
            </div>
          </div>
          <StepsGroup steps={clientSteps.mobility} color="#22C55E" />
        </div>
      </div>
    </div>
  )
}
