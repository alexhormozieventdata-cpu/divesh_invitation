import React, { useState } from 'react'
import { Check, Copy, MessageCircle, Share2 } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function ShareSection() {
  const [sectionRef, isVisible] = useScrollReveal()
  const [toastMessage, setToastMessage] = useState('')
  const { t } = useLanguage()

  const showToast = (msg) => {
    setToastMessage(msg)
    window.setTimeout(() => {
      setToastMessage('')
    }, 3000)
  }

  const getShareUrl = () => window.location.href.split('#')[0]

  const handleNativeShare = async () => {
    const url = getShareUrl()
    if (navigator.share) {
      try {
        await navigator.share({
          title: weddingConfig.share.title,
          text: weddingConfig.share.text,
          url,
        })
        showToast(t.share.sharedToast)
        return
      } catch (err) {
        if (err && err.name === 'AbortError') return
      }
    }

    await handleCopyLink()
  }

  const handleCopyLink = async () => {
    const url = getShareUrl()
    try {
      await navigator.clipboard.writeText(url)
      showToast(t.share.copiedToast)
    } catch {
      const temp = document.createElement('input')
      temp.value = url
      document.body.appendChild(temp)
      temp.select()
      document.execCommand('copy')
      document.body.removeChild(temp)
      showToast(t.share.copiedToast)
    }
  }

  const whatsappHref = (() => {
    const url = typeof window !== 'undefined' ? getShareUrl() : ''
    const fullText = `${weddingConfig.share.text} ${url}`
    return `https://wa.me/?text=${encodeURIComponent(fullText)}`
  })()

  return (
    <section
      id="share"
      ref={sectionRef}
      aria-labelledby="share-heading"
      className={`py-14 sm:py-20 px-4 sm:px-6 max-w-4xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="share-heading"
        eyebrow={t.share.eyebrow}
        title={t.share.title}
        subtitle={t.share.subtitle}
      />

      <div className="royal-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          onClick={handleNativeShare}
          className="btn-royal-gold w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider"
        >
          <Share2 className="w-4 h-4" />
          {t.share.shareBtn}
        </button>

        <button
          type="button"
          onClick={handleCopyLink}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#d8b66e]/50 bg-[#160b1b]/80 text-sm font-semibold uppercase tracking-wider text-[#f1d99b] hover:bg-[#311a3a] transition"
        >
          <Copy className="w-4 h-4" />
          {t.share.copyBtn}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-emerald-400/45 bg-emerald-950/45 text-sm font-semibold uppercase tracking-wider text-emerald-200 hover:bg-emerald-900/55 transition"
        >
          <MessageCircle className="w-4 h-4" />
          {t.share.whatsappBtn}
        </a>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] px-5 py-3 rounded-full bg-[#24132a] border border-[#f1d99b]/70 text-xs sm:text-sm text-[#f1d99b] shadow-[0_12px_35px_rgba(0,0,0,0.65)] flex items-center gap-2"
        >
          <Check className="w-4 h-4 text-emerald-300" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  )
}
