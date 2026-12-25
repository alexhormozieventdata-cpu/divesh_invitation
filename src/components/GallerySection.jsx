import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { weddingConfig } from '../data/weddingConfig'
import { useLanguage } from '../context/LanguageContext'
import { SectionHeading } from './RoyalOrnament'
import { useScrollReveal } from '../hooks/useScrollReveal'

function TiltGalleryCard({ photo, index, onOpen }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  const handleMouseMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * 10
    const rotateX = (0.5 - py) * 10
    setTilt({ rotateX, rotateY })
  }

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition:
          tilt.rotateX === 0 && tilt.rotateY === 0
            ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.08s ease-out',
      }}
      className="royal-card group relative w-full rounded-2xl overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-[#f1d99b]"
      aria-label={`View photo: ${photo.caption}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1b0c21]">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          className="absolute inset-0 opacity-75 group-hover:opacity-90 transition-opacity duration-300"
          style={{
            background:
              'linear-gradient(180deg, transparent 42%, rgba(22, 11, 27, 0.92) 100%)',
          }}
        />
        <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#160b1b]/75 border border-[#d8b66e]/50 flex items-center justify-center text-[#f1d99b] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Expand className="w-4 h-4" />
        </span>

        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#d8b66e] mb-0.5">
            {photo.category}
          </p>
          <p className="font-royal text-xl sm:text-2xl font-medium text-[#f8eddb]">
            {photo.caption}
          </p>
        </div>
      </div>
    </button>
  )
}

export default function GallerySection() {
  const [sectionRef, isVisible] = useScrollReveal()
  const [activeIndex, setActiveIndex] = useState(null)
  const { t } = useLanguage()

  const photos = weddingConfig.gallery.map((photo, idx) => ({
    ...photo,
    category: t.gallery.captions[idx]?.category || photo.category,
    caption: t.gallery.captions[idx]?.caption || photo.caption,
  }))

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null)
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % photos.length)
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, photos.length])

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className={`py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <SectionHeading
        id="gallery-heading"
        eyebrow={t.gallery.eyebrow}
        title={t.gallery.title}
        subtitle={t.gallery.subtitle}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {photos.map((photo, index) => (
          <TiltGalleryCard
            key={photo.id}
            photo={photo}
            index={index}
            onOpen={setActiveIndex}
          />
        ))}
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery photo: ${activePhoto.caption}`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-[70] bg-[#0b040e]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl royal-card rounded-3xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#160b1b]/85 border border-[#d8b66e]/60 text-[#f1d99b] flex items-center justify-center hover:bg-[#24132a] transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#120717]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length)
                }
                aria-label="Previous photo"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#160b1b]/85 border border-[#d8b66e]/60 text-[#f1d99b] flex items-center justify-center hover:bg-[#24132a] transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % photos.length)}
                aria-label="Next photo"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#160b1b]/85 border border-[#d8b66e]/60 text-[#f1d99b] flex items-center justify-center hover:bg-[#24132a] transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-[#d8b66e]/25">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#d8b66e]">
                  {activePhoto.category}
                </p>
                <p className="font-royal text-2xl text-[#f8eddb]">{activePhoto.caption}</p>
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#c4b2c4]">
                {activeIndex + 1} / {photos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
