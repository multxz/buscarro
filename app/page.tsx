import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { HeroSection } from '@/components/home/hero-section'
import { BrandsSection } from '@/components/home/brands-section'
import { FeaturedSection } from '@/components/home/featured-section'
import { HowItWorksSection } from '@/components/home/how-it-works-section'
import { CTASection } from '@/components/home/cta-section'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <BrandsSection />
        <FeaturedSection />
        <HowItWorksSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
