// Spaced Repetition System (SM-2 アルゴリズム)
export interface SRSCard {
  chunkId: string
  easiness: number      // 難易度係数 (1.3〜2.5)
  interval: number      // 次の復習までの日数
  repetitions: number   // 連続正解数
  nextReview: string    // ISO date string
  lastReview: string    // ISO date string
  totalCorrect: number
  totalAttempts: number
}

export interface UserProgress {
  cards: Record<string, SRSCard>
  points: number
  streak: number
  lastStudyDate: string
  badges: string[]
  totalSessions: number
  level: number
}

const DEFAULT_EASINESS = 2.5

export function createNewCard(chunkId: string): SRSCard {
  return {
    chunkId,
    easiness: DEFAULT_EASINESS,
    interval: 1,
    repetitions: 0,
    nextReview: new Date().toISOString(),
    lastReview: '',
    totalCorrect: 0,
    totalAttempts: 0,
  }
}

// SM-2アルゴリズム: quality 0-5 (0-2=失敗, 3-5=成功)
export function updateCard(card: SRSCard, quality: number): SRSCard {
  const now = new Date()
  let { easiness, interval, repetitions } = card

  if (quality >= 3) {
    if (repetitions === 0) interval = 1
    else if (repetitions === 1) interval = 6
    else interval = Math.round(interval * easiness)
    repetitions += 1
  } else {
    repetitions = 0
    interval = 1
  }

  easiness = Math.max(1.3, easiness + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))

  const nextReview = new Date(now)
  nextReview.setDate(nextReview.getDate() + interval)

  return {
    ...card,
    easiness,
    interval,
    repetitions,
    nextReview: nextReview.toISOString(),
    lastReview: now.toISOString(),
    totalCorrect: card.totalCorrect + (quality >= 3 ? 1 : 0),
    totalAttempts: card.totalAttempts + 1,
  }
}

// 今日学習すべきカードを取得
export function getDueCards(cards: Record<string, SRSCard>, allChunkIds: string[]): string[] {
  const now = new Date()
  const due: string[] = []
  const newCards: string[] = []

  // 既存カードの中で期限が来たもの
  for (const [id, card] of Object.entries(cards)) {
    if (new Date(card.nextReview) <= now) {
      due.push(id)
    }
  }

  // まだカードがないチャンク（新しい）
  for (const id of allChunkIds) {
    if (!cards[id]) {
      newCards.push(id)
    }
  }

  // 復習カード優先、新規は最大3枚/セッション
  return [...due, ...newCards.slice(0, Math.max(0, 5 - due.length))]
}

// 正答率を計算
export function getAccuracy(card: SRSCard): number {
  if (card.totalAttempts === 0) return 0
  return Math.round((card.totalCorrect / card.totalAttempts) * 100)
}

// レベル計算
export function calcLevel(points: number): number {
  return Math.floor(Math.sqrt(points / 100)) + 1
}

// バッジ判定
export const BADGES = [
  { id: 'first_session', name: { ja: 'ファーストステップ', en: 'First Step' }, emoji: '🎯', condition: (p: UserProgress) => p.totalSessions >= 1 },
  { id: 'streak_3',      name: { ja: '3日連続', en: '3-Day Streak' },           emoji: '🔥', condition: (p: UserProgress) => p.streak >= 3 },
  { id: 'streak_7',      name: { ja: '1週間連続', en: '7-Day Streak' },          emoji: '⚡', condition: (p: UserProgress) => p.streak >= 7 },
  { id: 'streak_30',     name: { ja: '30日連続', en: '30-Day Streak' },          emoji: '👑', condition: (p: UserProgress) => p.streak >= 30 },
  { id: 'chunks_10',     name: { ja: '10チャンク習得', en: '10 Chunks' },         emoji: '📚', condition: (p: UserProgress) => Object.values(p.cards).filter(c => c.repetitions >= 3).length >= 10 },
  { id: 'chunks_50',     name: { ja: '50チャンク習得', en: '50 Chunks' },         emoji: '🏆', condition: (p: UserProgress) => Object.values(p.cards).filter(c => c.repetitions >= 3).length >= 50 },
  { id: 'perfect',       name: { ja: 'パーフェクト', en: 'Perfect' },             emoji: '⭐', condition: (p: UserProgress) => Object.values(p.cards).some(c => c.totalAttempts >= 5 && c.totalCorrect === c.totalAttempts) },
  { id: 'points_1000',   name: { ja: '1000ポイント', en: '1000 Points' },         emoji: '💎', condition: (p: UserProgress) => p.points >= 1000 },
]

export function checkNewBadges(progress: UserProgress): string[] {
  return BADGES
    .filter(b => !progress.badges.includes(b.id) && b.condition(progress))
    .map(b => b.id)
}
