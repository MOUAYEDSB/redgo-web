import { HeroSection } from '@/components/home/hero'
import { ServicesSection } from '@/components/home/services'
import { FeaturesSection } from '@/components/home/features'
import { HowItWorksPreview } from '@/components/home/how-it-works-preview'
import { DownloadSection } from '@/components/home/download'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <FeaturesSection />
      <HowItWorksPreview />
      <DownloadSection />
    </>
  )
}
