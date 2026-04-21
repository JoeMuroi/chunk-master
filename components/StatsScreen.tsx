'use client'
import { useMemo } from 'react'
import { TrendingUp, Award, Target, Zap, BookOpen, CheckCircle } from 'lucide-react'
import { useAppStore, t } from '@/lib/store'
import { CHUNKS, CATEGORY_LABELS, Category } from '@/data/chunks'
import { BADGES, calcLevel, getAccuracy } from '@/lib/srs'

interface Props {
  onClose: () => void
}

export default function StatsScreen({ onClose }: Props) {
  const { progress, lang } = useAppStore()

  const stats = useMemo(() => {
    const cards = Object.values(progress.cards)
    const mastered = cards.filter(c => c.repetitions >= 3).length
    const totalAttempted = cards.length
    const overallAccuracy = cards.length > 0
      ? Math.round(cards.reduce((sum, c) => sum + getAccuracy(c), 0) / cards.length)
      : 0

    // カテゴリ別進捗
    const categoryStats: Record<string, { total: number; attempted: number; accuracy: number }> = {}
    for (const cat of Object.keys(CATEGORY_LABELS)) {
      const catChunks = CHUNKS.filter(c => c.category === cat)
      const catCards = catChunks.map(c => progress.cards[c.id]).filter(Boolean)
      const accuracy = catCards.length > 0
        ? Math.round(catCards.reduce((sum, c) => sum + getAccuracy(c), 0) / catCards.length)
        : 0
      categoryStats[cat] = {
        total: catChunks.length,
        attempted: catCards.length,
        accuracy,
      }
    }

    // 苦手チャンクTop5
    const weakChunks = cards
      .filter(c => c.totalAttempts >= 2)
      .sort((a, b) => getAccuracy(a) - getAccuracy(b))
      .slice(0, 5)
      .map(c => ({ card: c, chunk: CHUNKS.find(ch => ch.id === c.chunkId)! }))
      .filter(x => x.chunk)

    return { mastered, totalAttempted, overallAccuracy, categoryStats, weakChunks }
  }, [progress])

  const level = calcLevel(progress.points)
  const nextLevelPoints = level * level * 100
  const currentLevelPoints = (level - 1) * (level - 1) * 100
  const levelProgress = ((progress.points - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <button onClick={onClose} className="text-gray-400 hover:text-white px-3 py-1">← {t('戻る', 'Back', lang)}</button>
        <h2 className="text-white font-bold">{t('統計・進捗', 'Stats & Progress', lang)}</h2>
        <div />
      </div>

      <div className="flex-1 overflow-y-auto p-4 max-w-lg mx-auto w-full space-y-4">

        {/* レベルカード */}
        <div className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-blue-300 text-sm">{t('レベル', 'Level', lang)}</p>
              <p className="text-4xl font-bold text-white">{level}</p>
            </div>
            <div className="text-right">
              <p className="text-blue-300 text-sm">{t('ポイント', 'Points', lang)}</p>
              <p className="text-2xl font-bold text-white">{progress.points.toLocaleString()}</p>
            </div>
          </div>
          <div className="h-2 bg-blue-950 rounded-full">
            <div className="h-2 bg-blue-400 rounded-full transition-all" style={{ width: `${Math.min(levelProgress, 100)}%` }} />
          </div>
          <p className="text-xs text-blue-300 mt-1">{t(`次のレベルまで`, `To level ${level + 1}`, lang)}: {Math.max(0, nextLevelPoints - progress.points)} pts</p>
        </div>

        {/* サマリー */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: <Zap size={18} />, value: progress.streak, label: t('連続日数', 'Day Streak', lang), color: 'text-orange-400' },
            { icon: <BookOpen size={18} />, value: stats.mastered, label: t('習得済み', 'Mastered', lang), color: 'text-green-400' },
            { icon: <Target size={18} />, value: `${stats.overallAccuracy}%`, label: t('正答率', 'Accuracy', lang), color: 'text-blue-400' },
            { icon: <CheckCircle size={18} />, value: stats.totalAttempted, label: t('挑戦済み', 'Attempted', lang), color: 'text-purple-400' },
          ].map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className={`${item.color} mb-1`}>{item.icon}</div>
              <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
              <p className="text-xs text-gray-500">{item.label}</p>
            </div>
          ))}
        </div>

        {/* カテゴリ別 */}
        <div className="bg-gray-800 rounded-xl p-4">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <TrendingUp size={16} className="text-blue-400" />
            {t('カテゴリ別進捗', 'Progress by Category', lang)}
          </h3>
          <div className="space-y-3">
            {Object.entries(stats.categoryStats).map(([cat, s]) => (
              <div key={cat}>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>{lang === 'ja' ? CATEGORY_LABELS[cat as Category]?.ja : CATEGORY_LABELS[cat as Category]?.en}</span>
                  <span>{s.attempted}/{s.total} {t('チャンク', 'chunks', lang)}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full">
                  <div
                    className="h-2 bg-blue-500 rounded-full transition-all"
                    style={{ width: `${s.total > 0 ? (s.attempted / s.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 苦手チャンク */}
        {stats.weakChunks.length > 0 && (
          <div className="bg-gray-800 rounded-xl p-4">
            <h3 className="text-white font-medium mb-3">💪 {t('要強化チャンク', 'Needs Practice', lang)}</h3>
            <div className="space-y-2">
              {stats.weakChunks.map(({ card, chunk }) => (
                <div key={card.chunkId} className="flex items-center justify-between">
                  <p className="text-sm text-gray-300 flex-1 truncate">{chunk.phrase}</p>
                  <span className="text-xs text-red-400 ml-2">{getAccuracy(card)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* バッジ */}
        <div className="bg-gray-800 rounded-xl p-4">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Award size={16} className="text-yellow-400" />
            {t('バッジ', 'Badges', lang)}
          </h3>
          <div className="grid grid-cols-4 gap-3">
            {BADGES.map(badge => {
              const earned = progress.badges.includes(badge.id)
              return (
                <div key={badge.id} className={`flex flex-col items-center gap-1 p-2 rounded-xl ${earned ? 'bg-yellow-900/40' : 'bg-gray-900 opacity-40'}`}>
                  <span className="text-2xl">{earned ? badge.emoji : '🔒'}</span>
                  <p className="text-xs text-center text-gray-400">{lang === 'ja' ? badge.name.ja : badge.name.en}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
