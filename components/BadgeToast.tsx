'use client'
import { useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { BADGES } from '@/lib/srs'

export default function BadgeToast() {
  const { newBadges, clearNewBadges, lang } = useAppStore()

  useEffect(() => {
    if (newBadges.length > 0) {
      const timer = setTimeout(clearNewBadges, 3500)
      return () => clearTimeout(timer)
    }
  }, [newBadges, clearNewBadges])

  if (newBadges.length === 0) return null

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2">
      {newBadges.map(id => {
        const badge = BADGES.find(b => b.id === id)
        if (!badge) return null
        return (
          <div
            key={id}
            className="bg-yellow-900 border border-yellow-500 rounded-xl px-4 py-3 flex items-center gap-3 shadow-xl animate-bounce"
          >
            <span className="text-2xl">{badge.emoji}</span>
            <div>
              <p className="text-yellow-300 font-bold text-sm">
                {lang === 'ja' ? 'バッジ獲得！' : 'Badge Unlocked!'}
              </p>
              <p className="text-yellow-200 text-xs">
                {lang === 'ja' ? badge.name.ja : badge.name.en}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
