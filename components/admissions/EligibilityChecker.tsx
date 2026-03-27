'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export function EligibilityChecker() {
  const [board, setBoard] = useState('')
  const [score, setScore] = useState('')
  const [eligible, setEligible] = useState<boolean | null>(null)

  const checkEligibility = () => {
    const scoreNum = parseFloat(score)
    const minScore = board === 'cbse' ? 75 : board === 'state' ? 70 : 65

    setEligible(scoreNum >= minScore)
  }

  return (
    <section className="section-padding bg-gradient-to-r from-primary/10 to-accent/10 dark:from-primary/5 dark:to-accent/5">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Quick Eligibility Check</h2>
            <p className="text-lg text-muted-foreground">
              Check if you meet the minimum requirements
            </p>
          </div>

          <div className="glass p-8 rounded-2xl space-y-6">
            {/* Board Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3">Board</label>
              <div className="grid grid-cols-3 gap-3">
                {['cbse', 'state', 'icse'].map((b) => (
                  <motion.button
                    key={b}
                    onClick={() => setBoard(b)}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                      board === b
                        ? 'bg-primary text-white'
                        : 'glass hover:bg-opacity-80'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {b.toUpperCase()}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Score Input */}
            <div>
              <label className="block text-sm font-semibold mb-3">12th Grade Percentage</label>
              <input
                type="number"
                placeholder="Enter your score (0-100)"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                max="100"
                min="0"
                className="w-full px-4 py-3 rounded-lg glass focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
            </div>

            {/* Check Button */}
            <motion.button
              onClick={checkEligibility}
              disabled={!board || !score}
              className="w-full py-3 px-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Check Eligibility
            </motion.button>

            {/* Result */}
            {eligible !== null && (
              <motion.div
                className={`p-6 rounded-xl text-center font-semibold ${
                  eligible
                    ? 'bg-green-500/20 text-green-700 dark:text-green-400'
                    : 'bg-red-500/20 text-red-700 dark:text-red-400'
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {eligible
                  ? '✓ You are eligible to apply!'
                  : '✗ You do not meet the minimum eligibility criteria.'}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
