'use client'

import { motion } from 'framer-motion'

export function AdmissionsHero() {
  return (
    <section className="section-padding bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Begin Your Journey
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of students who have transformed their future at BMS College. Our streamlined admission process makes it easy for you to apply.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg shadow-lg"
          >
            Start Your Application
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
