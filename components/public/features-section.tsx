'use client'

import { CheckCircle, Clock, Lock, Award } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: Clock,
    title: 'Réservation instantanée',
    description: 'Réservez votre chambre en quelques secondes grâce à notre processus simplifié',
  },
  {
    icon: Lock,
    title: 'Paiement sécurisé',
    description: 'Vos paiements sont protégés par une sécurité de premier ordre',
  },
  {
    icon: Award,
    title: 'Meilleure garantie',
    description: 'Nous garantissons les meilleurs tarifs pour notre sélection de chambres premium',
  },
  {
    icon: CheckCircle,
    title: 'Support 24/7',
    description: 'Notre équipe d\'assistance est toujours disponible pour vous aider',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Pourquoi choisir LuxeStay
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Découvrez la différence avec notre service premium et nos équipements exceptionnels
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                className="relative p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                {/* Icon */}
                <div className="mb-4 inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground/60">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
