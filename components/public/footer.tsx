import Link from 'next/link'
import { Separator } from '@/components/ui/separator'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-6 rounded bg-primary"></div>
              <span className="text-lg font-bold text-primary">LuxeStay</span>
            </div>
            <p className="text-sm text-foreground/60">
              Les réservations d'hôtels premium rendues simples et élégantes.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Entreprise</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  Carrières
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  Centre d'aide
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  Nous contacter
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  Statut
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Légal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  Conditions d'utilisation
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
                  Politique relative aux cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-foreground/60">
            © 2024 LuxeStay. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
              Twitter
            </Link>
            <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
              Facebook
            </Link>
            <Link href="#" className="text-sm text-foreground/60 hover:text-foreground transition">
              Instagram
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
