'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingBag, Package, Bike, CheckCircle, ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const marketCategories = [
  { src: '/assets/food_boissons-eaux.png', label: 'Eau & Boissons' },
  { src: '/assets/food_plats-tunisiens.png', label: 'Épicerie' },
  { src: '/assets/food_desserts.png', label: 'Desserts' },
]

const foodCategories = [
  { src: '/assets/icon_pizzas.png', label: 'Pizzas' },
  { src: '/assets/icon_burgers.png', label: 'Burgers' },
  { src: '/assets/icon_tacos.png', label: 'Tacos' },
  { src: '/assets/icon_panini.png', label: 'Panini' },
  { src: '/assets/icon_baquette-farcie.png', label: 'Baguette' },
  { src: '/assets/icon_chappati.png', label: 'Chappati' },
  { src: '/assets/icon_plats-tunisiens.png', label: 'Plats Tunisiens' },
  { src: '/assets/icon_ma9loub.png', label: 'Ma9loub' },
  { src: '/assets/icon_mtabga.png', label: 'Mtabga' },
  { src: '/assets/icon_tabouna.png', label: 'Tabouna' },
  { src: '/assets/icon_desserts.png', label: 'Desserts' },
  { src: '/assets/icon_boissons-eaux.png', label: 'Boissons' },
]

export function ServicesPageContent() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-[var(--secondary-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              Nos Services
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--foreground)]">
              Tout ce que REDGO vous offre
            </h1>
            <p className="mt-4 text-[var(--foreground-secondary)] text-lg max-w-2xl mx-auto">
              Une plateforme, trois services essentiels — disponibles à M&apos;Saken et Messaadine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* REDGO Food */}
      <section id="food" className="py-16 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#FF202A]/10 text-[#FF202A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                <ShoppingBag size={12} /> REDGO FOOD
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
                Vos restaurants préférés livrés chez vous
              </h2>
              <p className="text-[var(--foreground-secondary)] leading-relaxed mb-6">
                Vos restaurants et fast-foods préférés de M&apos;Saken et Messaadine livrés directement chez vous.
                Commandez facilement depuis votre smartphone.
              </p>
              <ul className="space-y-3">
                {[
                  'Restaurants partenaires locaux sélectionnés',
                  'Menus complets avec variantes et suppléments',
                  'Ajout rapide au panier en un clic',
                  'Panier partagé entre amis ou famille',
                  'Suivi de commande en temps réel',
                  'Contact direct avec le livreur',
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[var(--foreground-secondary)]">
                    <CheckCircle size={16} className="text-[#FF202A] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Food categories grid */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="card p-6">
                <p className="text-sm font-semibold text-[var(--foreground)] mb-4">Catégories disponibles</p>
                <div className="grid grid-cols-4 gap-3">
                  {foodCategories.map((cat) => (
                    <div key={cat.label} className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-2xl bg-[var(--elevated-bg)] flex items-center justify-center overflow-hidden">
                        <Image src={cat.src} alt={cat.label} width={40} height={40} className="object-contain" />
                      </div>
                      <span className="text-[9px] text-center text-[var(--foreground-secondary)] font-medium leading-tight">{cat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COURSES REDGO */}
      <section id="market" className="py-16 lg:py-24 bg-[var(--secondary-bg)] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:order-2"
            >
              <div className="card p-6">
                <p className="text-sm font-semibold text-[var(--foreground)] mb-4">Produits disponibles</p>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Eau & Boissons', color: '#38BDF8' },
                    { label: 'Lait & Produits laitiers', color: '#F59E0B' },
                    { label: 'Épicerie', color: '#22C55E' },
                    { label: 'Pharmacie', color: '#EF4444' },
                    { label: 'Produits locaux', color: '#8B5CF6' },
                    { label: 'Divers', color: '#FF202A' },
                  ].map((cat) => (
                    <div key={cat.label} className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-[var(--elevated-bg)]">
                      <div className="w-8 h-8 rounded-full" style={{ backgroundColor: cat.color + '30', border: `2px solid ${cat.color}` }} />
                      <span className="text-[9px] text-center text-[var(--foreground-secondary)] font-medium leading-tight">{cat.label}</span>
                    </div>
                  ))}
                </div>
                {/* Delivery price */}
                <div className="mt-4 p-4 bg-[#38BDF8]/10 rounded-2xl border border-[#38BDF8]/20">
                  <p className="text-xs text-[var(--foreground-secondary)]">Frais de livraison</p>
                  <p className="text-2xl font-black text-[#38BDF8]">2.500 DT</p>
                  <p className="text-xs text-[var(--foreground-secondary)] mt-1">Prix des produits non inclus dans ce tarif</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:order-1"
            >
              <div className="inline-flex items-center gap-2 bg-[#38BDF8]/10 text-[#38BDF8] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                <Package size={12} /> COURSES REDGO — MARKET & HUB
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
                Vos courses livrées à votre porte
              </h2>
              <p className="text-[var(--foreground-secondary)] leading-relaxed mb-6">
                Les produits essentiels du quotidien livrés rapidement à votre porte.
                Eau, lait, épicerie, pharmacie — tout ce dont vous avez besoin.
              </p>
              <div className="p-4 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-2xl mb-6">
                <div className="flex items-center gap-2 text-[#F59E0B] mb-2">
                  <ArrowRight size={14} />
                  <span className="text-sm font-semibold">Information tarification</span>
                </div>
                <p className="text-sm text-[var(--foreground-secondary)]">
                  Le tarif de <strong className="text-[var(--foreground)]">2.500 DT</strong> correspond uniquement
                  aux frais de livraison. Le prix des produits commandés s&apos;y ajoute selon les tarifs du commerce partenaire.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* REDGO MOBILITY */}
      <section id="mobility" className="py-16 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-[#22C55E]/10 text-[#22C55E] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                <Bike size={12} /> REDGO MOBILITY
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
                Scooter Taxi & Livraison de colis
              </h2>
              <p className="text-[var(--foreground-secondary)] leading-relaxed mb-6">
                Déplacez-vous ou envoyez vos colis simplement et rapidement avec
                nos chauffeurs REDGO disponibles à M&apos;Saken et Messaadine.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Scooter Taxi',
                    items: ['Transport d\'un passager', 'Aller simple', 'Aller-retour', 'Tarification par distance'],
                    color: '#22C55E',
                  },
                  {
                    title: 'Envoi de Colis',
                    items: ['Porte-à-porte', 'Sélection sur carte', 'Calcul de distance', 'Tarif transparent'],
                    color: '#F59E0B',
                  },
                ].map((group) => (
                  <div key={group.title} className="card p-4">
                    <h3 className="text-sm font-bold mb-3" style={{ color: group.color }}>{group.title}</h3>
                    <ul className="space-y-1.5">
                      {group.items.map(item => (
                        <li key={item} className="flex items-center gap-2 text-xs text-[var(--foreground-secondary)]">
                          <CheckCircle size={12} style={{ color: group.color }} className="flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="card p-6">
                <Image
                  src="/assets/service-scooter.jpg"
                  alt="REDGO Mobility - Scooter Taxi"
                  width={600}
                  height={400}
                  className="rounded-2xl object-cover w-full"
                />
                <div className="mt-4 p-3 bg-[#22C55E]/10 rounded-xl border border-[#22C55E]/20">
                  <p className="text-xs text-[#22C55E] font-semibold">💡 Tarification transparente</p>
                  <p className="text-xs text-[var(--foreground-secondary)] mt-1">
                    Le prix est calculé selon la distance réelle entre le point de départ et la destination, 
                    visible avant confirmation.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
