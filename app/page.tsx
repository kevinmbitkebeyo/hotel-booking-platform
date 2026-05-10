import { PublicHeader } from '@/components/public/header'
import { HeroSection } from '@/components/public/hero-section'
import { FeaturedRooms } from '@/components/public/featured-rooms'
import { FeaturesSection } from '@/components/public/features-section'
import { Footer } from '@/components/public/footer'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      <main className="flex-1">
        <HeroSection />
        <FeaturedRooms />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  )
}
