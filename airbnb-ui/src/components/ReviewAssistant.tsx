import { useState } from 'react'
import type { ListingReview } from '../data/listings'

interface ReviewAssistantProps {
  reviews: ListingReview[]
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

export function ReviewAssistant({ reviews }: ReviewAssistantProps) {
  const [question, setQuestion] = useState('')
  const [results, setResults] = useState<ListingReview[]>([])

  function handleSearch() {
    const q = question.trim()
    if (!q) {
      setResults([])
      return
    }
    const tokens = tokenize(q)
    const scored = reviews
      .map((r) => ({ review: r, score: scoreReview(tokens, r.text) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.review)
    setResults(scored)
  }

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6" aria-label="Review Assistant">
      <h2 className="mb-3 text-lg font-semibold text-neutral-900">Ask about this place</h2>
      <p className="mb-4 text-sm text-neutral-600">
        Get answers from guest reviews. Type a question (e.g. &quot;Is it quiet?&quot; or &quot;parking&quot;).
      </p>
      <div className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="e.g. Is there parking? How's the noise?"
          className="flex-1 rounded-lg border border-neutral-300 px-4 py-2 text-sm outline-none focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500"
          aria-label="Question about the listing"
        />
        <button
          type="button"
          onClick={handleSearch}
          className="rounded-lg bg-[#FF385C] px-4 py-2 text-sm font-medium text-white hover:bg-[#e62b4a]"
        >
          Search
        </button>
      </div>
      {results.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-sm font-medium text-neutral-700">Based on guest reviews:</p>
          <ul className="space-y-3">
            {results.map((r, i) => (
              <li key={i} className="rounded-lg bg-neutral-50 p-3 text-sm text-neutral-800">
                <span className="font-medium text-neutral-900">{r.authorName}</span>
                <span className="text-neutral-500"> · {r.date}</span>
                <p className="mt-1">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {question.trim() && results.length === 0 && (
        <p className="mt-3 text-sm text-neutral-500">No matching review snippets. Try different keywords.</p>
      )}
    </section>
  )
}
