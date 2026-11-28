import type { Metadata } from 'next'
import { FaqPageContent } from '@/components/pages/faq-page'

export const metadata: Metadata = {
  title: 'FAQ & Support',
  description:
    'Trouvez les réponses à vos questions sur REDGO : commandes, livraisons, paiements et recrutement de chauffeurs.',
}

export default function FaqPage() {
  return <FaqPageContent />
}
