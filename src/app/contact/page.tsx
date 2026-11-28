import type { Metadata } from 'next'
import { ContactPageContent } from '@/components/pages/contact-page'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez REDGO Sahel par téléphone, email ou WhatsApp. Nous sommes disponibles pour vous aider à M\'Saken et Messaadine.',
}

export default function ContactPage() {
  return <ContactPageContent />
}
