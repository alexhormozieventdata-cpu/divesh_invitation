import React, { useEffect, useState } from 'react'
import { Music, Pause, Volume2 } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { royalMusic } from '../utils/musicSynth'

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    return () => {
      royalMusic.pause()
    }
  }, [])

  const handleToggle = async () => {
    if (playing) {
      royalMusic.pause()
      setPlaying(false)
    } else {
      const ok = await royalMusic.play()
      if (ok) setPlaying(true)
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={playing}
        aria-label={playing ? t.music.pause : t.music.play}
        className={`group flex items-center gap-2.5 px-4 py-3 rounded-full border backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.65)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#f1d99b] ${
          playing
            ? 'bg-[#2f1837]/95 border-[#f1d99b]/80 text-[#f1d99b] shadow-[0_0_25px_rgba(216,182,110,0.35)]'
            : 'bg-[#160b1b]/90 border-[#d8b66e]/50 text-[#f8eddb] hover:border-[#f1d99b]'
        }`}
      >
        <span className="w-7 h-7 rounded-full bg-[#d8b66e]/20 border border-[#d8b66e]/50 flex items-center justify-center">
          {playing ? (
            <Pause className="w-3.5 h-3.5 text-[#f1d99b]" />
          ) : (
            <Music className="w-3.5 h-3.5 text-[#d8b66e]" />
          )}
        </span>

        <span className="text-xs sm:text-sm font-medium tracking-wide">
          {playing ? t.music.pause : t.music.play}
        </span>

        {playing && (
          <Volume2 className="w-3.5 h-3.5 text-[#f1d99b] animate-pulse" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
