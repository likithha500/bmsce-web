'use client'

import { motion } from 'framer-motion'

export function AboutHero() {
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
            Our Story
          </h1>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Founded with a vision to create engineers who are not just technically sound but also ethically responsible and socially conscious, BMS College of Engineering has been a beacon of excellence in technical education since its inception.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <motion.div
              className="glass p-8 rounded-2xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4 text-primary">Our Vision</h3>
              <p className="text-muted-foreground">
                To be a globally recognized institution of excellence, fostering innovation, creativity, and ethical thinking in engineering education.
              </p>
            </motion.div>

            <motion.div
              className="glass p-8 rounded-2xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-4 text-accent">Our Mission</h3>
              <p className="text-muted-foreground">
                To impart quality engineering education through innovation, developing competent engineers with values and skills to contribute to nation-building.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
