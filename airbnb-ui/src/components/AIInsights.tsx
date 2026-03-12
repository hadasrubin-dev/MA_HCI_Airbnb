import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import type { ListingReview } from '../data/listings'
import { AISparkleIcon } from './AISparkleIcon'

const SUGGESTION_CHIPS = [
  'Is it quiet at night?',
  'How reliable is the WiFi?',
  'Is there a dedicated workspace?',
  "What's the check-in process like?",
]

interface AIInsightsProps {
  reviews: ListingReview[]
  onEvidenceChange?: (indices: number[]) => void
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
}

function scoreReview(questionTokens: string[], reviewText: string): number {
  const reviewTokens = new Set(tokenize(reviewText))
  let score = 0
  for (const t of questionTokens) {
    if (reviewTokens.has(t)) score += 1
  }
  return score
}

function deriveVerdictBullets(reviews: ListingReview[]): { type: 'plus' | 'minus'; text: string }[] {
  const allText = reviews.map((r) => r.text.toLowerCase()).join(' ')
  const strengthPhrases = [
    'exceptional cleanliness',
    'responsive host',
    'great location',
    'very clean',
    'peaceful',
    'quiet',
    'comfortable',
    'spacious',
    'beautiful',
    'perfect',
    'amazing',
    'wonderful',
    'love',
    'recommend',
  ]
  const weaknessPhrases = [
    'slight street noise',
    'street noise',
    'noisy',
    'noise',
    'loud',
    'small',
    'cramped',
    'wi-fi',
    'wifi',
  ]
  const bullets: { type: 'plus' | 'minus'; text: string }[] = []
  for (const p of strengthPhrases) {
    if (allText.includes(p) && bullets.filter((b) => b.type === 'plus').length < 2) {
      const label = p.charAt(0).toUpperCase() + p.slice(1).replace(/-/g, ' ')
      if (!bullets.some((b) => b.text.toLowerCase().includes(label.toLowerCase())))
        bullets.push({ type: 'plus', text: label })
    }
  }
  for (const p of weaknessPhrases) {
    if (allText.includes(p) && bullets.filter((b) => b.type === 'minus').length < 1) {
      const label = p === 'slight street noise' ? 'Slight street noise' : p.charAt(0).toUpperCase() + p.slice(1)
      if (!bullets.some((b) => b.text.toLowerCase().includes(label.toLowerCase())))
        bullets.push({ type: 'minus', text: label })
    }
  }
  while (bullets.length < 3 && bullets.filter((b) => b.type === 'plus').length < 3) {
    const defaults = ['Strong guest ratings', 'Guests mention the space positively', 'Good value']
    const next = defaults[bullets.length]
    if (next && !bullets.some((b) => b.text === next)) bullets.push({ type: 'plus', text: next })
    else break
  }
  return bullets.slice(0, 3)
}

function synthesizeAnswer(reviews: ListingReview[], indices: number[]): string {
  if (indices.length === 0) return 'No matching reviews found for this question.'
  const first = reviews[indices[0]]
  if (!first) return 'No matching reviews found.'
  const text = first.text
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean)
  if (sentences.length >= 1) {
    return sentences.length >= 2
      ? `${sentences[0]} ${sentences[1]}`
      : sentences[0]
  }
  return text
}

export function AIInsights({ reviews, onEvidenceChange }: AIInsightsProps) {
  const verdictBullets = useMemo(() => deriveVerdictBullets(reviews), [reviews])
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState<string | null>(null)

  function runQuery(q: string) {
    const trimmed = q.trim()
    if (!trimmed) {
      setAnswer(null)
      onEvidenceChange?.([])
      return
    }
    const tokens = tokenize(trimmed)
    const scored = reviews
      .map((r, i) => ({ index: i, review: r, score: scoreReview(tokens, r.text) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
    const indices = scored.map((x) => x.index)
    const synthesized = synthesizeAnswer(reviews, indices)
    setAnswer(synthesized)
    onEvidenceChange?.(indices)
  }

  function handleSearch() {
    runQuery(question)
  }

  function handleChipClick(suggestion: string) {
    setQuestion(suggestion)
    runQuery(suggestion)
  }

  return (
    <section
      className="rounded-2xl border-2 border-[#FF385C]/20 bg-white p-6 shadow-sm"
      aria-label="AI Summary"
    >
      <div className="mb-5 flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF385C]/10 text-[#FF385C]">
          <AISparkleIcon className="h-5 w-5" />
        </span>
        <h2 className="text-lg font-semibold text-neutral-900">AI Summary: What Guests are Saying</h2>
      </div>

      {/* Layer A: Persistent Guest Verdict */}
      <div className="mb-6">
        <ul className="space-y-2 text-sm text-neutral-800">
          {verdictBullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-0.5 font-semibold">
                {b.type === 'plus' ? '+' : '−'}
              </span>
              <span>{b.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Layer B: Dynamic Search */}
      <div>
        <label className="mb-2 block text-sm font-medium text-neutral-700">Ask about this place</label>
        <div className="mb-3 flex flex-wrap gap-2">
          {SUGGESTION_CHIPS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleChipClick(s)}
              className="rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-[#FF385C]/50 hover:bg-[#FF385C]/5 hover:text-[#FF385C]"
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="e.g. Is there parking? How's the noise?"
            className="flex-1 rounded-lg border border-neutral-300 px-4 py-2.5 text-sm outline-none focus:border-[#FF385C] focus:ring-1 focus:ring-[#FF385C]"
            aria-label="Ask about this place"
          />
          <button
            type="button"
            onClick={handleSearch}
            className="rounded-lg bg-[#FF385C] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#e62b4a]"
          >
            Search
          </button>
        </div>

        {answer !== null && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-4 rounded-lg bg-neutral-50 p-4"
          >
            <p className="text-sm leading-relaxed text-neutral-800">{answer}</p>
            <p className="mt-2 text-xs text-neutral-500">Generated by AI</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
