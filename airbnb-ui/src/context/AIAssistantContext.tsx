import React, { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { ListingFull } from '../data/listings'

export interface ComparisonPropertySummary {
  id: string
  title: string
  location: string
  pricePerNight: number
  imageUrl: string
  rating: number
}

interface AIAssistantContextValue {
  comparison: ComparisonPropertySummary[]
  addToComparison: (property: ComparisonPropertySummary) => void
  removeFromComparison: (id: string) => void
  clearComparison: () => void
  activeListing: ListingFull | null
  setActiveListing: (listing: ListingFull | null) => void
}

const AIAssistantContext = createContext<AIAssistantContextValue | undefined>(undefined)

export function AIAssistantProvider({ children }: { children: ReactNode }) {
  const [comparison, setComparison] = useState<ComparisonPropertySummary[]>([])
  const [activeListing, setActiveListing] = useState<ListingFull | null>(null)

  const addToComparison = (property: ComparisonPropertySummary) => {
    setComparison((prev) => {
      if (prev.some((p) => p.id === property.id)) return prev
      const next = [...prev, property]
      if (next.length > 3) {
        next.shift()
      }
      return next
    })
  }

  const removeFromComparison = (id: string) => {
    setComparison((prev) => prev.filter((p) => p.id !== id))
  }

  const clearComparison = () => {
    setComparison([])
  }

  return (
    <AIAssistantContext.Provider
      value={{
        comparison,
        addToComparison,
        removeFromComparison,
        clearComparison,
        activeListing,
        setActiveListing,
      }}
    >
      {children}
    </AIAssistantContext.Provider>
  )
}

export function useAIAssistant() {
  const ctx = useContext(AIAssistantContext)
  if (!ctx) {
    throw new Error('useAIAssistant must be used within an AIAssistantProvider')
  }
  return ctx
}

