'use client'
import { useState, useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, Turtle, Rabbit } from 'lucide-react'
import { speak, stopSpeaking } from '@/lib/tts'
import { useAppStore } from '@/lib/store'

interface Props {
  text: string
  size?: 'sm' | 'md' | 'lg'
  autoPlay?: boolean
  onEnd?: () => void
}

// スライダー値（0〜100）と再生速度を相互変換
const MIN_RATE = 0.8
const MAX_RATE = 1.5
const rateToSlider = (r: number) => Math.round(((r - MIN_RATE) / (MAX_RATE - MIN_RATE)) * 100)
const sliderToRate = (v: number) => Math.round((MIN_RATE + (v / 100) * (MAX_RATE - MIN_RATE)) * 100) / 100

export default function AudioPlayer({ text, size = 'md', autoPlay = false, onEnd }: Props) {
  const [playing, setPlaying] = useState(false)
  const [count, setCount] = useState(0)
  const { playbackRate, setPlaybackRate } = useAppStore()

  // 常にストアの最新値を参照するためrefで管理
  const rateRef = useRef(playbackRate)
  useEffect(() => { rateRef.current = playbackRate }, [playbackRate])

  const play = () => {
    const rate = rateRef.current
    setPlaying(true)
    setCount(c => c + 1)
    speak(text, rate, () => setPlaying(false))
    if (onEnd) setTimeout(onEnd, (text.length / 10) * (1 / rate) * 1000 + 500)
  }

  const stop = () => {
    stopSpeaking()
    setPlaying(false)
  }

  useEffect(() => {
    if (autoPlay) {
      const timer = setTimeout(play, 500)
      return () => clearTimeout(timer)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, text])

  const btnSize = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12'
  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 28 : 20
  const sliderVal = rateToSlider(playbackRate)
  // スライダーの塗り % をCSSカスタムプロパティで渡す
  const fillPct = sliderVal

  return (
    <div className="flex flex-col items-center gap-4">
      {/* 再生ボタン */}
      <div className="flex items-center gap-3">
        <button
          onClick={playing ? stop : play}
          className={`${btnSize} rounded-full bg-blue-500 hover:bg-blue-600 active:scale-95 text-white flex items-center justify-center transition-all shadow-lg`}
        >
          {playing
            ? <Pause size={iconSize} />
            : <Play size={iconSize} className="ml-0.5" />
          }
        </button>
        {count > 0 && (
          <button
            onClick={play}
            className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 text-gray-300 flex items-center justify-center transition-all"
            title="もう一度"
          >
            <RotateCcw size={14} />
          </button>
        )}
      </div>

      {/* 速度スライダー */}
      <div className="flex items-center gap-2 w-full max-w-[240px]">
        {/* 低速アイコン */}
        <span className="text-gray-500 text-xs flex-shrink-0">🐢</span>

        <div className="relative flex-1 flex items-center">
          {/* トラック背景 */}
          <div className="absolute inset-x-0 h-1.5 rounded-full bg-gray-700" />
          {/* 塗り部分 */}
          <div
            className="absolute left-0 h-1.5 rounded-full bg-blue-500 pointer-events-none transition-all"
            style={{ width: `${fillPct}%` }}
          />
          {/* スライダー本体 */}
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={sliderVal}
            onChange={e => setPlaybackRate(sliderToRate(Number(e.target.value)))}
            className="relative w-full h-1.5 appearance-none bg-transparent cursor-pointer speed-slider"
          />
        </div>

        {/* 高速アイコン */}
        <span className="text-gray-500 text-xs flex-shrink-0">🐇</span>

        {/* 現在の速度表示 */}
        <span className="text-blue-400 text-xs font-bold w-10 text-right flex-shrink-0">
          ×{playbackRate.toFixed(2)}
        </span>
      </div>
    </div>
  )
}
