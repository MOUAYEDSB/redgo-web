import type { Metadata } from 'next'
import { HowItWorksPageContent } from '@/components/pages/how-it-works-page'

export const metadata: Metadata = {
  title: 'Comment ça marche',
  description:
    'Apprenez comment utiliser REDGO pour commander vos repas, faire vos courses ou réserver votre transport à M\'Saken et Messaadine.',
}

export default function HowItWorksPage() {
  return <HowItWorksPageContent />
}
