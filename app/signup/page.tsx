import { Metadata } from 'next'
import Link from 'next/link'
import { SignupForm } from '@/components/auth/signup-form'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Créer un compte - LuxeStay',
  description: 'Créez un nouveau compte LuxeStay',
}

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-background to-secondary/20 px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground mb-6 transition">
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-2">Créer un compte</h1>
          <p className="text-foreground/60">Rejoignez LuxeStay et commencez à réserver des chambres premium</p>
        </div>

        {/* Form Card */}
        <Card className="border-2 border-border/50 shadow-lg">
          <div className="p-8">
            <SignupForm />
          </div>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-foreground/60">
          <p>
            En vous inscrivant, vous acceptez nos{' '}
            <Link href="#" className="text-primary hover:underline">
              Conditions d'utilisation
            </Link>
            {' '}et notre{' '}
            <Link href="#" className="text-primary hover:underline">
              Politique de confidentialité
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
