import { Metadata } from 'next'
import { ContactContent } from './contact-content'

export const metadata: Metadata = {
  title: 'Nous contacter - LuxeStay',
  description: 'Contactez notre équipe d\'assistance',
}

export default function ContactPage() {
  return <ContactContent />
}
