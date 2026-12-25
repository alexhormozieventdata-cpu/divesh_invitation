import React, { useEffect, useState } from 'react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

function computeTimeLeft(targetMs) {
  const diff = Math.max(0, targetMs - Date.now())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds, finished: diff === 0 }
}

export default function CountdownSection() {
  const targetMs = new Date(weddingConfig.countdown.targetIso).getTime()
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetMs))
  const [sectionRef, isVisible] = useScrollReveal()
  const { t } = useLanguage()

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [targetMs])

  const units = [
    { key: 'days', label: t.countdown.units.days, value: String(timeLeft.days).padStart(2, '0') },
    { key: 'hours', label: t.countdown.units.hours, value: String(timeLeft.hours).padStart(2, '0') },
    { key: 'minutes', label: t.countdown.units.minutes, value: String(timeLeft.minutes).padStart(2, '0') },
    { key: 'seconds', label: t.countdown.units.seconds, value: String(timeLeft.seconds).padStart(2, '0') },
  ]

  return (
    <section
      id="countdown"
      ref={sectionRef}
      aria-labelledby="countdown-heading"
      className={`py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="countdown-heading"
        eyebrow={t.countdown.eyebrow}
        title={t.countdown.title}
        subtitle={t.countdown.subtitle}
      />

      {timeLeft.finished ? (
        <div className="royal-card rounded-3xl p-8 text-center max-w-xl mx-auto">
          <p className="font-royal text-3xl sm:text-4xl text-gold-gradient font-semibold">
            {t.countdown.finished}
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto"
          role="timer"
          aria-live="off"
        >
          {units.map((unit, idx) => (
            <div
              key={unit.key}
              style={{ transitionDelay: `${idx * 75}ms` }}
              className="royal-card group rounded-2xl py-7 px-4 sm:py-9 sm:px-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(216,182,110,0.2)]"
            >
              <div
                key={unit.key === 'seconds' ? unit.value : undefined}
                className="font-royal text-4xl sm:text-6xl font-semibold text-gold-gradient tabular-nums leading-none transition-transform duration-300 group-hover:scale-105"
                style={{ textShadow: '0 0 24px rgba(216, 182, 110, 0.3)' }}
              >
                {unit.value}
              </div>
              <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.2em] text-[#c4b2c4]">
                {unit.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
