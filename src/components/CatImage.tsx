import { useEffect, useState } from 'react'

interface CatImageProps {
  src: string
  fallbackSrc?: string
  alt: string
  className?: string
  loading?: 'lazy' | 'eager'
}

const DEFAULT_FALLBACK =
  'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=85'

export default function CatImage({
  src,
  fallbackSrc = DEFAULT_FALLBACK,
  alt,
  className = '',
  loading = 'lazy',
}: CatImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src)
  const [loaded, setLoaded] = useState(false)
  const [triedFallback, setTriedFallback] = useState(false)

  useEffect(() => {
    setCurrentSrc(src)
    setLoaded(false)
    setTriedFallback(false)
  }, [src])

  const handleError = () => {
    if (!triedFallback && fallbackSrc && currentSrc !== fallbackSrc) {
      setTriedFallback(true)
      setCurrentSrc(fallbackSrc)
    } else if (currentSrc !== DEFAULT_FALLBACK) {
      setCurrentSrc(DEFAULT_FALLBACK)
    } else {
      setLoaded(true)
    }
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={handleError}
      className={`cat-img ${loaded ? 'is-loaded' : ''} ${className}`.trim()}
    />
  )
}
