import type { Metadata } from 'next'
import { ServicesPageContent } from '@/components/pages/services-page'

export const metadata: Metadata = {
  title: 'Nos Services',
  description:
    'Découvrez tous les services REDGO : livraison de repas, courses quotidiennes, scooter taxi et envoi de colis à M\'Saken et Messaadine.',
}

export default function ServicesPage() {
  return <ServicesPageContent />
}
