'use client'
import { useState, useEffect } from 'react'
import { X, ChevronRight, Trophy } from 'lucide-react'
import DictationMode from './DictationMode'
import FillBlankMode from './FillBlankMode'
import ShadowingMode from './ShadowingMode'
import ComprehensionMode from './ComprehensionMode'
import ChunkRecognitionMode from './ChunkRecognitionMode'
import { CHUNKS } from '@/data/chunks'
import { useAppStore, t } from '@/lib/store'
import { getDueCards } from '@/lib/srs'

export type Mode = 'dictation' | 'fillblank' | 'shadowing' | 'comprehension' | 'recognition'

interface Props {
  mode: Mode
  onClose: () => void
}

const MODE_LABELS: Record<Mode, { ja: string; en: string; icon: string }> = {
  dictation:     { ja: 'ディクテーション', en: 'Dictation', icon: '✍️' },
  fillblank:     { ja: '穴埋め', en: 'Fill Blank', icon: '📝' },
  shadowing:     { ja: 'シャドーイング', en: 'Shadowing', icon: '🎤' },
  comprehension: { ja: '理解度テスト', en: 'Comprehension', icon: '🧠' },
  recognition:   { ja: 'チャンク認識', en: 'Recognition', icon: '👂' },
}

export default function SessionScreen({ mode, onClose }: Props) {
  const { lang, progress, recordAnswer, startSession, currentSessionCorrect, currentSessionTotal } = useAppStore()
  const [queue, setQueue] = useState<string[]>([])
  const [index, setIndex] = useState(0)
  const [sessionDone, setSessionDone] = useState(false)
  const [earnedPoints, setEarnedPoints] = useState(0)
  const prevPoints = progress.points

  useEffect(() => {
    const allIds = CHUNKS.map(c => c.id)
    const due = getDueCards(progress.cards, allIds)
    const sessionIds = due.slice(0, 5)
    setQueue(sessionIds)
    startSession(sessionIds)
    setIndex(0)
    setSessionDone(false)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  const currentChunkId = queue[index]
  const currentChunk = CHUNKS.find(c => c.id === currentChunkId)

  const handleResult = (quality: number) => {
    if (!currentChunkId) return
    recordAnswer(currentChunkId, quality)

    if (index < queue.length - 1) {
      setIndex(i => i + 1)
    } else {
      setSessionDone(true)
      setEarnedPoints(useAppStore.getState().progress.points - prevPoints)
    }
  }

  const ModeComponent = {
    dictation:     DictationMode,
    fillblank:     FillBlankMode,
    shadowing:     ShadowingMode,
    comprehension: ComprehensionMode,
    recognition:   ChunkRecognitionMode,
  }[mode]

  const modeInfo = MODE_LABELS[mode]

  if (sessionDone) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        <div className="max-w-sm w-full flex flex-col items-center gap-6">
          <div className="text-6xl">🎉</div>
          <h2 className="text-2xl font-bold text-white">{t('セッション完了！', 'Session Complete!', lang)}</h2>

          <div className="grid grid-cols-2 gap-3 w-full">
            <div className="bg-gray-800 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-green-400">{currentSessionCorrect}</p>
              <p className="text-xs text-gray-500 mt-1">{t('正解', 'Correct', lang)}</p>
            </div>
            <div className="bg-gray-800 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-blue-400">{queue.length}</p>
              <p className="text-xs text-gray-500 mt-1">{t('チャンク', 'Chunks', lang)}</p>
            </div>
          </div>

          <div className="bg-yellow-900/40 border border-yellow-700 rounded-xl p-4 w-full text-center">
            <p className="text-yellow-400 text-lg font-bold">+{earnedPoints} pts</p>
            <p className="text-xs text-gray-400">{t('ポイント獲得！', 'Points earned!', lang)}</p>
          </div>

          <div className="flex flex-col gap-2 w-full">
            <button
              onClick={() => {
                const allIds = CHUNKS.map(c => c.id)
                const due = getDueCards(useAppStore.getState().progress.cards, allIds)
                const sessionIds = due.slice(0, 5)
                setQueue(sessionIds)
                startSession(sessionIds)
                setIndex(0)
                setSessionDone(false)
              }}
              className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium"
            >
              {t('もう1セッション', 'Another Session', lang)}
            </button>
            <button onClick={onClose} className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl">
              {t('ホームに戻る', 'Back to Home', lang)}
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!currentChunk) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-gray-400 text-lg">{t('今日の学習は全て完了しました！', 'All done for today!', lang)}</p>
          <button onClick={onClose} className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-xl">
            {t('戻る', 'Back', lang)}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* ヘッダー */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-800 text-gray-400">
          <X size={20} />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-lg">{modeInfo.icon}</span>
          <span className="text-white font-medium text-sm">{lang === 'ja' ? modeInfo.ja : modeInfo.en}</span>
        </div>
        <div className="text-sm text-gray-400">{index + 1} / {queue.length}</div>
      </div>

      {/* 進捗バー */}
      <div className="h-1 bg-gray-800">
        <div
          className="h-1 bg-blue-500 transition-all duration-300"
          style={{ width: `${((index) / queue.length) * 100}%` }}
        />
      </div>

      {/* コンテンツ */}
      <div className="flex-1 overflow-y-auto p-4 max-w-lg mx-auto w-full">
        <ModeComponent
          key={`${mode}-${currentChunkId}`}
          chunk={currentChunk}
          onResult={handleResult}
        />
      </div>
    </div>
  )
}
