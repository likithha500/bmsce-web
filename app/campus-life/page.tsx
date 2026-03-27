import { Metadata } from 'next'
import { CampusHero } from '@/components/campus/CampusHero'
import { Facilities } from '@/components/campus/Facilities'
import { CampusGallery } from '@/components/campus/CampusGallery'

export const metadata: Metadata = {
  title: 'Campus Life | BMS College',
  description: 'Experience vibrant campus life with clubs, events, and world-class facilities',
}

export default function CampusLifePage() {
  return (
    <main className="w-full pt-20">
      <CampusHero />
      <Facilities />
      <CampusGallery />
    </main>
  )
}
