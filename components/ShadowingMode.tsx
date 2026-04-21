'use client'
import { useState, useRef, useEffect } from 'react'
import { Mic, MicOff, Play, StopCircle } from 'lucide-react'
import AudioPlayer from './AudioPlayer'
import { Chunk } from '@/data/chunks'
import { useAppStore, t } from '@/lib/store'

interface Props {
  chunk: Chunk
  onResult: (quality: number) => void
}

export default function ShadowingMode({ chunk, onResult }: Props) {
  const { lang } = useAppStore()
  const [phase, setPhase] = useState<'listen' | 'shadow' | 'done'>('listen')
  const [recording, setRecording] = useState(false)
  const [audioURL, setAudioURL] = useState<string | null>(null)
  const [countdown, setCountdown] = useState(0)
  const mediaRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  useEffect(() => {
    setPhase('listen')
    setRecording(false)
    setAudioURL(null)
    setCountdown(0)
  }, [chunk.id])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []
      recorder.ondataavailable = e => chunksRef.current.push(e.data)
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        setAudioURL(URL.createObjectURL(blob))
        stream.getTracks().forEach(t => t.stop())
        setPhase('done')
      }
      mediaRef.current = recorder
      recorder.start()
      setRecording(true)

      // 自動停止（フレーズの長さ + 2秒）
      const duration = (chunk.phrase.length / 8) * 1000 + 2000
      setTimeout(() => stopRecording(), duration)
    } catch {
      alert(lang === 'ja' ? 'マイクのアクセス許可が必要です' : 'Microphone permission required')
    }
  }

  const stopRecording = () => {
    if (mediaRef.current?.state === 'recording') {
      mediaRef.current.stop()
      setRecording(false)
    }
  }

  const startCountdown = () => {
    setCountdown(3)
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          startRecording()
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const steps = [
    { key: 'listen', label: t('1. 音声を聴く', '1. Listen', lang) },
    { key: 'shadow', label: t('2. 真似して話す', '2. Shadow', lang) },
    { key: 'done',   label: t('3. 録音を確認', '3. Review', lang) },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* ステップ表示 */}
      <div className="flex justify-center gap-4">
        {steps.map(s => (
          <div key={s.key} className={`text-xs px-3 py-1 rounded-full transition-all ${phase === s.key ? 'bg-blue-500 text-white' : 'bg-gray-800 text-gray-500'}`}>
            {s.label}
          </div>
        ))}
      </div>

      {/* フレーズ表示 */}
      <div className="bg-gray-800 rounded-xl p-4 text-center">
        <p className="text-xl font-medium text-white mb-2">{chunk.phrase}</p>
        <p className="text-sm text-blue-400">{chunk.pronunciation_tip}</p>
        <p className="text-xs text-yellow-400 mt-1">{chunk.connected_speech}</p>
      </div>

      {/* フェーズ別UI */}
      {phase === 'listen' && (
        <div className="flex flex-col items-center gap-4">
          <p className="text-gray-400 text-sm">{t('まず音声をよく聴いてください', 'Listen carefully first', lang)}</p>
          <AudioPlayer text={chunk.phrase} size="lg" autoPlay />
          <button
            onClick={() => setPhase('shadow')}
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium"
          >
            {t('シャドーイングに進む →', 'Start Shadowing →', lang)}
          </button>
        </div>
      )}

      {phase === 'shadow' && (
        <div className="flex flex-col items-center gap-4">
          <p className="text-gray-400 text-sm text-center">
            {t('音声に続けて、同じように話してください', 'Repeat after the audio in the same tone', lang)}
          </p>
          <AudioPlayer text={chunk.phrase} size="md" />

          {countdown > 0 ? (
            <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center text-4xl font-bold text-white">
              {countdown}
            </div>
          ) : recording ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center animate-pulse">
                <Mic size={28} className="text-white" />
              </div>
              <p className="text-red-400 text-sm animate-pulse">{t('録音中...', 'Recording...', lang)}</p>
              <button onClick={stopRecording} className="text-xs text-gray-400 hover:text-white">
                {t('停止', 'Stop', lang)}
              </button>
            </div>
          ) : (
            <button
              onClick={startCountdown}
              className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-all shadow-lg"
            >
              <Mic size={28} className="text-white" />
            </button>
          )}
          <p className="text-xs text-gray-500">
            {t('ボタンを押して3秒後に録音開始', 'Recording starts 3s after pressing', lang)}
          </p>
        </div>
      )}

      {phase === 'done' && audioURL && (
        <div className="flex flex-col gap-4">
          <p className="text-center text-gray-400 text-sm">{t('録音を聴いて比較してください', 'Compare your recording', lang)}</p>

          <div className="bg-gray-800 rounded-xl p-4 flex flex-col gap-3">
            <div>
              <p className="text-xs text-gray-500 mb-2">{t('ネイティブ音声', 'Native Audio', lang)}</p>
              <AudioPlayer text={chunk.phrase} size="sm" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-2">{t('あなたの録音', 'Your Recording', lang)}</p>
              <audio src={audioURL} controls className="w-full h-8" />
            </div>
          </div>

          <button onClick={() => { setPhase('shadow'); setAudioURL(null) }} className="text-sm text-blue-400 hover:text-blue-300 text-center">
            {t('もう一度やり直す', 'Try again', lang)}
          </button>

          <div className="flex flex-col gap-2">
            <p className="text-center text-gray-400 text-sm">{t('自己評価', 'Self Assessment', lang)}</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { q: 1, label: t('まだ難しい', 'Need practice', lang), color: 'bg-red-900 border-red-700 hover:bg-red-800' },
                { q: 3, label: t('ほぼOK', 'Almost there', lang), color: 'bg-yellow-900 border-yellow-700 hover:bg-yellow-800' },
                { q: 5, label: t('完璧！', 'Nailed it!', lang), color: 'bg-green-900 border-green-700 hover:bg-green-800' },
              ].map(({ q, label, color }) => (
                <button key={q} onClick={() => onResult(q)} className={`py-2 border rounded-xl text-sm font-medium transition-all ${color}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
