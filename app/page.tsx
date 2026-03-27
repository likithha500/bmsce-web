import { Hero } from '@/components/Hero'
import { Features } from '@/components/Features'
import { Stats } from '@/components/Stats'

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <Stats />
      <Features />
    </main>
  )
}
