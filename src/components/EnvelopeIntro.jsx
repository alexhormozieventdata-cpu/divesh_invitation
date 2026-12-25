import React, { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { LanguageSwitcher, useLanguage } from '../context/LanguageContext'
import { triggerFireworksCelebration } from './FireworksOverlay'
import { RoyalDivider, RoyalMandalaHalo } from './RoyalOrnament'

/**
 * EnvelopeIntro
 * ---------------------------------------------------------------------------
 * Full-screen 3D royal invitation envelope welcome screen.
 * Animates flap opening in 3D, fades wax seal, lifts invitation card upward,
 * triggers multi-burst fireworks, and reveals the main invitation.
 */
export default function EnvelopeIntro({ onComplete }) {
  const [stage, setStage] = useState('idle') // 'idle' | 'opening' | 'fading'
  const { t } = useLanguage()

  const handleOpen = () => {
    if (stage !== 'idle') return
    setStage('opening')

    // Launch celebratory multi-burst fireworks as the seal breaks and card rises
    window.setTimeout(() => {
      triggerFireworksCelebration()
    }, 320)

    window.setTimeout(() => {
      setStage('fading')
    }, 1550)

    window.setTimeout(() => {
      onComplete()
    }, 2200)
  }

  const handleSkip = (e) => {
    e.stopPropagation()
    setStage('fading')
    window.setTimeout(() => {
      onComplete()
    }, 320)
  }

  const isOpening = stage === 'opening' || stage === 'fading'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.envelope.dialogLabel}
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center px-4 py-8 overflow-hidden transition-opacity duration-700 ${
        stage === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #2f1738 0%, #1d0e24 48%, #100615 100%)',
      }}
    >
      {/* Subtle ambient royal glow + rotating mandala */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(216, 182, 110, 0.14) 0%, transparent 55%)',
        }}
      />
      <RoyalMandalaHalo className="absolute w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] opacity-45" />

      {/* Top Controls: Language Switcher + Skip Intro */}
      <div className="absolute top-5 left-4 right-4 sm:top-8 sm:left-8 sm:right-8 z-30 flex items-center justify-between gap-2">
        <LanguageSwitcher compact />
        <button
          type="button"
          onClick={handleSkip}
          className="px-4 py-2 rounded-full border border-[#d8b66e]/40 bg-[#24132a]/80 text-xs sm:text-sm uppercase tracking-[0.18em] text-[#f1d99b] hover:border-[#f1d99b] hover:bg-[#311a3a] transition focus:outline-none focus:ring-2 focus:ring-[#d8b66e]"
        >
          {t.envelope.skip}
        </button>
      </div>

      {/* Top Royal Copy */}
      <div
        className={`relative z-10 text-center mb-6 sm:mb-10 transition-all duration-700 ${
          isOpening ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
        }`}
      >
        <p className="text-xs sm:text-sm uppercase tracking-[0.34em] text-[#d8b66e] mb-2">
          {t.envelope.preTitle}
        </p>
        <h1 className="font-royal text-4xl sm:text-5xl md:text-6xl font-semibold text-gold-gradient animate-gold-pulse">
          {t.envelope.invited}
        </h1>
        <RoyalDivider className="mt-3" />
      </div>

      {/* 3D Interactive Envelope */}
      <div className="relative z-10 w-full max-w-[400px] sm:max-w-[440px] perspective-1200">
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Tap the envelope to open your royal wedding invitation"
          className="group relative w-full h-[250px] sm:h-[280px] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d99b] rounded-2xl"
        >
          {/* Envelope Back Interior */}
          <div
            className="absolute inset-0 rounded-2xl border border-[#d8b66e]/60 shadow-[0_30px_70px_rgba(0,0,0,0.75)]"
            style={{
              background: 'linear-gradient(155deg, #2d1636 0%, #190b1f 100%)',
            }}
          />

          {/* Sliding Invitation Card inside envelope */}
          <div
            className={`absolute left-4 right-4 top-4 bottom-4 rounded-xl border border-[#d8b66e]/70 px-5 py-6 flex flex-col items-center justify-center text-center transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpening
                ? '-translate-y-24 sm:-translate-y-28 scale-[1.03] shadow-[0_20px_50px_rgba(216,182,110,0.3)] opacity-100 z-20'
                : 'translate-y-2 opacity-95 z-10'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 25%, #2f1938 0%, #1c0e22 100%)',
            }}
          >
            <div className="w-full h-full border border-[#d8b66e]/35 rounded-lg flex flex-col items-center justify-center px-3 py-2">
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#d8b66e] mb-1">
                {t.envelope.cardTag}
              </p>
              <p className="font-royal text-2xl sm:text-3xl font-semibold text-[#f1d99b]">
                {t.hero.groomFirst} &amp; {t.hero.brideFirst}
              </p>
              <p className="text-xs text-[#c4b2c4] mt-1.5">
                {t.hero.dateDisplay} • {t.envelope.cardLocation}
              </p>
            </div>
          </div>

          {/* Envelope Front Pocket (Bottom & Side Triangular Folds) */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-20 border border-[#d8b66e]/60"
            style={{
              clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)',
              background:
                'linear-gradient(160deg, #b88e44 0%, #e6c67c 38%, #c69a4b 72%, #9a7432 100%)',
            }}
          >
            <div
              className="absolute inset-[2px] rounded-2xl opacity-90"
              style={{
                background:
                  'linear-gradient(170deg, rgba(44,21,53,0.92) 0%, rgba(28,13,34,0.98) 100%)',
                clipPath: 'polygon(0 2%, 50% 53%, 100% 2%, 100% 100%, 0 100%)',
              }}
            />
            {/* Gold diagonal trim lines */}
            <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              <polyline
                points="0,0 200,136 400,0"
                fill="none"
                stroke="#f1d99b"
                strokeWidth="1.6"
                opacity="0.75"
              />
            </svg>
          </div>

          {/* 3D Animated Top Flap */}
          <div
            className={`absolute left-0 right-0 top-0 h-[56%] origin-top preserve-3d transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpening ? 'z-10' : 'z-30'
            }`}
            style={{
              transform: isOpening ? 'rotateX(-178deg)' : 'rotateX(0deg)',
            }}
          >
            <div
              className="w-full h-full rounded-t-2xl backface-hidden border-t border-x border-[#f1d99b]/70"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background:
                  'linear-gradient(180deg, #d8b66e 0%, #f1d99b 45%, #b98f41 100%)',
              }}
            >
              <div
                className="w-full h-full"
                style={{
                  clipPath: 'polygon(2% 0, 98% 0, 50% 96%)',
                  background:
                    'linear-gradient(180deg, #33193e 0%, #211029 100%)',
                }}
              />
            </div>
          </div>

          {/* Royal Wax Seal with Couple Initials */}
          <div
            className={`absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-40 transition-all duration-500 ${
              isOpening
                ? 'opacity-0 scale-50 rotate-12 pointer-events-none'
                : 'opacity-100 scale-100 group-hover:scale-105'
            }`}
          >
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center animate-seal-glow border-2 border-[#f1d99b]/90"
              style={{
                background:
                  'radial-gradient(circle at 32% 30%, #f5dfab 0%, #d8b66e 45%, #8f6927 100%)',
              }}
            >
              <span
                aria-hidden="true"
                className="absolute -inset-2 rounded-full border border-[#f1d99b]/45 animate-ping opacity-35"
              />
              <div className="w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full border border-[#160b1b]/35 flex flex-col items-center justify-center">
                <span className="font-royal text-xl sm:text-2xl font-bold tracking-wider text-[#160b1b]">
                  {weddingConfig.couple.initials}
                </span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Bottom Instruction */}
      <div
        className={`relative z-10 mt-8 text-center transition-all duration-500 ${
          isOpening ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
        }`}
      >
        <p className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#f1d99b]/90 animate-pulse">
          <Sparkles className="w-4 h-4 text-[#d8b66e]" />
          {t.envelope.tapHint}
          <Sparkles className="w-4 h-4 text-[#d8b66e]" />
        </p>
      </div>
    </div>
  )
}
