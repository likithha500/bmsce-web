import { Metadata } from 'next'
import { AboutHero } from '@/components/about/AboutHero'
import { Mission } from '@/components/about/Mission'
import { Timeline } from '@/components/about/Timeline'

export const metadata: Metadata = {
  title: 'About BMS College',
  description: 'Learn about BMS College of Engineering history, mission, and values',
}

export default function AboutPage() {
  return (
    <main className="w-full pt-20">
      <AboutHero />
      <Mission />
      <Timeline />
    </main>
  )
}
