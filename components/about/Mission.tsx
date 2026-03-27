'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const values = [
  {
    title: 'Excellence',
    description: 'Pursuing the highest standards in education and research',
    icon: '⭐',
  },
  {
    title: 'Innovation',
    description: 'Encouraging creative thinking and technological advancement',
    icon: '💡',
  },
  {
    title: 'Integrity',
    description: 'Maintaining ethical standards in all endeavors',
    icon: '🤝',
  },
  {
    title: 'Inclusivity',
    description: 'Fostering a diverse and welcoming community',
    icon: '🌍',
  },
  {
    title: 'Leadership',
    description: 'Developing future leaders with vision and responsibility',
    icon: '👥',
  },
  {
    title: 'Sustainability',
    description: 'Building solutions for environmental challenges',
    icon: '🌱',
  },
]

export function Mission() {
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
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Guided by principles that define our commitment to excellence and societal contribution
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass p-8 rounded-2xl group hover:shadow-glow transition-all"
              whileHover={{ y: -5 }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
