/**
 * Parses a YouTube or Vimeo URL into an embeddable iframe src URL.
 * Returns { provider, embedUrl } or null if not configured/valid.
 */
export function parseVideoEmbedUrl(rawUrl, autoplay = false) {
  if (!rawUrl || typeof rawUrl !== 'string') return null
  const trimmed = rawUrl.trim()
  if (!trimmed) return null

  try {
    const url = new URL(trimmed)
    const host = url.hostname.replace(/^www\./, '').toLowerCase()

    // YouTube variants: youtube.com/watch?v=, youtu.be/, youtube.com/embed/, youtube.com/shorts/
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      let videoId = url.searchParams.get('v')
      if (!videoId && url.pathname.startsWith('/embed/')) {
        videoId = url.pathname.split('/embed/')[1]?.split('/')[0]
      }
      if (!videoId && url.pathname.startsWith('/shorts/')) {
        videoId = url.pathname.split('/shorts/')[1]?.split('/')[0]
      }
      if (videoId) {
        const params = new URLSearchParams({
          rel: '0',
          modestbranding: '1',
          autoplay: autoplay ? '1' : '0',
        })
        return {
          provider: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`,
        }
      }
    }

    if (host === 'youtu.be') {
      const videoId = url.pathname.replace('/', '').split('/')[0]
      if (videoId) {
        const params = new URLSearchParams({
          rel: '0',
          modestbranding: '1',
          autoplay: autoplay ? '1' : '0',
        })
        return {
          provider: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`,
        }
      }
    }

    // Vimeo variants: vimeo.com/123456 or player.vimeo.com/video/123456
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const segments = url.pathname.split('/').filter(Boolean)
      const videoId = segments.find((s) => /^\d+$/.test(s))
      if (videoId) {
        return {
          provider: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${videoId}?autoplay=${autoplay ? '1' : '0'}&title=0&byline=0&portrait=0`,
        }
      }
    }
  } catch {
    return null
  }

  return null
}
