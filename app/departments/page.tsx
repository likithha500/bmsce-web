import { Metadata } from 'next'
import { DepartmentsHero } from '@/components/departments/DepartmentsHero'
import { DepartmentsGrid } from '@/components/departments/DepartmentsGrid'

export const metadata: Metadata = {
  title: 'Departments | BMS College',
  description: 'Explore our engineering departments and programs',
}

export default function DepartmentsPage() {
  return (
    <main className="w-full pt-20">
      <DepartmentsHero />
      <DepartmentsGrid />
    </main>
  )
}
