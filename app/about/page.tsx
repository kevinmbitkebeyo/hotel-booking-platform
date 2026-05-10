import { Metadata } from 'next'
import { AboutContent } from './about-content'

export const metadata: Metadata = {
  title: 'À propos - LuxeStay',
  description: 'Découvrez LuxeStay et notre mission de révolutionner les réservations d\'hôtels.',
}

export default function AboutPage() {
  return <AboutContent />
}
