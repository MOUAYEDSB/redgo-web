import type { Metadata } from 'next'
import { PartnersPageContent } from '@/components/pages/partners-page'

export const metadata: Metadata = {
  title: 'Partenaires',
  description:
    'Développez votre activité avec REDGO. Rejoignez notre réseau de restaurants et commerces à M\'Saken et Messaadine.',
}

export default function PartnersPage() {
  return <PartnersPageContent />
}
