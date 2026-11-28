import type { Metadata } from 'next'
import { DriversPageContent } from '@/components/pages/drivers-page'

export const metadata: Metadata = {
  title: 'Espace Chauffeur',
  description:
    'Rejoignez l\'équipe REDGO en tant que chauffeur et bénéficiez d\'une commission avantageuse à M\'Saken et Messaadine.',
}

export default function DriversPage() {
  return <DriversPageContent />
}
