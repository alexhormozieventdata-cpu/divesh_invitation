import React, { useMemo, useState } from 'react'
import { Film, Play, X } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { parseVideoEmbedUrl } from '../utils/videoEmbed'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function VideoSection() {
  const [sectionRef, isVisible] = useScrollReveal()
  const [isPlaying, setIsPlaying] = useState(false)
  const { video } = weddingConfig
  const { t } = useLanguage()

  const parsedEmbed = useMemo(() => parseVideoEmbedUrl(video.videoUrl, true), [video.videoUrl])

  return (
    <section
      id="wedding-film"
      ref={sectionRef}
      aria-labelledby="video-heading"
      className={`py-20 sm:py-28 px-4 sm:px-6 max-w-5xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="video-heading"
        eyebrow={t.video.eyebrow}
        title={t.video.title}
        subtitle={t.video.subtitle}
      />

      <div className="royal-card rounded-3xl p-3 sm:p-4 overflow-hidden">
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#120717] border border-[#d8b66e]/30">
          {isPlaying && parsedEmbed ? (
            <>
              <iframe
                src={parsedEmbed.embedUrl}
                title={t.video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                aria-label="Close video player"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#160b1b]/85 border border-[#d8b66e]/60 text-[#f1d99b] flex items-center justify-center hover:bg-[#24132a] transition"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="relative w-full h-full group">
              <img
                src={video.posterImage}
                alt="Preview frame from Divesh and Kajal's royal wedding film"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(22, 11, 27, 0.35) 0%, rgba(22, 11, 27, 0.82) 100%)',
                }}
              />

              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label={t.video.watchTitle}
                  className="group/btn relative w-20 h-20 sm:w-24 sm:h-24 rounded-full btn-royal-gold flex items-center justify-center shadow-[0_0_40px_rgba(216,182,110,0.5)] focus:outline-none focus:ring-2 focus:ring-[#f1d99b]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-[#f1d99b]/70 animate-ping opacity-35"
                  />
                  <Play className="w-8 h-8 sm:w-9 sm:h-9 text-[#160b1b] fill-[#160b1b] ml-1 transition-transform group-hover/btn:scale-110" />
                </button>

                <p className="mt-5 font-royal text-2xl sm:text-3xl text-[#f1d99b]">
                  {t.video.watchTitle}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-2 text-xs sm:text-sm text-[#c4b2c4]">
                  <Film className="w-4 h-4 text-[#d8b66e]" />
                  {parsedEmbed ? t.video.durationHint : t.video.noVideoHint}
                </p>

                {isPlaying && !parsedEmbed && (
                  <p className="mt-3 px-4 py-2 rounded-full bg-[#24132a]/90 border border-[#d8b66e]/50 text-xs text-[#f1d99b]">
                    {t.video.noVideoHint}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
