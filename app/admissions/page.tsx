import { Metadata } from 'next'
import { AdmissionsHero } from '@/components/admissions/AdmissionsHero'
import { EligibilityChecker } from '@/components/admissions/EligibilityChecker'
import { AdmissionProcess } from '@/components/admissions/AdmissionProcess'
import { AdmissionForm } from '@/components/admissions/AdmissionForm'

export const metadata: Metadata = {
  title: 'Admissions | BMS College',
  description: 'Apply to BMS College of Engineering. Check eligibility and apply online.',
}

export default function AdmissionsPage() {
  return (
    <main className="w-full pt-20">
      <AdmissionsHero />
      <AdmissionProcess />
      <EligibilityChecker />
      <AdmissionForm />
    </main>
  )
}
