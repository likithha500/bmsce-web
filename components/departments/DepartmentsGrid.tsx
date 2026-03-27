'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const departments = [
  {
    name: 'Computer Science & Engineering',
    icon: '💻',
    description: 'Study software development, AI, machine learning, and modern computing technologies.',
    courses: ['AI & ML', 'Cloud Computing', 'Cybersecurity', 'Data Science'],
    faculty: 45,
  },
  {
    name: 'Mechanical Engineering',
    icon: '⚙️',
    description: 'Master the design and manufacturing of mechanical systems and machines.',
    courses: ['CAD', 'Thermodynamics', 'Manufacturing', 'Robotics'],
    faculty: 38,
  },
  {
    name: 'Electronics & Communication',
    icon: '📡',
    description: 'Explore electronics, signals, communication systems, and embedded technology.',
    courses: ['Signal Processing', 'VLSI Design', '5G Technology', 'IoT'],
    faculty: 35,
  },
  {
    name: 'Civil Engineering',
    icon: '🏗️',
    description: 'Design and build infrastructure projects that shape our world.',
    courses: ['Structural Design', 'Geotechnics', 'Transportation', 'Water Resources'],
    faculty: 32,
  },
  {
    name: 'Electrical Engineering',
    icon: '⚡',
    description: 'Harness electrical power and develop sustainable energy solutions.',
    courses: ['Power Systems', 'Renewable Energy', 'Control Systems', 'Smart Grids'],
    faculty: 40,
  },
  {
    name: 'Information Technology',
    icon: '🖥️',
    description: 'Master information systems, enterprise solutions, and digital transformation.',
    courses: ['Web Development', 'Database Systems', 'Enterprise Software', 'DevOps'],
    faculty: 42,
  },
]

export function DepartmentsGrid() {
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
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {departments.map((dept, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass p-8 rounded-2xl group cursor-pointer hover:shadow-glow transition-all"
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Icon */}
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {dept.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3">{dept.name}</h3>

              {/* Description */}
              <p className="text-muted-foreground mb-6">{dept.description}</p>

              {/* Courses */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-primary mb-2">Specializations</h4>
                <div className="flex flex-wrap gap-2">
                  {dept.courses.map((course, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Faculty Count */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="text-sm text-muted-foreground">{dept.faculty} Faculty Members</span>
                <motion.button
                  className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-semibold text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
