import React, { useEffect, useState } from 'react'
import { weddingConfig } from '../data/weddingConfig'
import { LanguageSwitcher, useLanguage } from '../context/LanguageContext'

const NAV_IDS = ['couple', 'events', 'gallery', 'venue', 'rsvp']

export default function StickyNav() {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState('couple')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      const offset = 140
      let current = 'couple'
      for (const id of NAV_IDS) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= offset) {
            current = id
          }
        }
      }
      setActiveId(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#160b1b]/92 backdrop-blur-md border-[#d8b66e]/30 shadow-[0_8px_30px_rgba(0,0,0,0.5)]'
          : 'bg-[#160b1b]/80 backdrop-blur-sm border-[#d8b66e]/15'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-wrap md:flex-nowrap items-center justify-between gap-2 sm:gap-3"
      >
        {/* Monogram / Top Scroll */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="shrink-0 flex items-center gap-2 text-left group focus:outline-none"
        >
          <span className="w-9 h-9 rounded-full border border-[#d8b66e]/60 bg-[#24132a] flex items-center justify-center font-royal text-sm font-semibold text-[#f1d99b] group-hover:border-[#f1d99b] transition">
            {weddingConfig.couple.monogram}
          </span>
          <span className="hidden lg:inline font-royal text-lg font-semibold text-[#f1d99b] tracking-wide whitespace-nowrap">
            {t.hero.groomFirst} &amp; {t.hero.brideFirst}
          </span>
        </a>

        {/* Language Switcher on Mobile right / Desktop right */}
        <div className="flex items-center md:order-3 shrink-0">
          <LanguageSwitcher compact />
        </div>

        {/* Navigation links: full width scrollable row on mobile, centered on desktop */}
        <ul className="w-full md:w-auto md:order-2 flex items-center justify-start md:justify-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          {NAV_IDS.map((id) => {
            const isActive = activeId === id
            return (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(id)
                  }}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all block whitespace-nowrap ${
                    isActive
                      ? 'bg-[#d8b66e]/20 text-[#f1d99b] border border-[#d8b66e]/60'
                      : 'text-[#c4b2c4] hover:text-[#f8eddb] border border-transparent hover:border-[#d8b66e]/25'
                  }`}
                >
                  {t.nav[id]}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
