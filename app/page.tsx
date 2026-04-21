'use client'
import { useState } from 'react'
import { Zap, BarChart3, Globe, BookOpen, Flame } from 'lucide-react'
import SessionScreen, { Mode } from '@/components/SessionScreen'
import StatsScreen from '@/components/StatsScreen'
import BadgeToast from '@/components/BadgeToast'
import { useAppStore, t } from '@/lib/store'
import { calcLevel, getDueCards } from '@/lib/srs'
import { CHUNKS } from '@/data/chunks'

const MODES: { id: Mode; icon: string; color: string; bg: string }[] = [
  { id: 'dictation',     icon: '✍️', color: 'from-blue-600 to-blue-800',    bg: 'border-blue-700' },
  { id: 'fillblank',     icon: '📝', color: 'from-purple-600 to-purple-800', bg: 'border-purple-700' },
  { id: 'shadowing',     icon: '🎤', color: 'from-red-600 to-red-800',       bg: 'border-red-700' },
  { id: 'comprehension', icon: '🧠', color: 'from-green-600 to-green-800',   bg: 'border-green-700' },
  { id: 'recognition',   icon: '👂', color: 'from-orange-600 to-orange-800', bg: 'border-orange-700' },
]

const MODE_INFO: Record<Mode, { ja: string; en: string; desc_ja: string; desc_en: string }> = {
  dictation:     { ja: 'ディクテーション', en: 'Dictation',     desc_ja: '聴いて書き取る',      desc_en: 'Hear & type it' },
  fillblank:     { ja: '穴埋め',           en: 'Fill in Blank', desc_ja: '空白を聴いて埋める',  desc_en: 'Fill the blanks' },
  shadowing:     { ja: 'シャドーイング',   en: 'Shadowing',     desc_ja: '音声に続いて話す',    desc_en: 'Repeat after audio' },
  comprehension: { ja: '理解度テスト',     en: 'Comprehension', desc_ja: '内容を理解できるか',  desc_en: 'Test understanding' },
  recognition:   { ja: 'チャンク認識',     en: 'Recognition',   desc_ja: '聴いてフレーズ選択',  desc_en: 'Identify the phrase' },
}

export default function Home() {
  const { lang, setLang, progress } = useAppStore()
  const [screen, setScreen] = useState<'home' | 'session' | 'stats'>('home')
  const [selectedMode, setSelectedMode] = useState<Mode>('dictation')

  const level = calcLevel(progress.points)
  const allIds = CHUNKS.map(c => c.id)
  const dueCount = getDueCards(progress.cards, allIds).length
  const masteredCount = Object.values(progress.cards).filter(c => c.repetitions >= 3).length

  if (screen === 'session') {
    return (
      <>
        <BadgeToast />
        <SessionScreen mode={selectedMode} onClose={() => setScreen('home')} />
      </>
    )
  }

  if (screen === 'stats') {
    return <StatsScreen onClose={() => setScreen('home')} />
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <BadgeToast />

      {/* ヘッダー */}
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-xl">🎧</span>
          <span className="font-bold text-lg">ListenUp</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'ja' ? 'en' : 'ja')}
            className="flex items-center gap-1 px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded-full text-sm transition-all"
          >
            <Globe size={14} />
            {lang === 'ja' ? 'EN' : 'JP'}
          </button>
          <button
            onClick={() => setScreen('stats')}
            className="p-2 rounded-full hover:bg-gray-800 text-gray-400"
          >
            <BarChart3 size={20} />
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto p-4 space-y-5">

        {/* ユーザーカード */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-400 text-sm">{t('現在のレベル', 'Current Level', lang)}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-white">{level}</span>
                <span className="text-gray-400 text-sm">Lv</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 justify-end mb-1">
                <Flame size={16} className="text-orange-400" />
                <span className="text-orange-400 font-bold">{progress.streak}</span>
                <span className="text-gray-500 text-sm">{t('日連続', 'day streak', lang)}</span>
              </div>
              <p className="text-gray-400 text-sm">{progress.points.toLocaleString()} pts</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-green-400">{masteredCount}</p>
              <p className="text-xs text-gray-500">{t('習得済み', 'Mastered', lang)}</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-blue-400">{dueCount}</p>
              <p className="text-xs text-gray-500">{t('本日の復習', "Today's Review", lang)}</p>
            </div>
            <div className="bg-gray-900 rounded-xl p-3 text-center">
              <p className="text-2xl font-bold text-purple-400">{progress.badges.length}</p>
              <p className="text-xs text-gray-500">{t('バッジ', 'Badges', lang)}</p>
            </div>
          </div>
        </div>

        {/* 今日の目標 */}
        {dueCount > 0 && (
          <div className="bg-blue-900/40 border border-blue-700 rounded-xl p-4 flex items-center gap-3">
            <Zap size={20} className="text-blue-400 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-blue-300 font-medium text-sm">
                {t(`今日の復習: ${dueCount}チャンク`, `Today's review: ${dueCount} chunks`, lang)}
              </p>
              <p className="text-blue-400/70 text-xs">
                {t('5分で完了できます', 'Complete in ~5 minutes', lang)}
              </p>
            </div>
            <button
              onClick={() => { setSelectedMode('recognition'); setScreen('session') }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap"
            >
              {t('開始', 'Start', lang)}
            </button>
          </div>
        )}

        {/* 練習モード */}
        <div>
          <h2 className="text-gray-400 text-sm font-medium mb-3 flex items-center gap-2">
            <BookOpen size={14} />
            {t('練習モードを選択', 'Choose Practice Mode', lang)}
          </h2>
          <div className="grid grid-cols-1 gap-2">
            {MODES.map(m => {
              const info = MODE_INFO[m.id]
              return (
                <button
                  key={m.id}
                  onClick={() => { setSelectedMode(m.id); setScreen('session') }}
                  className={`flex items-center gap-4 p-4 bg-gray-900 border ${m.bg} rounded-xl hover:bg-gray-800 transition-all active:scale-[0.98] text-left`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                    {m.icon}
                  </div>
                  <div>
                    <p className="text-white font-medium">{lang === 'ja' ? info.ja : info.en}</p>
                    <p className="text-gray-500 text-sm">{lang === 'ja' ? info.desc_ja : info.desc_en}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* フッター */}
        <p className="text-center text-gray-700 text-xs pb-4">
          {t('コア700チャンクで日常会話をマスターしよう', 'Master daily English with Core 700 Chunks', lang)}
        </p>
      </div>
    </div>
  )
}
