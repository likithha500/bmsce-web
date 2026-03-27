'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  {
    step: 1,
    title: 'Check Eligibility',
    description: 'Verify if you meet the academic and entrance exam requirements',
  },
  {
    step: 2,
    title: 'Prepare Application',
    description: 'Gather all required documents and fill the application form',
  },
  {
    step: 3,
    title: 'Submit Application',
    description: 'Submit your complete application before the deadline',
  },
  {
    step: 4,
    title: 'Merit List Release',
    description: 'Check merit list based on entrance exam scores and criteria',
  },
  {
    step: 5,
    title: 'Document Verification',
    description: 'Complete document verification and counseling process',
  },
  {
    step: 6,
    title: 'Enrollment',
    description: 'Complete enrollment formalities and begin your journey',
  },
]

export function AdmissionProcess() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Admission Process</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple and transparent process to help you get admitted
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              className="glass p-8 rounded-2xl relative"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Step number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {item.step}
              </div>

              <h3 className="text-xl font-bold mt-4 mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>

              {/* Arrow connector */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
