'use client'

import { createContext, useContext, useState } from 'react'

type Language = 'en' | 'hi' | 'kn'

interface ChatbotContextType {
  language: Language
  setLanguage: (lang: Language) => void
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined)

export function ChatbotProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  return (
    <ChatbotContext.Provider value={{ language, setLanguage }}>
      {children}
    </ChatbotContext.Provider>
  )
}

export function useChatbot() {
  const context = useContext(ChatbotContext)
  if (!context) {
    throw new Error('useChatbot must be used within ChatbotProvider')
  }
  return context
}
