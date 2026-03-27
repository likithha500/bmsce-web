'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useChatbot } from '@/lib/chatbot-context'
import { getResponse } from '@/lib/translations'
import { MessageCircle, X, Send, Mic, MicOff } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

const suggestionTopics = [
  'admissions',
  'courses',
  'campus',
  'fees',
  'contact',
] as const

export function Chatbot() {
  const { language, setLanguage } = useChatbot()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: getResponse('greeting', language),
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.onstart = () => setIsListening(true)
      recognitionRef.current.onend = () => setIsListening(false)
      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('')
        setInputValue(transcript)
      }
    }
  }, [])

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate bot response delay
    setTimeout(() => {
      let botResponse = getResponse('greeting', language)

      if (text.toLowerCase().includes('admission')) {
        botResponse = getResponse('admissionsInfo', language)
      } else if (text.toLowerCase().includes('course')) {
        botResponse = getResponse('coursesInfo', language)
      } else if (text.toLowerCase().includes('campus') || text.toLowerCase().includes('facility')) {
        botResponse = getResponse('campusInfo', language)
      } else if (text.toLowerCase().includes('fee')) {
        botResponse = getResponse('feesInfo', language)
      } else if (text.toLowerCase().includes('contact') || text.toLowerCase().includes('phone')) {
        botResponse = getResponse('contactInfo', language)
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      setIsLoading(false)

      // Text-to-speech
      speak(botResponse)
    }, 500)
  }

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = language === 'en' ? 'en-US' : language === 'hi' ? 'hi-IN' : 'kn-IN'
    window.speechSynthesis.speak(utterance)
  }

  const toggleVoiceRecognition = () => {
    if (isListening) {
      recognitionRef.current?.stop()
    } else {
      recognitionRef.current?.start()
    }
  }

  const handleSuggestion = (topic: string) => {
    const suggestionText = getResponse(topic as any, language)
    handleSendMessage(suggestionText)
  }

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-lg z-40 flex items-center justify-center hover:shadow-xl transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-background rounded-2xl shadow-2xl glass z-40 flex flex-col overflow-hidden"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-accent text-white p-4 flex items-center justify-between">
              <div>
                <h3 className="font-bold">Campus Assistant</h3>
                <p className="text-xs opacity-90">Always here to help</p>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-white/20 text-white text-xs py-1 px-2 rounded border border-white/30"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="kn">ಕನ್ನಡ</option>
              </select>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-primary text-white'
                        : 'bg-secondary dark:bg-secondary/50 text-foreground'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div className="flex justify-start">
                  <div className="bg-secondary dark:bg-secondary/50 px-4 py-3 rounded-lg">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse animation-delay-100" />
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse animation-delay-200" />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="px-4 py-2 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">
                  {getResponse('suggestions', language)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestionTopics.slice(0, 3).map((topic) => (
                    <motion.button
                      key={topic}
                      onClick={() => handleSuggestion(topic)}
                      className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {topic.charAt(0).toUpperCase() + topic.slice(1)}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t border-border p-4 space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                  placeholder={getResponse('placeholder', language)}
                  className="flex-1 px-3 py-2 rounded-lg glass text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <motion.button
                  onClick={() => handleSendMessage(inputValue)}
                  className="p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
              <motion.button
                onClick={toggleVoiceRecognition}
                className={`w-full py-2 rounded-lg font-semibold transition-colors text-sm ${
                  isListening
                    ? 'bg-red-500 text-white'
                    : 'bg-primary/10 text-primary hover:bg-primary/20'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-4 h-4 inline mr-2" />
                    {getResponse('stopVoice', language)}
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 inline mr-2" />
                    {getResponse('voiceButton', language)}
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
