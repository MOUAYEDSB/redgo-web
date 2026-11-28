'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, ShoppingBag, Bike, Package } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const services = [
  {
    id: 'food',
    icon: <ShoppingBag size={24} />,
    image: '/assets/service-food.jpg',
    badge: 'REDGO FOOD',
    color: '#FF202A',
    title: 'Restaurants livrés chez vous',
    description:
      'Vos restaurants et fast-foods préférés de M\'Saken et Messaadine livrés directement chez vous.',
    features: [
      'Restaurants partenaires locaux',
      'Menus et variantes disponibles',
      'Ajout rapide au panier',
      'Panier partagé',
    ],
    href: '/services#food',
  },
  {
    id: 'market',
    icon: <Package size={24} />,
    image: '/assets/service-courses.jpg',
    badge: 'COURSES REDGO',
    color: '#38BDF8',
    title: 'Produits du quotidien',
    description:
      'Les produits essentiels du quotidien livrés rapidement à votre porte.',
    features: [
      'Eau, Lait, Épicerie',
      'Pharmacie, Produits locaux',
      'Livraison à 2.500 DT *',
      'Commande simplifiée',
    ],
    note: '* Tarif de livraison uniquement, prix des produits non inclus.',
    href: '/services#market',
  },
  {
    id: 'mobility',
    icon: <Bike size={24} />,
    image: '/assets/service-scooter.jpg',
    badge: 'REDGO MOBILITY',
    color: '#22C55E',
    title: 'Scooter Taxi & Colis',
    description:
      'Déplacez-vous ou envoyez vos colis simplement et rapidement avec nos chauffeurs.',
    features: [
      'Scooter taxi (1 passager)',
      'Aller simple & aller-retour',
      'Envoi de colis porte-à-porte',
      'Tarification transparente',
    ],
    href: '/services#mobility',
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[var(--secondary-bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Nos Services"
          title="Tout ce dont vous avez besoin,"
          highlight=" en un seul endroit"
          description="REDGO regroupe livraison de repas, courses quotidiennes, scooter taxi et envoi de colis — disponible à M'Saken et Messaadine."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card overflow-hidden hover:border-[var(--border-color)] hover:-translate-y-1 transition-all duration-300 group flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.badge}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {/* Badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: service.color }}
                >
                  {service.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4 text-white"
                  style={{ backgroundColor: service.color + '20', color: service.color }}
                >
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">{service.title}</h3>
                <p className="text-sm text-[var(--foreground-secondary)] mb-4 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-4 flex-1">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)]">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: service.color }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {service.note && (
                  <p className="text-xs text-[var(--foreground-secondary)] italic mb-3">{service.note}</p>
                )}

                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-200 mt-auto"
                  style={{ color: service.color }}
                >
                  En savoir plus <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
