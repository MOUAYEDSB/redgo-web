'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Bike, BarChart3, Star, Send, CheckCircle } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const advantages = [
  {
    icon: <TrendingUp size={20} />,
    title: 'Nouvelles missions en continu',
    desc: 'Recevez des missions en temps réel classées par priorité et disponibilité géographique.',
    color: '#FF202A',
  },
  {
    icon: <BarChart3 size={20} />,
    title: 'Suivi de vos gains',
    desc: 'Consultez vos revenus journaliers et hebdomadaires directement dans l\'interface chauffeur.',
    color: '#22C55E',
  },
  {
    icon: <Bike size={20} />,
    title: 'Gestion de votre scooter',
    desc: 'Gérez vos disponibilités, votre véhicule et vos services depuis une interface dédiée.',
    color: '#38BDF8',
  },
  {
    icon: <Star size={20} />,
    title: 'Évaluations clients',
    desc: 'Recevez des avis clients et bâtissez votre réputation sur la plateforme REDGO.',
    color: '#F59E0B',
  },
]

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export function DriversPageContent() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', phone: '', city: '', vehicle: '', message: '',
  })
  const [state, setState] = useState<FormState>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('submitting')
    // Simulation — no backend configured
    await new Promise(r => setTimeout(r, 1200))
    setState('success')
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-[var(--secondary-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                Recrutement
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
                Rejoignez l&apos;équipe <span className="text-[#FF202A]">REDGO</span>
              </h1>
              <p className="text-[var(--foreground-secondary)] text-lg leading-relaxed mb-6">
                Devenez chauffeur REDGO à M&apos;Saken ou Messaadine. Gérez vos horaires, 
                recevez des missions et augmentez vos revenus.
              </p>
              <div className="p-4 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl">
                <p className="text-sm font-semibold text-[var(--foreground)] mb-1">Commission Scooter Taxi</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-[#22C55E]">85%</span>
                  <span className="text-sm text-[var(--foreground-secondary)]">reversés au chauffeur *</span>
                </div>
                <p className="text-xs text-[var(--foreground-secondary)] mt-2">
                  * Taux indicatif, soumis aux conditions contractuelles applicables. À confirmer lors de l&apos;inscription.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {advantages.map((adv, i) => (
                <div key={adv.title} className="card p-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-white"
                    style={{ backgroundColor: adv.color }}
                  >
                    {adv.icon}
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--foreground)] mb-1">{adv.title}</h3>
                  <p className="text-xs text-[var(--foreground-secondary)] leading-relaxed">{adv.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 lg:py-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Candidature"
            title="Postuler comme "
            highlight="chauffeur"
            description="Remplissez le formulaire ci-dessous. Notre équipe vous contactera dans les plus brefs délais."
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
                <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">Candidature reçue !</h3>
                <p className="text-[var(--foreground-secondary)] text-sm">
                  Votre candidature a été enregistrée. Notre équipe vous contactera prochainement.
                </p>
                <p className="text-xs text-[var(--foreground-secondary)] mt-3 italic">
                  Note : Ce formulaire est en mode démonstration. Pour une candidature officielle, 
                  contactez-nous au <a href="tel:+21650443951" className="text-[#FF202A]">+216 50 443 951</a>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Prénom *</label>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      placeholder="Votre prénom"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--elevated-bg)] border border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--foreground-secondary)] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF202A] focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Nom *</label>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                      placeholder="Votre nom"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--elevated-bg)] border border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--foreground-secondary)] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF202A] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Téléphone *</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    type="tel"
                    placeholder="+216 XX XXX XXX"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--elevated-bg)] border border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--foreground-secondary)] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF202A] focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Ville / Zone *</label>
                  <select
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[var(--elevated-bg)] border border-[var(--border-color)] text-[var(--foreground)] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF202A] focus:border-transparent transition-all"
                  >
                    <option value="">Sélectionnez votre zone</option>
                    <option value="msaken">M&apos;Saken</option>
                    <option value="messaadine">Messaadine</option>
                    <option value="autre">Autre (zone limitrophe)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Type de véhicule *</label>
                  <select
                    name="vehicle"
                    value={form.vehicle}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[var(--elevated-bg)] border border-[var(--border-color)] text-[var(--foreground)] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF202A] focus:border-transparent transition-all"
                  >
                    <option value="">Sélectionnez votre véhicule</option>
                    <option value="scooter">Scooter</option>
                    <option value="moto">Moto</option>
                    <option value="velo">Vélo électrique</option>
                    <option value="voiture">Voiture</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Message (optionnel)</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Parlez-nous de vous, de votre expérience..."
                    className="w-full px-4 py-3 rounded-xl bg-[var(--elevated-bg)] border border-[var(--border-color)] text-[var(--foreground)] placeholder-[var(--foreground-secondary)] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF202A] focus:border-transparent transition-all resize-none"
                  />
                </div>

                <div className="p-3 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-xl text-xs text-[var(--foreground-secondary)]">
                  ⚠️ Ce formulaire est en mode démonstration. Pour une candidature officielle, contactez-nous directement au{' '}
                  <a href="tel:+21650443951" className="text-[#FF202A] font-semibold">+216 50 443 951</a>.
                </div>

                <button
                  type="submit"
                  disabled={state === 'submitting'}
                  className="w-full flex items-center justify-center gap-2 bg-[#FF202A] hover:bg-[#CC1A22] disabled:opacity-60 text-white px-6 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200"
                >
                  {state === 'submitting' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Envoyer ma candidature
                    </>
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
