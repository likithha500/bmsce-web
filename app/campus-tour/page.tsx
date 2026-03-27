import { Metadata } from 'next'
import { Campus3D } from '@/components/Campus3D'

export const metadata: Metadata = {
  title: 'Virtual Campus Tour | BMS College',
  description: 'Take a 3D virtual tour of BMS College campus',
}

export default function CampusTourPage() {
  return (
    <div className="w-full min-h-screen">
      <Campus3D />
    </div>
  )
}
