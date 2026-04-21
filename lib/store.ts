'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SRSCard, UserProgress, createNewCard, updateCard, checkNewBadges, calcLevel, BADGES } from './srs'
import { CHUNKS } from '../data/chunks'

export type Language = 'ja' | 'en'

interface AppState {
  // ユーザー進捗
  progress: UserProgress
  // 言語設定
  lang: Language
  // TTS設定
  playbackRate: number
  // セッション中のチャンクキュー
  sessionQueue: string[]
  currentSessionCorrect: number
  currentSessionTotal: number
  // 新着バッジ（表示用）
  newBadges: string[]

  // アクション
  setLang: (lang: Language) => void
  setPlaybackRate: (rate: number) => void
  recordAnswer: (chunkId: string, quality: number) => void
  startSession: (chunkIds: string[]) => void
  clearNewBadges: () => void
  resetProgress: () => void
  updateStreak: () => void
}

const INITIAL_PROGRESS: UserProgress = {
  cards: {},
  points: 0,
  streak: 0,
  lastStudyDate: '',
  badges: [],
  totalSessions: 0,
  level: 1,
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      progress: INITIAL_PROGRESS,
      lang: 'ja',
      playbackRate: 0.8,
      sessionQueue: [],
      currentSessionCorrect: 0,
      currentSessionTotal: 0,
      newBadges: [],

      setLang: (lang) => set({ lang }),
      setPlaybackRate: (rate) => set({ playbackRate: rate }),

      recordAnswer: (chunkId, quality) => {
        const { progress } = get()
        const existingCard = progress.cards[chunkId] || createNewCard(chunkId)
        const updatedCard = updateCard(existingCard, quality)
        const pointsEarned = quality >= 3 ? (quality === 5 ? 15 : quality === 4 ? 10 : 5) : 1

        const newProgress: UserProgress = {
          ...progress,
          cards: { ...progress.cards, [chunkId]: updatedCard },
          points: progress.points + pointsEarned,
          level: calcLevel(progress.points + pointsEarned),
        }

        const newBadgeIds = checkNewBadges(newProgress)

        set({
          progress: {
            ...newProgress,
            badges: [...newProgress.badges, ...newBadgeIds],
          },
          currentSessionCorrect: get().currentSessionCorrect + (quality >= 3 ? 1 : 0),
          currentSessionTotal: get().currentSessionTotal + 1,
          newBadges: newBadgeIds,
        })
      },

      startSession: (chunkIds) => {
        const { progress } = get()
        set({
          sessionQueue: chunkIds,
          currentSessionCorrect: 0,
          currentSessionTotal: 0,
          progress: {
            ...progress,
            totalSessions: progress.totalSessions + 1,
          },
        })
        get().updateStreak()
      },

      updateStreak: () => {
        const { progress } = get()
        const today = new Date().toDateString()
        const lastDate = progress.lastStudyDate

        let newStreak = progress.streak
        if (lastDate === today) {
          // 同じ日は変更なし
        } else if (lastDate === new Date(Date.now() - 86400000).toDateString()) {
          newStreak = progress.streak + 1
        } else if (lastDate !== today) {
          newStreak = 1
        }

        set({
          progress: {
            ...progress,
            streak: newStreak,
            lastStudyDate: today,
          },
        })
      },

      clearNewBadges: () => set({ newBadges: [] }),

      resetProgress: () => set({
        progress: INITIAL_PROGRESS,
        sessionQueue: [],
        currentSessionCorrect: 0,
        currentSessionTotal: 0,
        newBadges: [],
      }),
    }),
    {
      name: 'english-listening-app',
      partialize: (state) => ({
        progress: state.progress,
        lang: state.lang,
        playbackRate: state.playbackRate,
      }),
    }
  )
)

// 言語ヘルパー
export function t(ja: string, en: string, lang: Language): string {
  return lang === 'ja' ? ja : en
}
