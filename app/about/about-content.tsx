'use client'

import { PublicHeader } from '@/components/public/header'
import { Footer } from '@/components/public/footer'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Heart, Zap, Users } from 'lucide-react'

export function AboutContent() {
  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-secondary/30 to-background">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              À propos de LuxeStay
            </h1>
            <p className="text-xl text-foreground/70">
              Nous avons pour mission de rendre les voyages de luxe accessibles à tous
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-foreground">Notre histoire</h2>
                <p className="text-lg text-foreground/70">
                  Fondée en 2023, LuxeStay est née d'une simple idée : réserver des chambres d'hôtel premium
                  devrait être aussi facile et élégant que les séjours eux-mêmes.
                </p>
                <p className="text-lg text-foreground/70">
                  Nous avons reconnu que les voyageurs méritaient mieux que des processus de réservation compliqués et
                  des frais cachés. Notre équipe d'experts en hôtellerie et de technologues s'est réunie pour créer
                  une plateforme qui célèbre l'art du voyage.
                </p>
                <p className="text-lg text-foreground/70">
                  Aujourd'hui, nous sommes fiers de partenaires avec plus de 500 hôtels et resorts premium dans le monde,
                  aidant des milliers de clients à découvrir leur escapade parfaite.
                </p>
              </div>
              <div className="relative h-96 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-6xl font-bold text-primary mb-2">50k+</p>
                  <p className="text-foreground/60">Voyageurs satisfaits</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 px-4 bg-secondary/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground text-center mb-16">Nos valeurs</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Le client d'abord</h3>
                <p className="text-foreground/70">
                  Chaque décision que nous prenons est guidée par ce qui est le mieux pour nos clients
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Innovation</h3>
                <p className="text-foreground/70">
                  Nous innovons continuellement pour rendre les voyages plus faciles et agréables
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Communauté</h3>
                <p className="text-foreground/70">
                  Nous construisons des connexions significatives entre les voyageurs et les destinations
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Prêt à vivre l'expérience du voyage de luxe?
            </h2>
            <p className="text-xl text-foreground/70 mb-8">
              Commencez à explorer notre collection curatée de chambres premium
            </p>
            <Button size="lg" asChild>
              <Link href="/rooms">Explorer les chambres</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
