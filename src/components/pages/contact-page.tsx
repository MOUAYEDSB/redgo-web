'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MessageCircle, MapPin, Send, CheckCircle } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_URL, EMAIL, EMAIL_URL, WHATSAPP_URL } from '@/lib/utils'

type FormState = 'idle' | 'submitting' | 'success'

export function ContactPageContent() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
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

  const contacts = [
    { icon: <Phone size={20} />, label: 'Téléphone', value: PHONE_DISPLAY, href: PHONE_URL, color: '#FF202A' },
    { icon: <Mail size={20} />, label: 'Email', value: EMAIL, href: EMAIL_URL, color: '#38BDF8' },
    { icon: <MessageCircle size={20} />, label: 'WhatsApp', value: 'Écrire sur WhatsApp', href: WHATSAPP_URL, color: '#22C55E', external: true },
    { icon: <MapPin size={20} />, label: 'Zone de service', value: 'M\'Saken & Messaadine, Tunisie', href: null, color: '#F59E0B' },
  ]

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-[var(--secondary-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Contactez-nous
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--foreground)]">
              Nous sommes là pour vous
            </h1>
            <p className="mt-4 text-[var(--foreground-secondary)] text-lg max-w-xl mx-auto">
              Besoin d&apos;aide ? Notre équipe REDGO répond rapidement à vos questions.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-6">Coordonnées</h2>
            {contacts.map((c) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="card p-4 flex items-center gap-4"
              >
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: c.color + '15', color: c.color }}
                >
                  {c.icon}
                </div>
                <div>
                  <p className="text-xs text-[var(--foreground-secondary)] font-medium">{c.label}</p>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.external ? '_blank' : undefined}
                      rel={c.external ? 'noopener noreferrer' : undefined}
                      className="text-sm font-semibold text-[var(--foreground)] hover:text-[#FF202A] transition-colors duration-200"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-[var(--foreground)]">{c.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-6">Envoyez un message</h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card p-6 md:p-8"
            >
              {state === 'success' ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-[#22C55E]/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-[#22C55E]" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">Message envoyé !</h3>
                  <p className="text-[var(--foreground-secondary)] text-sm">
                    Merci de nous avoir contacté. Notre équipe reviendra vers vous rapidement.
                  </p>
                  <p className="text-xs text-[var(--foreground-secondary)] mt-3 italic">
                    Ce formulaire est en mode démonstration. Pour un traitement immédiat, appelez le{' '}
                    <a href="tel:+21650443951" className="text-[#FF202A]">+216 50 443 951</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Nom *</label>
                      <input name="name" value={form.name} onChange={handleChange} required placeholder="Votre nom" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Téléphone</label>
                      <input name="phone" value={form.phone} onChange={handleChange} type="tel" placeholder="+216 XX XXX XXX" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Email</label>
                    <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="votre@email.com" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Sujet *</label>
                    <select name="subject" value={form.subject} onChange={handleChange} required className={inputClass}>
                      <option value="">Sélectionnez un sujet</option>
                      <option value="commande">Problème de commande</option>
                      <option value="chauffeur">Recrutement chauffeur</option>
                      <option value="partenariat">Partenariat commercial</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} required rows={4} placeholder="Décrivez votre demande..." className={`${inputClass} resize-none`} />
                  </div>

                  <div className="p-3 bg-[#F59E0B]/10 border border-[#F59E0B]/20 rounded-xl text-xs text-[var(--foreground-secondary)]">
                    ⚠️ Ce formulaire est en mode démonstration. Pour un traitement immédiat, contactez-nous au{' '}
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
                      <><Send size={16} /> Envoyer le message</>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
