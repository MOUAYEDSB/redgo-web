'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight, Star, Zap, Shield } from 'lucide-react'
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/utils'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF202A]/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#FF202A]/5 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <div>
            {/* Zone badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-2 rounded-full text-xs font-semibold mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF202A] animate-pulse" />
              <MapPin size={12} />
              Disponible à M&apos;Saken &amp; Messaadine
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-tight"
            >
              Vos trajets, repas et courses à{' '}
              <span className="text-[#FF202A]">M&apos;Saken</span> &amp;{' '}
              <span className="text-[#FF202A]">Messaadine</span>,{' '}
              <span className="whitespace-nowrap">en quelques minutes.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-base md:text-lg text-[var(--foreground-secondary)] leading-relaxed max-w-lg"
            >
              REDGO simplifie votre quotidien : commandez vos repas, faites vos
              courses ou réservez votre transport en quelques clics.
            </motion.p>

            {/* Stats pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3 mt-6"
            >
              {[
                { icon: <Zap size={13} />, label: 'Livraison rapide' },
                { icon: <Shield size={13} />, label: 'Paiement sécurisé' },
                { icon: <Star size={13} />, label: 'Service noté 5★' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="inline-flex items-center gap-1.5 bg-[var(--card-bg)] border border-[var(--border-color)] text-[var(--foreground-secondary)] px-3 py-1.5 rounded-full text-xs font-medium"
                >
                  <span className="text-[#FF202A]">{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 mt-8"
            >
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 bg-[#FF202A] hover:bg-[#CC1A22] text-white px-6 py-3.5 rounded-xl text-base font-semibold transition-all duration-200 hover:shadow-[0_0_30px_rgba(255,32,42,0.4)] active:scale-95"
              >
                Découvrir REDGO
                <ArrowRight size={18} />
              </Link>
              <a
                href={PLAY_STORE_URL}
                id="download"
                className="inline-flex items-center justify-center gap-2 bg-[var(--card-bg)] border border-[var(--border-color)] text-[var(--foreground)] px-6 py-3.5 rounded-xl text-base font-semibold hover:bg-[var(--elevated-bg)] transition-all duration-200 active:scale-95"
              >
                Télécharger l&apos;application
              </a>
            </motion.div>

            {/* Download store badges */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-4 text-xs text-[var(--foreground-secondary)]"
            >
              Disponible sur Android · iOS bientôt disponible
            </motion.p>
          </div>

          {/* Right: Visual mockup area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            {/* Phone mockup placeholder */}
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 bg-[#FF202A]/20 blur-[60px] rounded-full scale-75" />

              {/* Phone frame */}
              <div className="relative w-56 h-[460px] sm:w-64 sm:h-[520px] bg-[var(--card-bg)] border-2 border-[var(--border-color)] rounded-[40px] shadow-2xl overflow-hidden">
                {/* Status bar */}
                <div className="flex items-center justify-between px-5 pt-4 pb-2">
                  <span className="text-xs text-[var(--foreground-secondary)] font-medium">9:41</span>
                  <div className="w-16 h-4 bg-[var(--elevated-bg)] rounded-full" />
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-[var(--elevated-bg)]" />
                    <div className="w-3 h-3 rounded-full bg-[var(--elevated-bg)]" />
                  </div>
                </div>

                {/* App content placeholder */}
                <div className="px-4 pb-4 flex flex-col h-full">
                  {/* Logo area */}
                  <div className="flex items-center gap-2 mt-2 mb-4">
                    <div className="w-8 h-8 rounded-xl bg-[#FF202A] flex items-center justify-center">
                      <span className="text-white text-xs font-black">R</span>
                    </div>
                    <span className="text-xs font-bold text-[var(--foreground)]">REDGO</span>
                  </div>

                  {/* Food images carousel */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="rounded-2xl overflow-hidden h-20 relative bg-[var(--elevated-bg)]">
                      <Image
                        src="/assets/food_pizzas.png"
                        alt="Pizzas"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden h-20 relative bg-[var(--elevated-bg)]">
                      <Image
                        src="/assets/food_burgers.png"
                        alt="Burgers"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Mock card */}
                  <div className="bg-[var(--elevated-bg)] rounded-2xl p-3 mb-2">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-lg bg-[#FF202A]" />
                      <span className="text-xs font-semibold text-[var(--foreground)]">REDGO Food</span>
                    </div>
                    <div className="h-1.5 bg-[var(--border-color)] rounded-full mb-1.5 w-3/4" />
                    <div className="h-1.5 bg-[var(--border-color)] rounded-full w-1/2" />
                  </div>

                  {/* Mock GPS card */}
                  <div className="bg-[#FF202A]/10 border border-[#FF202A]/20 rounded-2xl p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                      <span className="text-xs font-medium text-[#FF202A]">Suivi en direct</span>
                    </div>
                    <div className="mt-2 h-1.5 bg-[#FF202A]/20 rounded-full w-2/3" />
                  </div>

                  <p className="text-center text-[10px] text-[var(--foreground-secondary)] mt-auto pt-3">
                    Captures à venir
                  </p>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 top-16 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl p-3 shadow-xl max-w-[140px]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#22C55E]/10 flex items-center justify-center">
                    <MapPin size={14} className="text-[#22C55E]" />
                  </div>
                  <div>
                    <p className="text-[9px] text-[var(--foreground-secondary)]">Zone couverte</p>
                    <p className="text-[10px] font-bold text-[var(--foreground)]">M&apos;Saken</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 bottom-24 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl p-3 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={10} className="text-[#F59E0B] fill-[#F59E0B]" />
                    ))}
                  </div>
                </div>
                <p className="text-[9px] text-[var(--foreground-secondary)] mt-0.5">Service noté</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border-2 border-[var(--border-color)] rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-[#FF202A]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
