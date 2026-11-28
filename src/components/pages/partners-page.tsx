'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, Users, Package, TrendingUp, Send, CheckCircle } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const benefits = [
  {
    icon: <Eye size={20} />,
    title: 'Plus de visibilité locale',
    desc: 'Votre commerce est visible par tous les utilisateurs REDGO de M\'Saken et Messaadine.',
    color: '#FF202A',
  },
  {
    icon: <Users size={20} />,
    title: 'Accès à une nouvelle clientèle',
    desc: 'Touchez de nouveaux clients qui commandent directement via l\'application REDGO.',
    color: '#38BDF8',
  },
  {
    icon: <Package size={20} />,
    title: 'Gestion des commandes',
    desc: 'Interface dédiée pour recevoir, gérer et suivre vos commandes en temps réel.',
    color: '#22C55E',
  },
  {
    icon: <TrendingUp size={20} />,
    title: 'Opportunité de croissance',
    desc: 'Développez votre chiffre d\'affaires grâce à la livraison locale REDGO.',
    color: '#F59E0B',
  },
]

type FormState = 'idle' | 'submitting' | 'success'

export function PartnersPageContent() {
  const [form, setForm] = useState({
    businessName: '', managerName: '', phone: '', businessType: '', message: '',
  })
  const [state, setState] = useState<FormState>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('submitting')
    await new Promise(r => setTimeout(r, 1200))
    setState('success')
  }

  const inputClass = 'w-full px-4 py-3 rounded-xl bg-[var(--elevated-bg)] border border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--foreground-secondary)] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF202A] focus:border-transparent transition-all'

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-[var(--secondary-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Partenaires
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--foreground)]">
              Développez votre activité avec <span className="text-[#FF202A]">REDGO</span>
            </h1>
            <p className="mt-4 text-[var(--foreground-secondary)] text-lg max-w-2xl mx-auto">
              Rejoignez le réseau de partenaires REDGO et touchez de nouveaux clients à M&apos;Saken et Messaadine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Avantages"
            title="Pourquoi rejoindre "
            highlight="REDGO ?"
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card p-6 text-center"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: b.color + '15', color: b.color }}
                >
                  {b.icon}
                </div>
                <h3 className="text-base font-semibold text-[var(--foreground)] mb-2">{b.title}</h3>
                <p className="text-sm text-[var(--foreground-secondary)] leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-16 lg:py-24 bg-[var(--secondary-bg)]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Nous rejoindre"
            title="Inscrivez votre "
            highlight="commerce"
            description="Remplissez ce formulaire et notre équipe vous recontactera pour discuter du partenariat."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 card p-6 md:p-8"
          >
            {state === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[#22C55E]/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-[#22C55E]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">Demande enregistrée !</h3>
                <p className="text-[var(--foreground-secondary)] text-sm">
                  Notre équipe vous contactera dans les prochains jours pour discuter du partenariat.
                </p>
                <p className="text-xs text-[var(--foreground-secondary)] mt-3 italic">
                  Note : Ce formulaire est en mode démonstration. Contactez-nous au{' '}
                  <a href="tel:+21650443951" className="text-[#FF202A]">+216 50 443 951</a> pour un traitement prioritaire.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Nom du commerce *</label>
                  <input name="businessName" value={form.businessName} onChange={handleChange} required placeholder="Ex : Restaurant Al-Baraka" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Nom du responsable *</label>
                  <input name="managerName" value={form.managerName} onChange={handleChange} required placeholder="Votre nom complet" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Téléphone *</label>
                  <input name="phone" value={form.phone} onChange={handleChange} required type="tel" placeholder="+216 XX XXX XXX" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Type d&apos;activité *</label>
                  <select name="businessType" value={form.businessType} onChange={handleChange} required className={inputClass}>
                    <option value="">Sélectionnez le type</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="fastfood">Fast-food</option>
                    <option value="epicerie">Épicerie / Superette</option>
                    <option value="pharmacie">Pharmacie</option>
                    <option value="boulangerie">Boulangerie / Pâtisserie</option>
                    <option value="autre">Autre commerce</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Message (optionnel)</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={3} placeholder="Décrivez votre commerce et vos attentes..." className={`${inputClass} resize-none`} />
                </div>

                <div className="p-3 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-xl text-xs text-[var(--foreground-secondary)]">
                  ⚠️ Ce formulaire est en mode démonstration. Pour un traitement prioritaire, appelez le{' '}
                  <a href="tel:+21650443951" className="text-[#FF202A] font-semibold">+216 50 443 951</a>.
                </div>

                <button
                  type="submit"
                  disabled={state === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 bg-[#FF202A] hover:bg-[#CC1A22] disabled:opacity-60 text-white px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200"
                >
                  {state === 'submitting' ? (
                    <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Envoi...</>
                  ) : (
                    <><Send size={16} /> Envoyer ma demande</>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
