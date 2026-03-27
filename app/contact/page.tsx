import { Metadata } from 'next'
import { ContactHero } from '@/components/contact/ContactHero'
import { ContactForm } from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us | BMS College',
  description: 'Get in touch with BMS College of Engineering',
}

export default function ContactPage() {
  return (
    <main className="w-full pt-20">
      <ContactHero />
      <ContactForm />
    </main>
  )
}
