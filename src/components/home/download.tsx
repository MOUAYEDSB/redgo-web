'use client'

import { motion } from 'framer-motion'
import { Download, Smartphone } from 'lucide-react'
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/utils'

export function DownloadSection() {
  return (
    <section id="download" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF202A] to-[#CC1A22] p-10 md:p-16 text-center text-white"
        >
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -translate-x-1/3 translate-y-1/3" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Smartphone size={16} />
              Application Mobile
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Téléchargez REDGO
            </h2>
            <p className="text-white/80 text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Rejoignez des centaines de clients à M&apos;Saken et Messaadine qui font
              confiance à REDGO pour leurs livraisons et déplacements.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={PLAY_STORE_URL}
                className="inline-flex items-center gap-3 bg-white text-[#FF202A] px-6 py-3.5 rounded-xl font-bold hover:bg-gray-100 transition-all duration-200 shadow-lg min-w-[180px] justify-center"
              >
                <Download size={20} />
                Google Play
              </a>
              <a
                href={APP_STORE_URL}
                className="inline-flex items-center gap-3 bg-white/15 hover:bg-white/25 text-white px-6 py-3.5 rounded-xl font-bold transition-all duration-200 border border-white/30 min-w-[180px] justify-center"
              >
                <Smartphone size={20} />
                App Store
                <span className="text-xs font-normal opacity-70">(bientôt)</span>
              </a>
            </div>

            <p className="mt-6 text-white/60 text-xs">
              Disponible à M&apos;Saken &amp; Messaadine · Livraison rapide · Paiement en espèces
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
