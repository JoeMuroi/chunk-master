'use client'
import { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Volume2 } from 'lucide-react'
import AudioPlayer from './AudioPlayer'
import { Chunk, CHUNKS } from '@/data/chunks'
import { useAppStore, t } from '@/lib/store'

interface Props {
  chunk: Chunk
  onResult: (quality: number) => void
}

export default function ChunkRecognitionMode({ chunk, onResult }: Props) {
  const { lang } = useAppStore()
  const [options, setOptions] = useState<Chunk[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const wrong = CHUNKS
      .filter(c => c.id !== chunk.id && c.category === chunk.category)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2)
    const extra = CHUNKS
      .filter(c => c.id !== chunk.id && !wrong.includes(c))
      .sort(() => Math.random() - 0.5)
      .slice(0, 4 - wrong.length - 1)
    const all = [...wrong, ...extra, chunk].sort(() => Math.random() - 0.5)
    setOptions(all)
    setSelected(null)
    setRevealed(false)
  }, [chunk.id])

  const handleSelect = (id: string) => {
    if (selected) return
    setSelected(id)
    setRevealed(true)
    const isCorrect = id === chunk.id
    const quality = isCorrect ? 5 : 1
    setTimeout(() => onResult(quality), 1800)
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-center text-gray-400 text-sm">
        {t('音声を聴いて、聞こえたフレーズを選んでください', 'Listen and select the phrase you hear', lang)}
      </p>

      <div className="flex justify-center">
        <AudioPlayer text={chunk.phrase} size="lg" autoPlay />
      </div>

      <div className="flex flex-col gap-2">
        {options.map(opt => {
          const isSelected = selected === opt.id
          const isCorrect = opt.id === chunk.id
          let color = 'bg-gray-800 border-gray-700 hover:bg-gray-750 cursor-pointer'
          if (revealed) {
            if (isCorrect) color = 'bg-green-900 border-green-500'
            else if (isSelected && !isCorrect) color = 'bg-red-900 border-red-500'
            else color = 'bg-gray-800 border-gray-700 opacity-50'
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              disabled={!!selected}
              className={`w-full text-left px-4 py-3 border rounded-xl transition-all flex items-center justify-between ${color}`}
            >
              <div>
                <p className="text-white font-medium">{opt.phrase}</p>
                {revealed && isCorrect && (
                  <p className="text-xs text-gray-400 mt-0.5">
                    {lang === 'ja' ? opt.meaning_ja : opt.meaning_en}
                  </p>
                )}
              </div>
              {revealed && isCorrect && <CheckCircle size={18} className="text-green-400 flex-shrink-0" />}
              {revealed && isSelected && !isCorrect && <XCircle size={18} className="text-red-400 flex-shrink-0" />}
            </button>
          )
        })}
      </div>

      {revealed && (
        <div className="bg-gray-800 rounded-xl p-4 text-sm">
          <p className="text-blue-400 font-medium mb-1">🔊 {t('発音ポイント', 'Pronunciation Tip', lang)}</p>
          <p className="text-gray-300">{chunk.pronunciation_tip}</p>
          <p className="text-yellow-400 mt-1 text-xs">{chunk.connected_speech}</p>
        </div>
      )}
    </div>
  )
}
