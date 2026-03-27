'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const facilities = [
  {
    title: 'Modern Laboratories',
    description: 'State-of-the-art labs for hands-on learning and research',
    icon: '🔬',
  },
  {
    title: 'Central Library',
    description: 'Over 50,000 books and digital resources',
    icon: '📚',
  },
  {
    title: 'Sports Complex',
    description: 'Cricket, football, basketball courts and gym',
    icon: '🏆',
  },
  {
    title: 'Student Hostels',
    description: 'Comfortable and secure residential facilities',
    icon: '🏠',
  },
  {
    title: 'Cafeteria & Food Court',
    description: 'Diverse cuisines and hygienic food services',
    icon: '🍽️',
  },
  {
    title: 'Innovation Hub',
    description: 'Entrepreneurship center with startup support',
    icon: '💡',
  },
]

const clubs = [
  'Robotics & AI Club',
  'Coding Community',
  'Cultural Forum',
  'Sports Club',
  'Debate Society',
  'Photography Club',
  'Music & Arts',
  'Environmental Club',
]

export function Facilities() {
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
      transition: { duration: 0.5 },
    },
  }

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Facilities Section */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">Campus Facilities</h2>
          <p className="text-lg text-muted-foreground mb-12">
            Everything you need for a complete campus experience
          </p>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass p-8 rounded-2xl group hover:shadow-glow transition-all"
                whileHover={{ y: -5 }}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {facility.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{facility.title}</h3>
                <p className="text-muted-foreground">{facility.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Clubs Section */}
        <motion.div
          className="pt-12 border-t border-border"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-4xl font-bold mb-4">Student Clubs & Activities</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join diverse clubs and pursue your passions
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {clubs.map((club, index) => (
              <motion.div
                key={index}
                className="glass p-6 rounded-xl text-center group cursor-pointer hover:shadow-glow transition-all"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="font-semibold text-primary group-hover:text-accent transition-colors">
                  {club}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
