'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const features = [
  {
    icon: '🏫',
    title: 'World-Class Facilities',
    description: 'State-of-the-art laboratories, libraries, and sports facilities designed for optimal learning experience.',
  },
  {
    icon: '👨‍🎓',
    title: 'Expert Faculty',
    description: 'Learn from distinguished educators with industry experience and research credentials.',
  },
  {
    icon: '🌍',
    title: 'Global Exposure',
    description: 'International collaborations, exchange programs, and partnerships with leading universities.',
  },
  {
    icon: '💼',
    title: 'Career Opportunities',
    description: 'Strong placement records and industry connections ensuring bright career prospects.',
  },
  {
    icon: '🔬',
    title: 'Research Innovation',
    description: 'Cutting-edge research centers focused on solving real-world problems.',
  },
  {
    icon: '🎓',
    title: 'Holistic Development',
    description: 'Comprehensive programs fostering academic excellence and personal growth.',
  },
]

export function Features() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose BMS College?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover what makes our institution a premier destination for quality education and development.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass p-8 rounded-2xl hover:shadow-glow transition-all duration-300 group cursor-pointer"
              whileHover={{ y: -5 }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
