'use client'

import { motion } from 'framer-motion'

export function DepartmentsHero() {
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
            Our Departments
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore our diverse range of engineering programs, each designed to develop technical expertise and professional skills needed for the modern industry.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
