'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-secondary/30 via-background to-background" />
      
      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 right-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Content */}
      <motion.div
        className="relative max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm font-medium text-foreground">Découvrez la vie de luxe</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Vivez{' '}
          <span className="relative inline-block">
            <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-lg opacity-30" />
            <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              le Confort Premium
            </span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto text-balance"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Réservez des chambres d'hôtel luxueuses en toute transparence. Découvrez les plus beaux hébergements sélectionnés pour les voyageurs exigeants.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button size="lg" asChild className="gap-2">
            <Link href="/rooms">
              Explorer les chambres
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#about">En savoir plus</Link>
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-8 pt-16 border-t border-border/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div>
            <p className="text-3xl md:text-4xl font-bold text-primary">500+</p>
            <p className="text-sm text-foreground/60 mt-2">Chambres premium</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-primary">50k+</p>
            <p className="text-sm text-foreground/60 mt-2">Clients satisfaits</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold text-primary">4.9★</p>
            <p className="text-sm text-foreground/60 mt-2">Note moyenne</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
