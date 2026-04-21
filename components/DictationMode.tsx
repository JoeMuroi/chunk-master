'use client'
import { useState, useRef, useEffect } from 'react'
import { CheckCircle, XCircle, Eye, EyeOff, Mic } from 'lucide-react'
import AudioPlayer from './AudioPlayer'
import { Chunk } from '@/data/chunks'
import { useAppStore, t } from '@/lib/store'

interface Props {
  chunk: Chunk
  onResult: (quality: number) => void
}

export default function DictationMode({ chunk, onResult }: Props) {
  const { lang } = useAppStore()
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [quality, setQuality] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setInput('')
    setSubmitted(false)
    setShowAnswer(false)
    setQuality(null)
    setTimeout(() => inputRef.current?.focus(), 300)
  }, [chunk.id])

  const normalize = (s: string) =>
    s.toLowerCase().replace(/[^\w\s']/g, '').trim().replace(/\s+/g, ' ')

  const evaluate = (userInput: string): number => {
    const target = normalize(chunk.phrase)
    const answer = normalize(userInput)
    if (answer === target) return 5
    const targetWords = target.split(' ')
    const answerWords = answer.split(' ')
    const matches = answerWords.filter((w, i) => targetWords[i] === w).length
    const ratio = matches / targetWords.length
    if (ratio >= 0.9) return 4
    if (ratio >= 0.7) return 3
    if (ratio >= 0.4) return 2
    return 1
  }

  const handleSubmit = () => {
    if (!input.trim() || submitted) return
    const q = evaluate(input)
    setQuality(q)
    setSubmitted(true)
    setShowAnswer(true)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit()
  }

  const getDiffText = () => {
    const target = chunk.phrase.split(' ')
    const answer = normalize(input).split(' ')
    return target.map((word, i) => {
      const clean = word.toLowerCase().replace(/[^\w']/g, '')
      const match = answer[i]?.toLowerCase().replace(/[^\w']/g, '') === clean
      return { word, match }
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* 指示 */}
      <p className="text-center text-gray-400 text-sm">
        {t('音声を聞いて、聞こえたままをテキスト入力してください', 'Listen and type exactly what you hear', lang)}
      </p>

      {/* プレーヤー */}
      <div className="flex justify-center">
        <AudioPlayer text={chunk.phrase} size="lg" autoPlay />
      </div>

      {/* ヒント */}
      <div className="text-center text-gray-500 text-xs">
        {t(`カテゴリ: ${lang === 'ja' ? chunk.category : chunk.category}`, `Category: ${chunk.category}`, lang)}
      </div>

      {/* 入力フォーム */}
      <div className="flex flex-col gap-2">
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={submitted}
          placeholder={t('ここに入力...', 'Type here...', lang)}
          className={`w-full bg-gray-800 border rounded-xl px-4 py-3 text-white text-lg placeholder-gray-600 outline-none transition-all ${
            submitted
              ? quality && quality >= 3 ? 'border-green-500' : 'border-red-500'
              : 'border-gray-700 focus:border-blue-500'
          }`}
        />

        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-xl font-medium transition-all"
          >
            {t('答え合わせ', 'Check Answer', lang)}
          </button>
        ) : (
          <div className="flex flex-col gap-3">
            {/* 結果 */}
            <div className={`rounded-xl p-4 ${quality && quality >= 3 ? 'bg-green-900/40 border border-green-700' : 'bg-red-900/40 border border-red-700'}`}>
              <div className="flex items-center gap-2 mb-2">
                {quality && quality >= 3
                  ? <><CheckCircle size={18} className="text-green-400" /><span className="text-green-400 font-medium">{t('正解！', 'Correct!', lang)}</span></>
                  : <><XCircle size={18} className="text-red-400" /><span className="text-red-400 font-medium">{t('もう少し！', 'Keep trying!', lang)}</span></>
                }
              </div>

              {/* 差分表示 */}
              <div className="flex flex-wrap gap-1 text-lg font-mono">
                {getDiffText().map((item, i) => (
                  <span key={i} className={item.match ? 'text-green-300' : 'text-red-400 underline'}>
                    {item.word}
                  </span>
                ))}
              </div>
            </div>

            {/* 連音説明 */}
            <div className="bg-gray-800 rounded-xl p-4 text-sm">
              <p className="text-blue-400 font-medium mb-1">🔊 {t('発音ポイント', 'Pronunciation Tip', lang)}</p>
              <p className="text-gray-300">{chunk.pronunciation_tip}</p>
              <p className="text-yellow-400 mt-1 text-xs">{chunk.connected_speech}</p>
            </div>

            {/* 意味 */}
            <div className="bg-gray-800 rounded-xl p-4 text-sm">
              <p className="text-purple-400 font-medium mb-1">💬 {t('意味', 'Meaning', lang)}</p>
              <p className="text-gray-300">{lang === 'ja' ? chunk.meaning_ja : chunk.meaning_en}</p>
              <p className="text-gray-500 mt-2 italic">"{chunk.example}"</p>
              {lang === 'ja' && <p className="text-gray-500 text-xs mt-1">{chunk.example_ja}</p>}
            </div>

            {/* 自己評価ボタン */}
            <div className="flex flex-col gap-2">
              <p className="text-center text-gray-400 text-sm">{t('理解度は？', 'How well did you know it?', lang)}</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { q: 1, label: t('難しかった', 'Tough', lang), color: 'bg-red-900 border-red-700 hover:bg-red-800' },
                  { q: 3, label: t('まあまあ', 'OK', lang), color: 'bg-yellow-900 border-yellow-700 hover:bg-yellow-800' },
                  { q: 5, label: t('完璧！', 'Perfect!', lang), color: 'bg-green-900 border-green-700 hover:bg-green-800' },
                ].map(({ q, label, color }) => (
                  <button
                    key={q}
                    onClick={() => onResult(q)}
                    className={`py-2 border rounded-xl text-sm font-medium transition-all ${color}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
