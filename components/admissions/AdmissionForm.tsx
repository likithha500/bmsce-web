'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export function AdmissionForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    board: '',
    score: '',
    department: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to a server
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Application Form</h2>
            <p className="text-lg text-muted-foreground">
              Fill in your details and submit your application
            </p>
          </div>

          <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-lg glass focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-lg glass focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Your phone number"
                  className="w-full px-4 py-3 rounded-lg glass focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>
            </div>

            {/* Board and Score */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Board *</label>
                <select
                  name="board"
                  value={formData.board}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg glass focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value="">Select your board</option>
                  <option value="cbse">CBSE</option>
                  <option value="state">State Board</option>
                  <option value="icse">ICSE</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">12th Score *</label>
                <input
                  type="number"
                  name="score"
                  value={formData.score}
                  onChange={handleChange}
                  required
                  placeholder="Your percentage"
                  max="100"
                  className="w-full px-4 py-3 rounded-lg glass focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-semibold mb-2">Preferred Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg glass focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              >
                <option value="">Select department</option>
                <option value="cse">Computer Science & Engineering</option>
                <option value="me">Mechanical Engineering</option>
                <option value="ec">Electronics & Communication</option>
                <option value="ce">Civil Engineering</option>
                <option value="ee">Electrical Engineering</option>
                <option value="it">Information Technology</option>
              </select>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-lg transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Submit Application
            </motion.button>

            {/* Success Message */}
            {submitted && (
              <motion.div
                className="p-4 bg-green-500/20 text-green-700 dark:text-green-400 rounded-lg text-center font-semibold"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                ✓ Application submitted successfully! We&apos;ll be in touch soon.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  )
}
