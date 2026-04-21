'use client'
import { useState, useEffect, useRef } from 'react'
import { CheckCircle, XCircle } from 'lucide-react'
import AudioPlayer from './AudioPlayer'
import { Chunk } from '@/data/chunks'
import { useAppStore, t } from '@/lib/store'

interface Props {
  chunk: Chunk
  onResult: (quality: number) => void
}

function createBlanks(phrase: string): { parts: string[]; blanks: number[] } {
  const words = phrase.split(' ')
  const count = Math.max(1, Math.floor(words.length * 0.4))
  const indices = new Set<number>()
  while (indices.size < count) {
    indices.add(Math.floor(Math.random() * words.length))
  }
  return { parts: words, blanks: Array.from(indices).sort((a, b) => a - b) }
}

export default function FillBlankMode({ chunk, onResult }: Props) {
  const { lang } = useAppStore()
  const [{ parts, blanks }, setPuzzle] = useState(() => createBlanks(chunk.phrase))
  const [inputs, setInputs] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<Record<number, boolean>>({})
  const refs = useRef<Record<number, HTMLInputElement | null>>({})

  useEffect(() => {
    const puzzle = createBlanks(chunk.phrase)
    setPuzzle(puzzle)
    setInputs({})
    setSubmitted(false)
    setResults({})
    setTimeout(() => refs.current[puzzle.blanks[0]]?.focus(), 300)
  }, [chunk.id])

  const handleSubmit = () => {
    if (submitted) return
    const res: Record<number, boolean> = {}
    let correct = 0
    blanks.forEach(i => {
      const userWord = (inputs[i] || '').toLowerCase().trim().replace(/[^\w']/g, '')
      const targetWord = parts[i].toLowerCase().replace(/[^\w']/g, '')
      res[i] = userWord === targetWord
      if (res[i]) correct++
    })
    setResults(res)
    setSubmitted(true)

    const ratio = correct / blanks.length
    const quality = ratio >= 1 ? 5 : ratio >= 0.8 ? 4 : ratio >= 0.6 ? 3 : ratio >= 0.3 ? 2 : 1
    // 少し待ってから評価画面を出す
    setTimeout(() => onResult(quality), 2500)
  }

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'Enter') {
      const nextBlank = blanks[blanks.indexOf(idx) + 1]
      if (nextBlank !== undefined) refs.current[nextBlank]?.focus()
      else handleSubmit()
    }
    if (e.key === 'Tab') {
      e.preventDefault()
      const nextBlank = blanks[blanks.indexOf(idx) + 1]
      if (nextBlank !== undefined) refs.current[nextBlank]?.focus()
    }
  }

  const allFilled = blanks.every(i => inputs[i]?.trim())

  return (
    <div className="flex flex-col gap-6">
      <p className="text-center text-gray-400 text-sm">
        {t('音声を聞いて空白を埋めてください', 'Listen and fill in the blanks', lang)}
      </p>

      <div className="flex justify-center">
        <AudioPlayer text={chunk.phrase} size="lg" autoPlay />
      </div>

      {/* 穴埋めフレーズ */}
      <div className="bg-gray-800 rounded-xl p-4">
        <div className="flex flex-wrap gap-x-2 gap-y-3 justify-center items-center text-lg">
          {parts.map((word, i) => {
            if (blanks.includes(i)) {
              const isCorrect = results[i]
              const isWrong = submitted && results[i] === false
              return (
                <div key={i} className="relative">
                  <input
                    ref={el => { refs.current[i] = el }}
                    value={submitted ? (isCorrect ? word : inputs[i] || '') : (inputs[i] || '')}
                    onChange={e => !submitted && setInputs(prev => ({ ...prev, [i]: e.target.value }))}
                    onKeyDown={e => handleKeyDown(e, i)}
                    disabled={submitted}
                    style={{ width: `${Math.max(word.length * 12 + 16, 60)}px` }}
                    className={`border-b-2 bg-transparent text-center outline-none px-1 py-0.5 transition-all ${
                      submitted
                        ? isCorrect ? 'border-green-400 text-green-300' : 'border-red-400 text-red-300'
                        : inputs[i] ? 'border-blue-400 text-white' : 'border-gray-500 text-gray-300'
                    }`}
                  />
                  {submitted && isWrong && (
                    <div className="absolute -bottom-5 left-0 right-0 text-center text-xs text-green-400">
                      {word}
                    </div>
                  )}
                </div>
              )
            }
            return <span key={i} className="text-gray-300">{word}</span>
          })}
        </div>
      </div>

      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={!allFilled}
          className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-xl font-medium transition-all"
        >
          {t('答え合わせ', 'Check Answers', lang)}
        </button>
      ) : (
        <div className="flex flex-col gap-3">
          <div className={`rounded-xl p-3 text-center ${Object.values(results).every(Boolean) ? 'bg-green-900/40 border border-green-700' : 'bg-yellow-900/40 border border-yellow-700'}`}>
            <p className="text-lg font-medium">
              {Object.values(results).filter(Boolean).length} / {blanks.length} {t('正解', 'correct', lang)}
            </p>
          </div>

          <div className="bg-gray-800 rounded-xl p-4 text-sm">
            <p className="text-blue-400 font-medium mb-1">🔊 {t('発音ポイント', 'Pronunciation Tip', lang)}</p>
            <p className="text-gray-300">{chunk.pronunciation_tip}</p>
            <p className="text-yellow-400 mt-1 text-xs">{chunk.connected_speech}</p>
          </div>

          <div className="bg-gray-800 rounded-xl p-4 text-sm">
            <p className="text-purple-400 font-medium mb-1">💬 {lang === 'ja' ? chunk.meaning_ja : chunk.meaning_en}</p>
            <p className="text-gray-500 italic">"{chunk.example}"</p>
          </div>
        </div>
      )}
    </div>
  )
}
