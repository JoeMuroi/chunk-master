'use client'
import { useState, useEffect } from 'react'
import { CheckCircle, XCircle } from 'lucide-react'
import AudioPlayer from './AudioPlayer'
import { Chunk, CHUNKS } from '@/data/chunks'
import { useAppStore, t } from '@/lib/store'

interface Props {
  chunk: Chunk
  onResult: (quality: number) => void
}

interface Question {
  question_ja: string
  question_en: string
  options: { ja: string; en: string }[]
  correct: number
}

function generateQuestions(chunk: Chunk): Question[] {
  const wrong = CHUNKS
    .filter(c => c.id !== chunk.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)

  const insertAt = Math.floor(Math.random() * 4)
  const options_q1 = wrong.map(c => ({ ja: c.meaning_ja, en: c.meaning_en }))
  options_q1.splice(insertAt, 0, { ja: chunk.meaning_ja, en: chunk.meaning_en })

  const wrong2 = CHUNKS
    .filter(c => c.id !== chunk.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
  const insertAt2 = Math.floor(Math.random() * 4)
  const options_q2 = wrong2.map(c => ({ ja: c.phrase, en: c.phrase }))
  options_q2.splice(insertAt2, 0, { ja: chunk.example, en: chunk.example })

  return [
    {
      question_ja: 'このフレーズの意味は？',
      question_en: 'What does this phrase mean?',
      options: options_q1,
      correct: insertAt,
    },
    {
      question_ja: 'このフレーズが使われる例文はどれ？',
      question_en: 'Which sentence uses this phrase correctly?',
      options: options_q2,
      correct: insertAt2,
    },
  ]
}

export default function ComprehensionMode({ chunk, onResult }: Props) {
  const { lang } = useAppStore()
  const [questions] = useState(() => generateQuestions(chunk))
  const [qIndex, setQIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [showResult, setShowResult] = useState(false)

  const question = questions[qIndex]

  useEffect(() => {
    setQIndex(0)
    setSelected(null)
    setAnswers([])
    setShowResult(false)
  }, [chunk.id])

  const handleSelect = (i: number) => {
    if (selected !== null) return
    setSelected(i)
    const isCorrect = i === question.correct
    const newAnswers = [...answers, isCorrect]

    setTimeout(() => {
      if (qIndex < questions.length - 1) {
        setQIndex(q => q + 1)
        setSelected(null)
        setAnswers(newAnswers)
      } else {
        setAnswers(newAnswers)
        setShowResult(true)
        const correctCount = newAnswers.filter(Boolean).length
        const quality = correctCount === questions.length ? 5 : correctCount > 0 ? 3 : 1
        setTimeout(() => onResult(quality), 2000)
      }
    }, 1200)
  }

  if (showResult) {
    const correct = answers.filter(Boolean).length
    return (
      <div className="flex flex-col gap-4 items-center">
        <div className={`text-5xl`}>{correct === questions.length ? '🎉' : correct > 0 ? '👍' : '💪'}</div>
        <p className="text-2xl font-bold text-white">{correct} / {questions.length}</p>
        <p className="text-gray-400">{t('正解', 'correct', lang)}</p>
        <div className="bg-gray-800 rounded-xl p-4 w-full text-sm">
          <p className="text-purple-400 font-medium mb-1">💬 {t('意味', 'Meaning', lang)}</p>
          <p className="text-gray-300">{lang === 'ja' ? chunk.meaning_ja : chunk.meaning_en}</p>
          <p className="text-gray-500 mt-2 italic">"{chunk.example}"</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-center text-gray-400 text-sm">
        {t('音声を聴いて質問に答えてください', 'Listen and answer the questions', lang)}
      </p>

      <div className="flex justify-center">
        <AudioPlayer text={chunk.phrase} size="lg" autoPlay />
      </div>

      {/* 進捗 */}
      <div className="flex gap-2 justify-center">
        {questions.map((_, i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i < qIndex ? 'bg-green-500' : i === qIndex ? 'bg-blue-500' : 'bg-gray-700'}`} />
        ))}
      </div>

      {/* 質問 */}
      <div className="bg-gray-800 rounded-xl p-4">
        <p className="text-white font-medium text-center">
          Q{qIndex + 1}. {lang === 'ja' ? question.question_ja : question.question_en}
        </p>
      </div>

      {/* 選択肢 */}
      <div className="flex flex-col gap-2">
        {question.options.map((opt, i) => {
          const isSelected = selected === i
          const isCorrect = i === question.correct
          let color = 'bg-gray-800 border-gray-700 hover:bg-gray-750'
          if (selected !== null) {
            if (isCorrect) color = 'bg-green-900 border-green-500'
            else if (isSelected && !isCorrect) color = 'bg-red-900 border-red-500'
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={selected !== null}
              className={`w-full text-left px-4 py-3 border rounded-xl text-sm transition-all flex items-center justify-between ${color}`}
            >
              <span className="text-gray-300">{lang === 'ja' ? opt.ja : opt.en}</span>
              {selected !== null && isCorrect && <CheckCircle size={16} className="text-green-400 flex-shrink-0" />}
              {selected !== null && isSelected && !isCorrect && <XCircle size={16} className="text-red-400 flex-shrink-0" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
