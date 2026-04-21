'use client'

// Web Speech API を使ったTTS（ブラウザ内蔵・無料）
export function speak(text: string, rate: number = 0.85, onEnd?: () => void): void {
  if (typeof window === 'undefined') return
  const synth = window.speechSynthesis
  synth.cancel()

  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = 'en-US'
  utter.rate = rate
  utter.pitch = 1.0
  utter.volume = 1.0

  // ネイティブ英語音声を優先選択
  const voices = synth.getVoices()
  const preferred = voices.find(v =>
    v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Alex') || v.name.includes('Karen'))
  ) || voices.find(v => v.lang.startsWith('en-US')) || voices.find(v => v.lang.startsWith('en'))

  if (preferred) utter.voice = preferred

  if (onEnd) utter.onend = onEnd
  synth.speak(utter)
}

export function stopSpeaking(): void {
  if (typeof window === 'undefined') return
  window.speechSynthesis.cancel()
}

export function getVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined') return []
  return window.speechSynthesis.getVoices().filter(v => v.lang.startsWith('en'))
}
