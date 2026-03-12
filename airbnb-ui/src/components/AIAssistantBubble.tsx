import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sparkles, X, Trash2 } from 'lucide-react'
import { useAIAssistant } from '../context/AIAssistantContext'
import { getListingById } from '../data/loadListings'
import type { ListingReview } from '../data/listings'

function getMode(pathname: string): 'home' | 'property' {
  if (pathname.startsWith('/rooms/')) return 'property'
  return 'home'
}

const SUGGESTION_CHIPS = [
  'Is it quiet at night?',
  'Which feels cleaner?',
  'Which is better for work?',
  'Which seems more family friendly?',
]

export function AIAssistantBubble() {
  const location = useLocation()
  const mode = getMode(location.pathname)
  const { comparison, activeListing, removeFromComparison, clearComparison } = useAIAssistant()
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<'stay' | 'compare'>('stay')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState<string | null>(null)

  const comparisonWithReviews = useMemo(() => {
    return comparison
      .map((p) => {
        const full = getListingById(p.id)
        if (!full) return null
        return { summary: p, reviews: full.reviews as ListingReview[] }
      })
      .filter((x): x is { summary: typeof comparison[number]; reviews: ListingReview[] } => x !== null)
  }, [comparison])

  // Automatically open assistant when something is in comparison
  useEffect(() => {
    if (comparison.length > 0) {
      setIsOpen(true)
      setActiveTab('compare')
    }
  }, [comparison.length])

  // If there is no active stay, default the tab to compare
  useEffect(() => {
    if (!activeListing && activeTab === 'stay') {
      setActiveTab('compare')
    }
  }, [activeListing, activeTab])

  function handleChipClick(text: string) {
    setQuestion(text)
    answerQuestion(text)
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

  function answerQuestion(q: string) {
    const trimmed = q.trim()
    if (!trimmed) {
      setAnswer(null)
      return
    }

    // Decide data source based on active tab
    if (activeTab === 'stay') {
      if (!activeListing) {
        setAnswer('Open a stay to ask about it, or switch to Compare to ask across places.')
        return
      }
      const tokens = tokenize(trimmed)
      const reviews = activeListing.reviews as ListingReview[]
      const scored = reviews
        .map((r, i) => ({ index: i, score: scoreReview(tokens, r.text), review: r }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)

      if (scored.length === 0) {
        setAnswer(
          'Guest reviews for this stay do not clearly answer this question. Try asking about cleanliness, noise, location, or overall experience.',
        )
        return
      }

      const top = scored[0].review
      setAnswer(
        `For this stay, guests mention: “${top.text}”. Overall sentiment suggests it may fit what you are asking about.`,
      )
      return
    }

    // Compare mode
    if (comparisonWithReviews.length === 0) {
      setAnswer('Add at least two places to compare them.')
      return
    }

    const tokens = tokenize(trimmed)
    const scoredProperties = comparisonWithReviews
      .map(({ summary, reviews }) => {
        const bestReviewScore = reviews.reduce(
          (max, r) => Math.max(max, scoreReview(tokens, r.text)),
          0,
        )
        return {
          summary,
          bestReviewScore,
          avgRating: summary.rating,
        }
      })
      .sort((a, b) => {
        if (b.bestReviewScore !== a.bestReviewScore) {
          return b.bestReviewScore - a.bestReviewScore
        }
        return b.avgRating - a.avgRating
      })

    if (scoredProperties.every((p) => p.bestReviewScore === 0)) {
      setAnswer(
        'Guest reviews do not clearly answer this question across the selected stays. Try asking about cleanliness, noise, location, or overall experience.',
      )
      return
    }

    const best = scoredProperties[0]
    const second = scoredProperties[1]
    const names = scoredProperties.map((p) => p.summary.title)

    let sentence = ''
    if (second) {
      sentence = `${best.summary.title} seems to match your question the best based on how guests talk about it in reviews, followed by ${second.summary.title}.`
    } else {
      sentence = `${best.summary.title} seems to match your question the best based on guest reviews.`
    }

    const extra =
      names.length > 2
        ? ' The other selected places are mentioned less often for this topic.'
        : ''

    setAnswer(`${sentence}${extra}`)
  }

  return (
    <div className="pointer-events-none fixed inset-y-0 right-0 z-50 flex justify-end">
      {isOpen && (
        <div className="pointer-events-auto m-4 flex h-[calc(100vh-2rem)] w-[360px] flex-col overflow-hidden rounded-3xl border border-[#DDDDDD] bg-white text-[14px] text-neutral-800 shadow-2xl shadow-black/10">
          <header className="border-b border-neutral-200 px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF385C]/10 text-[#FF385C]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-[18px] font-medium text-neutral-900">AI Insights from reviews</h2>
                  <p className="text-[11px] text-neutral-500">
                    Ask questions based on what guests actually wrote.
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Hide assistant"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:bg-neutral-100"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode toggle */}
            <div className="mt-3 inline-flex rounded-full bg-neutral-100 p-1 text-[12px]">
              <button
                type="button"
                className={`px-3 py-1 rounded-full ${
                  activeTab === 'stay'
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-500'
                }`}
                onClick={() => setActiveTab('stay')}
                disabled={!activeListing && mode !== 'property'}
              >
                This stay
              </button>
              <button
                type="button"
                className={`px-3 py-1 rounded-full ${
                  activeTab === 'compare'
                    ? 'bg-white text-neutral-900 shadow-sm'
                    : 'text-neutral-500'
                }`}
                onClick={() => setActiveTab('compare')}
              >
                Compare
              </button>
            </div>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-3">
            {activeTab === 'compare' && mode === 'home' && (
              <div className="rounded-2xl border border-dashed border-neutral-300 bg-white/60 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-medium text-neutral-700">
                    Selected properties for comparison
                  </p>
                  {comparison.length > 0 && (
                    <button
                      type="button"
                      className="text-[10px] font-medium text-neutral-500 underline-offset-2 hover:underline"
                      onClick={clearComparison}
                    >
                      Clear all
                    </button>
                  )}
                </div>
                {comparison.length === 0 ? (
                  <p className="text-xs text-neutral-500">
                    No properties yet. On the homepage, use the “Compare” button on a stay to add
                    it.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {comparison.map((p) => (
                      <li
                        key={p.id}
                        className="flex items-center gap-2 rounded-xl bg-white/80 p-2 shadow-sm"
                      >
                        <img
                          src={p.imageUrl}
                          alt={p.title}
                          className="h-10 w-10 flex-shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[13px] font-semibold text-neutral-900">
                            {p.title}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {p.location} · ₪{p.pricePerNight} · ★{' '}
                            {p.rating.toFixed(2).replace(/\.0+$/, '')}
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label="Remove from comparison"
                          className="rounded-full p-1 text-neutral-500 hover:bg-neutral-100"
                          onClick={() => removeFromComparison(p.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {activeTab === 'stay' && (
              <div className="space-y-3">
                {activeListing ? (
                  <>
                    <div className="rounded-2xl border border-neutral-200 bg-white/80 p-3">
                      <p className="text-[12px] font-medium text-neutral-700">This stay</p>
                      <p className="mt-1 text-[13px] font-semibold text-neutral-900">
                        {activeListing.title}
                      </p>
                      <p className="mt-0.5 text-[12px] text-neutral-500">
                        {activeListing.location} · ₪{activeListing.pricePerNight} · ★{' '}
                        {activeListing.rating.toFixed(2).toString()}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-neutral-200 bg-white/80 p-3">
                      <p className="mb-2 text-[12px] font-medium text-neutral-700">What guests highlight</p>
                      <ul className="space-y-1 text-[13px] text-neutral-800">
                        {activeListing.reviews.slice(0, 3).map((r, i) => (
                          <li key={i} className="line-clamp-2">
                            “{r.text}”
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-neutral-200 bg-white/80 p-3">
                      <p className="mb-2 text-[12px] font-medium text-neutral-700">
                        Try asking about this stay
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {SUGGESTION_CHIPS.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => handleChipClick(chip)}
                            className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-[11px] text-neutral-700 hover:border-[#FF385C] hover:bg-[#FF385C]/5 hover:text-[#FF385C]"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-neutral-500">
                    Open a property page and I’ll use its reviews to answer questions about this stay.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Unified free-text bar */}
          <footer className="border-t border-neutral-200 bg-white px-4 py-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    answerQuestion(question)
                  }
                }}
                placeholder={
                  activeTab === 'compare'
                    ? 'Ask across selected places (e.g. Which is cleaner?)'
                    : 'Ask about this stay (e.g. How quiet is it?)'
                }
                className="flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-[13px] outline-none focus:border-[#FF385C] focus:ring-1 focus:ring-[#FF385C]"
              />
              <button
                type="button"
                onClick={() => answerQuestion(question)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#FF385C] px-3 py-2 text-[13px] font-medium text-white hover:bg-[#e62b4a]"
              >
                <Sparkles className="h-4 w-4" />
                Ask
              </button>
            </div>
            {answer && (
              <div className="mt-2 rounded-lg bg-neutral-50 p-2">
                <p className="text-[13px] leading-relaxed text-neutral-800">{answer}</p>
                <p className="mt-1 text-[10px] text-neutral-500">
                  Generated by AI from guest reviews. Always double-check important details.
                </p>
              </div>
            )}
          </footer>
        </div>
      )}

      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto m-4 mt-auto flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-neutral-800 shadow-lg shadow-black/10 backdrop-blur-xl border border-white/60"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF385C]/10 text-[#FF385C]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span>AI assistant</span>
        </button>
      )}
    </div>
  )
}

