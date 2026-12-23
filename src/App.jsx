import { useEffect, useRef, useState } from 'react'
import './App.css'

function WeddingImage({ id, src, alt, className = '', eager = false, position, onClick }) {
  const imageSrc = src || (id && id.startsWith('/') ? id : (id ? `/image/${id}` : ''))
  const fallbackSrc = imageSrc

  return (
    <img
      className={className}
      src={imageSrc}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      style={position ? { objectPosition: position } : undefined}
      onClick={onClick}
      onError={(e) => {
        if (fallbackSrc && e.currentTarget.src !== fallbackSrc) {
          e.currentTarget.src = fallbackSrc
        }
      }}
    />
  )
}

const experiences = [
  {
    number: '01',
    title: 'Weddings & Engagements',
    text: 'Timeless wedding and engagement photography & videography capturing every ritual, emotion, and celebration.',
    id: '02.jpg.jpeg',
    alt: 'Candid wedding and engagement photography',
  },
  {
    number: '02',
    title: 'Baptisms & Naming Ceremonies',
    text: 'Warm, heartfelt coverage preserving sacred family milestones and cherished moments with loved ones.',
    id: '03.jpg.jpeg',
    alt: 'Baptism and naming ceremony family photography',
  },
  {
    number: '03',
    title: 'Corporate & Private Events',
    text: 'Polished, reliable visual coverage for conferences, galas, private gatherings, and milestone celebrations.',
    id: '04.jpg.jpeg',
    alt: 'Corporate and private event photography and videography',
  },
  {
    number: '04',
    title: 'Fashion & Editorial Shoots',
    text: 'Modern lighting, meticulous styling, and creative direction for striking fashion and portrait visuals.',
    id: '05.jpg.jpeg',
    alt: 'Fashion and editorial portrait photography',
  },
]

const portfolio = [
  {
    title: 'A Ceremony in Bloom',
    place: 'The Lakefront Mandap',
    id: '1.jpg.jpeg',
    alt: 'Waterfront botanical mandap with mirrored reflection runway over the lake',
    shape: 'hero-tile',
  },
  {
    title: 'A Portrait of Two',
    place: 'The Royal Couple',
    id: '4.jpg.jpeg',
    alt: 'Bride and groom in handcrafted royal crimson and ivory wedding couture',
    shape: 'portrait-tile',
  },
  {
    title: 'Forever, Hand in Hand',
    place: 'Garden Serenity',
    id: '6.jpg.jpeg',
    alt: 'Romantic couple in traditional South Indian gold silk among lush Kerala palms',
    shape: 'portrait-tile tall-tile',
  },
  {
    title: 'Joy in Every Step',
    place: 'The Procession',
    id: 'IMG_1169.JPG.jpeg',
    alt: 'Joyous couple walking down the mirrored aisle with fresh floral showers',
    shape: 'landscape-tile',
  },
  {
    title: 'Palace Elegance',
    place: 'Grand Staircase',
    id: 'IMG_1172.JPG.jpeg',
    alt: 'Royal couple descending heritage palace staircase with brass balustrades',
    shape: 'small-tile',
  },
  {
    title: 'An Evening to Remember',
    place: 'The Grand Stage',
    id: 'IMG_1175.JPG.jpeg',
    alt: 'Grand royal wedding stage with massive floral wall and Better Together halo',
    shape: 'wide-tile',
  },
  {
    title: 'Vows by the Sea',
    place: 'Beachside Mandap',
    id: 'IMG_1177.JPG.jpeg',
    alt: 'Coastal wedding with wooden timber floral canopy overlooking ocean waves',
    shape: 'landscape-tile',
  },
  {
    title: 'Moments of Pure Joy',
    place: 'Candid Portrait',
    id: 'IMG_1178.JPG.jpeg',
    alt: 'Radiant bride and groom sharing an authentic smile on their wedding celebration',
    shape: 'portrait-tile',
  },
  {
    title: 'Golden Hour Splendor',
    place: 'Sacred Mandap',
    id: 'IMG_1180.JPG.jpeg',
    alt: 'Bride and groom framed through sunlit sheer golden drapes',
    shape: 'landscape-tile',
  },
  {
    title: 'Sacred Agni & Eternal Vows',
    place: 'Vedic Rituals',
    id: 'IMG_1181.JPG.jpeg',
    alt: 'Traditional Hindu wedding sacred fire Agni ceremony and floral offerings',
    shape: 'portrait-tile final-tile',
  },
]

const destinations = [
  { name: 'Kerala', note: 'Backwater serenity', id: 'IMG_1182.JPG.jpeg' },
  { name: 'Goa', note: 'Barefoot elegance', id: 'IMG_1184.JPG.jpeg' },
  { name: 'Rajasthan', note: 'Heritage grandeur', id: 'IMG_1186.JPG.jpeg' },
  { name: 'Udaipur', note: 'Palace romance', id: 'IMG_1187.JPG.jpeg' },
  { name: 'Beyond', note: 'International destinations', id: 'IMG_1188.JPG.jpeg' },
]

const process = [
  ['01', 'Connect', 'Understanding your story, your personalities and the moments that matter most to you.'],
  ['02', 'Plan', 'Scouting light, timelines and locations so every frame feels effortless and unhurried.'],
  ['03', 'Capture', 'Documenting every glance, ritual and celebration with calm presence and artistic precision.'],
  ['04', 'Preserve', 'Curating hand-edited galleries, heirloom albums and films crafted to last generations.'],
]

function Arrow({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="arrow-icon">
      <path d={diagonal ? 'M5 19 19 5M9 5h10v10' : 'M4 12h16m-6-6 6 6-6 6'} />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" className="icon-fill" />
    </svg>
  )
}

const weddingVideos = [
  {
    id: 'live-hl-wedd',
    title: 'A Floral Symphony',
    subtitle: 'Signature Mandap & Stage Production',
    category: 'Stage & Decor',
    duration: '0:27',
    src: '/video/@LIVE%20HL%20WEDD.mp4',
    poster: '/video/film-1.jpg',
    aspect: 'portrait',
    badge: 'Mandap Design',
    description: 'Immersive floral architecture, sculptural stage elements and warm ambient lighting designed to frame sacred wedding moments.',
    highlights: ['Bespoke Floral Arches', 'Ambient Stage Lighting', 'Symphonic Decor Composition']
  },
  {
    id: 'traditional-svd-ps3',
    title: 'Sacred Vows & Traditions',
    subtitle: 'Traditional Ceremonial Heritage',
    category: 'Rituals & Traditions',
    duration: '0:45',
    src: '/video/treditional%20%20SVD%20%20PS3.mp4',
    poster: '/video/film-3.jpg',
    aspect: 'portrait',
    badge: 'Traditional Rituals',
    description: 'The profound beauty of traditional rituals, sacred blessings, and timeless cultural ceremonies captured with cinematic reverence.',
    highlights: ['Traditional Ceremony Decor', 'Cultural Processions', 'Timeless Rituals']
  },
  {
    id: 'IMG_9931',
    title: 'Portraits in Grace',
    subtitle: 'Couple Scenography & Elegance',
    category: 'Couple Stories',
    duration: '0:35',
    src: '/video/IMG_9931.MP4',
    poster: '/video/film-4.jpg',
    aspect: 'portrait',
    badge: 'Couple Story',
    description: 'Timeless romance captured against lush floral installations, warm ambient glows, and impeccable wedding styling.',
    highlights: ['Bespoke Floral Backdrop', 'Candid Couple Moments', 'Curated Styling']
  },
  {
    id: 'IMG_9932',
    title: 'Evening Gala & Celebration',
    subtitle: 'Reception Scenography & Atmosphere',
    category: 'Reception & Gala',
    duration: '0:30',
    src: '/video/IMG_9932.MP4',
    poster: '/video/film-5.jpg',
    aspect: 'portrait',
    badge: 'Reception Gala',
    description: 'An atmospheric evening celebration glowing with warm lighting, floral runners, and joyful moments on the dance floor.',
    highlights: ['Ambient Lighting Design', 'Evening Reception Decor', 'Celebration Atmosphere']
  }
]

const videoCategories = [
  'All',
  'Stage & Decor',
  'Grand Entrances',
  'Rituals & Traditions',
  'Couple Stories',
  'Reception & Gala'
]

const featuredBrandFilms = [
  {
    title: 'A Floral Symphony',
    tag: 'Mandap & Stage',
    src: '/video/@LIVE%20HL%20WEDD.mp4',
    poster: '/video/film-1.jpg',
    number: 'PS THREE / 001',
    description: 'Floral stagecraft & ambient lighting',
    fullVideoId: 'live-hl-wedd',
  },
  {
    title: 'Sacred Vows & Traditions',
    tag: 'Traditional Rituals',
    src: '/video/treditional%20%20SVD%20%20PS3.mp4',
    poster: '/video/film-3.jpg',
    number: 'PS THREE / 002',
    description: 'Traditional ceremonies & timeless rituals',
    fullVideoId: 'traditional-svd-ps3',
  },
  {
    title: 'Portraits in Grace',
    tag: 'Couple Story',
    src: '/video/IMG_9931.MP4',
    poster: '/video/film-4.jpg',
    number: 'PS THREE / 003',
    description: 'Couple scenography & candid elegance',
    fullVideoId: 'IMG_9931',
  },
  {
    title: 'Evening Gala & Celebration',
    tag: 'Reception Gala',
    src: '/video/IMG_9932.MP4',
    poster: '/video/film-5.jpg',
    number: 'PS THREE / 004',
    description: 'Reception lighting & evening atmosphere',
    fullVideoId: 'IMG_9932',
  },
]

const timelessMemories = [
  {
    id: 'marquee-01',
    src: '/image/IMG_1189.JPG.jpeg',
    fallback: '/image/IMG_1189.JPG.jpeg',
    alt: 'Royal wedding celebration portrait',
  },
  {
    id: 'marquee-02',
    src: '/image/IMG_1190.JPG.jpeg',
    fallback: '/image/IMG_1190.JPG.jpeg',
    alt: 'Couple celebration moment',
  },
  {
    id: 'marquee-03',
    src: '/image/IMG_1191.JPG.jpeg',
    fallback: '/image/IMG_1191.JPG.jpeg',
    alt: 'Intimate bridal portrait and wedding couture',
  },
  {
    id: 'marquee-04',
    src: '/image/IMG_1192.JPG.jpeg',
    fallback: '/image/IMG_1192.JPG.jpeg',
    alt: 'Radiant couple with floral wedding backdrop',
  },
  {
    id: 'marquee-05',
    src: '/image/IMG_1193.JPG.jpeg',
    fallback: '/image/IMG_1193.JPG.jpeg',
    alt: 'Romantic wedding portrait',
  },
  {
    id: 'marquee-06',
    src: '/image/IMG_1194.JPG.jpeg',
    fallback: '/image/IMG_1194.JPG.jpeg',
    alt: 'Floral canopy mandap celebration',
  },
  {
    id: 'marquee-07',
    src: '/image/IMG_1195.JPG.jpeg',
    fallback: '/image/IMG_1195.JPG.jpeg',
    alt: 'Auspicious wedding ceremony moment',
  },
  {
    id: 'marquee-08',
    src: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.19%20AM.jpeg',
    fallback: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.19%20AM.jpeg',
    alt: 'Traditional wedding blessing',
  },
  {
    id: 'marquee-09',
    src: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.20%20AM.jpeg',
    fallback: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.20%20AM.jpeg',
    alt: 'Traditional ceremony under floral decor',
  },
  {
    id: 'marquee-10',
    src: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.20%20AM%20(1).jpeg',
    fallback: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.20%20AM%20(1).jpeg',
    alt: 'Destination wedding ceremony celebration',
  },
  {
    id: 'marquee-11',
    src: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.22%20AM.jpeg',
    fallback: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.22%20AM.jpeg',
    alt: 'Wedding vows and celebration',
  },
  {
    id: 'marquee-12',
    src: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.24%20AM.jpeg',
    fallback: '/image/WhatsApp%20Image%202026-12-23%20at%2010.46.24%20AM.jpeg',
    alt: 'Signature wedding stage and decor',
  },
]

const heroMediaSlides = [
  {
    type: 'image',
    id: 'hero-media-01',
    src: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.19%20AM.jpeg',
    fallbackSrc: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.19%20AM.jpeg',
    title: 'Signature Wedding Celebration',
    subtitle: 'PS Three Wedding Stories',
    focalPoint: '50% 78%',
  },
  {
    type: 'image',
    id: 'hero-media-02',
    src: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.20%20AM.jpeg',
    fallbackSrc: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.20%20AM.jpeg',
    title: 'Timeless Moments & Traditions',
    subtitle: 'PS Three Wedding Stories',
    focalPoint: '50% 78%',
  },
  {
    type: 'image',
    id: 'hero-media-03',
    src: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.20%20AM%20(1).jpeg',
    fallbackSrc: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.20%20AM%20(1).jpeg',
    title: 'Grand Floral Architecture',
    subtitle: 'PS Three Wedding Stories',
    focalPoint: '50% 78%',
  },
  {
    type: 'image',
    id: 'hero-media-04',
    src: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.22%20AM.jpeg',
    fallbackSrc: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.22%20AM.jpeg',
    title: 'Bespoke Stage & Decor',
    subtitle: 'PS Three Wedding Stories',
    focalPoint: '50% 78%',
  },
  {
    type: 'image',
    id: 'hero-media-05',
    src: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.24%20AM.jpeg',
    fallbackSrc: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.24%20AM.jpeg',
    title: 'Celebrations with Soul',
    subtitle: 'PS Three Wedding Stories',
    focalPoint: '50% 78%',
  },
  {
    type: 'image',
    id: 'hero-media-06',
    src: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.26%20AM.jpeg',
    fallbackSrc: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.26%20AM.jpeg',
    title: 'Royal Wedding Elegance',
    subtitle: 'PS Three Wedding Stories',
    focalPoint: '50% 78%',
  },
  {
    type: 'image',
    id: 'hero-media-07',
    src: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.27%20AM.jpeg',
    fallbackSrc: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.27%20AM.jpeg',
    title: 'Intimate Moments & Joy',
    subtitle: 'PS Three Wedding Stories',
    focalPoint: '50% 78%',
  },
  {
    type: 'image',
    id: 'hero-media-08',
    src: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.29%20AM.jpeg',
    fallbackSrc: '/homepage/WhatsApp%20Image%202026-12-23%20at%2010.46.29%20AM.jpeg',
    title: 'Evening Gala & Celebration',
    subtitle: 'PS Three Wedding Stories',
    focalPoint: '50% 78%',
  },
]

function HeroSlideMediaItem({ slide, isActive, heroAudio }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (slide.type !== 'video' || !videoRef.current) return
    if (isActive) {
      videoRef.current.currentTime = 0
      const playPromise = videoRef.current.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {})
      }
    } else {
      videoRef.current.pause()
    }
  }, [isActive, slide.type])

  return (
    <div
      className={`hero-slide hero-slide--${slide.type} ${isActive ? 'hero-slide--active' : ''}`}
      aria-hidden={!isActive}
    >
      {slide.type === 'video' ? (
        <video
          ref={videoRef}
          src={slide.src}
          poster={slide.poster}
          muted={!heroAudio}
          playsInline
          loop
          preload={isActive ? 'auto' : 'metadata'}
          className="hero-slide-video"
          aria-label={slide.title}
          style={{ objectPosition: slide.focalPoint || 'center center' }}
        />
      ) : (
        <picture>
          <source srcSet={slide.src} type="image/webp" />
          <img
            src={slide.fallbackSrc}
            alt={slide.title}
            className="hero-slide-img"
            style={{ objectPosition: slide.focalPoint }}
            loading={isActive ? 'eager' : 'lazy'}
          />
        </picture>
      )}
    </div>
  )
}

function VideoReelCard({ video, isActive, onSelect, onOpenCinema }) {
  const previewRef = useRef(null)

  useEffect(() => {
    if (previewRef.current) {
      previewRef.current.play().catch(() => {})
    }
  }, [video.src])

  const handleClick = () => {
    if (onSelect) onSelect(video)
    if (onOpenCinema) onOpenCinema(video)
  }

  return (
    <article
      className={`film-card ${isActive ? 'film-card--active' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick()
        }
      }}
      aria-label={`Watch ${video.title} in cinema popup`}
    >
      <div className="film-card-inner">
        <img
          src={video.poster}
          alt={video.title}
          className="film-card-poster"
          loading="lazy"
        />
        <video
          ref={previewRef}
          src={video.src}
          poster={video.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="film-card-preview is-playing"
        />

        <div className="film-card-top">
          <span className="film-card-badge">{video.badge || video.category}</span>
          <span className="film-card-duration">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            {video.duration}
          </span>
        </div>

        <div className="film-card-play-btn" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
        </div>

        <div className="film-card-scrim">
          <p className="film-card-subtitle">{video.subtitle}</p>
          <h3 className="film-card-title">{video.title}</h3>
          <div className="film-card-bottom-actions">
            <span className="film-card-status-label">
              Watch Reel ↗
            </span>
            <div className="film-card-cinema-trigger" aria-hidden="true" title="Watch in Cinema Theater">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function CinemaModal({ video, onClose, onNavigate, onEnquire }) {
  const currentIndex = weddingVideos.findIndex((v) => v.id === video.id)
  const total = weddingVideos.length
  const videoRef = useRef(null)

  useEffect(() => {
    const handleModalKeys = (e) => {
      if (e.key === 'ArrowLeft') {
        onNavigate(-1)
      } else if (e.key === 'ArrowRight') {
        onNavigate(1)
      }
    }
    window.addEventListener('keydown', handleModalKeys)
    return () => window.removeEventListener('keydown', handleModalKeys)
  }, [onNavigate])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = false
      videoRef.current.volume = 1
      videoRef.current.currentTime = 0
      const playPromise = videoRef.current.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true
            videoRef.current.play().catch(() => {})
          }
        })
      }
    }
  }, [video.src])

  return (
    <div className="cinema-modal-backdrop cinema-modal-backdrop--fullscreen" onClick={onClose}>
      <div className="cinema-modal-card cinema-modal-card--fullscreen" onClick={(e) => e.stopPropagation()}>
        {/* Floating Close Button */}
        <button
          className="cinema-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen video"
        >
          ✕
        </button>

        {/* Minimal Floating Header Pill */}
        <div className="cinema-floating-meta">
          <span className="cinema-badge">{video.category}</span>
          <span className="cinema-floating-title">{video.title}</span>
          <span className="cinema-floating-count">{currentIndex + 1} of {total}</span>
        </div>

        {/* Fullscreen Video Stage */}
        <div className="cinema-stage cinema-stage--fullscreen">
          <div className={`cinema-player-wrapper cinema-player-wrapper--fullscreen ${video.aspect === 'landscape' ? 'cinema-player-wrapper--landscape' : 'cinema-player-wrapper--portrait'}`}>
            <video
              ref={videoRef}
              key={video.src}
              src={video.src}
              poster={video.poster}
              autoPlay
              playsInline
              controls
              className="cinema-video cinema-video--fullscreen"
            />
          </div>

          {/* Floating Prev / Next Navigation */}
          <button
            type="button"
            className="cinema-nav-btn cinema-nav-btn--prev"
            onClick={() => onNavigate(-1)}
            aria-label="Previous wedding film"
          >
            <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            className="cinema-nav-btn cinema-nav-btn--next"
            onClick={() => onNavigate(1)}
            aria-label="Next wedding film"
          >
            <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>

        {/* Floating Subtle Enquire Pill */}
        <div className="cinema-floating-bottom">
          <button
            type="button"
            className="cinema-floating-enquire"
            onClick={() => onEnquire(video)}
          >
            Enquire about this celebration <Arrow />
          </button>
        </div>
      </div>
    </div>
  )
}

function HalfCircleMemoriesMarquee({ memories, onCardClick }) {
  const containerRef = useRef(null)
  const isHoveredRef = useRef(false)
  const isDraggingRef = useRef(false)
  const startXRef = useRef(0)
  const dragDistanceRef = useRef(0)
  const offsetRef = useRef(0)
  const cardElementsRef = useRef([])

  // Duplicate memories 2x (24 cards total) for smooth seamless infinite loop
  const items = [...memories, ...memories]

  useEffect(() => {
    let animId
    let lastTime = performance.now()

    const updateLoop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1)
      lastTime = now

      if (!isHoveredRef.current && !isDraggingRef.current) {
        // Continuous movement right to left
        const speed = 46 // px/s
        offsetRef.current -= speed * dt
      }

      const container = containerRef.current
      if (container) {
        const viewportW = container.clientWidth || window.innerWidth
        const isMobile = viewportW < 768
        const isSmallMobile = viewportW <= 420
        const cardW = isSmallMobile ? 132 : (isMobile ? 168 : 220)
        const cardH = isSmallMobile ? 186 : (isMobile ? 232 : 304)
        const gap = isSmallMobile ? 12 : (isMobile ? 18 : 24)
        const step = cardW + gap
        const totalCards = items.length
        const loopLen = totalCards * step
        const centerX = viewportW / 2
        const archHeight = isSmallMobile ? 24 : (isMobile ? 36 : 62)
        const maxAngle = isSmallMobile ? 5 : (isMobile ? 7 : 10)
        const maxRotY = isSmallMobile ? 10 : (isMobile ? 14 : 18)

        // Keep offset wrapped cleanly
        offsetRef.current = ((offsetRef.current % loopLen) - loopLen) % loopLen

        cardElementsRef.current.forEach((el, i) => {
          if (!el) return

          const rawX = (i * step + offsetRef.current) % loopLen
          const x = ((rawX - centerX + loopLen / 2) % loopLen) - loopLen / 2 + centerX

          const normX = (x + cardW / 2 - centerX) / (viewportW / 2)
          const absNorm = Math.abs(normX)

          if (x < -cardW * 1.5 || x > viewportW + cardW * 0.5) {
            el.style.display = 'none'
            return
          }

          el.style.display = 'block'
          el.style.width = `${cardW}px`
          el.style.height = `${cardH}px`

          // Half-circle arch: Center card is at apex (y=0), curving down gracefully on both sides
          const y = Math.pow(Math.min(absNorm, 1.3), 1.85) * archHeight
          const rotZ = normX * maxAngle
          const rotY = normX * maxRotY
          const scale = 1.0 - Math.min(absNorm * 0.12, 0.22)
          const zIndex = Math.max(1, Math.round((1 - Math.min(absNorm, 1)) * 30))

          el.style.transform = `translate3d(${x}px, ${y}px, 0) rotateZ(${rotZ}deg) rotateY(${rotY}deg) scale(${scale})`
          el.style.zIndex = zIndex
        })
      }

      animId = requestAnimationFrame(updateLoop)
    }

    animId = requestAnimationFrame(updateLoop)
    return () => cancelAnimationFrame(animId)
  }, [items.length])

  const handlePointerDown = (e) => {
    isDraggingRef.current = true
    startXRef.current = e.clientX ?? (e.touches && e.touches[0] ? e.touches[0].clientX : 0)
    dragDistanceRef.current = 0
  }

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return
    const currentX = e.clientX ?? (e.touches && e.touches[0] ? e.touches[0].clientX : 0)
    const delta = currentX - startXRef.current
    startXRef.current = currentX
    dragDistanceRef.current += Math.abs(delta)
    offsetRef.current += delta
  }

  const handlePointerUp = () => {
    isDraggingRef.current = false
  }

  return (
    <div
      ref={containerRef}
      className="half-circle-marquee-container"
      onMouseEnter={() => { isHoveredRef.current = true }}
      onMouseLeave={() => { isHoveredRef.current = false; isDraggingRef.current = false }}
      onMouseDown={handlePointerDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerUp}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
    >
      <div className="half-circle-stage">
        {items.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            ref={(el) => (cardElementsRef.current[idx] = el)}
            className="half-circle-card"
            onClick={() => {
              if (dragDistanceRef.current < 6) {
                onCardClick && onCardClick(item)
              }
            }}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading={idx < 8 ? 'eager' : 'lazy'}
              draggable={false}
              onError={(e) => {
                if (item.fallback && e.currentTarget.src !== item.fallback) {
                  e.currentTarget.src = item.fallback
                }
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [filmPlaying, setFilmPlaying] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return true
  })
  const [brandFilmIndex, setBrandFilmIndex] = useState(0)
  const [brandFilmAudio, setBrandFilmAudio] = useState(false)

  const [activeVideo, setActiveVideo] = useState(null)
  const [videoFilter, setVideoFilter] = useState('All')
  const [featuredFilmId, setFeaturedFilmId] = useState(weddingVideos[0].id)
  const [featuredFilmAudio, setFeaturedFilmAudio] = useState(false)
  const [featuredFilmPlaying, setFeaturedFilmPlaying] = useState(true)
  const [reelPage, setReelPage] = useState(0)
  const featuredFilmRef = useRef(null)
  const [activeStory, setActiveStory] = useState(null)
  const [plannerOpen, setPlannerOpen] = useState(false)
  const [plannerSubmitted, setPlannerSubmitted] = useState(false)

  // Hero auto-display alternating Image & Video slider state (1 image after 1 video continuously)
  const [heroSlide, setHeroSlide] = useState(0)
  const [heroPaused, setHeroPaused] = useState(false)
  const [heroAudio, setHeroAudio] = useState(false)

  const currentHeroSlide = heroMediaSlides[heroSlide]

  // Continuous alternating playback: 1 image (5s) after 1 video (6.5s)
  useEffect(() => {
    if (heroPaused) return
    const duration = currentHeroSlide.type === 'video' ? 6500 : 5000
    const timer = setTimeout(() => {
      setHeroSlide((prev) => (prev + 1) % heroMediaSlides.length)
    }, duration)
    return () => clearTimeout(timer)
  }, [heroSlide, heroPaused, currentHeroSlide.type])

  const nextHeroSlide = () => {
    setHeroSlide((prev) => (prev + 1) % heroMediaSlides.length)
  }

  const prevHeroSlide = () => {
    setHeroSlide((prev) => (prev - 1 + heroMediaSlides.length) % heroMediaSlides.length)
  }

  const [formData, setFormData] = useState({
    names: '',
    phone: '',
    email: '',
    service: 'Luxury Wedding Celebrations',
    destination: 'Kerala',
    guests: '300-500',
    date: '',
    message: '',
  })

  const filmRef = useRef(null)

  const filteredVideos = videoFilter === 'All'
    ? weddingVideos
    : weddingVideos.filter((v) => v.category === videoFilter)

  // Keep featured video aligned with active category filter and reset pagination
  useEffect(() => {
    setReelPage(0)
    if (filteredVideos.length > 0 && !filteredVideos.some((v) => v.id === featuredFilmId)) {
      setFeaturedFilmId(filteredVideos[0].id)
    }
  }, [videoFilter])

  const currentFeaturedFilm =
    filteredVideos.find((v) => v.id === featuredFilmId) ||
    filteredVideos[0] ||
    weddingVideos[0]

  const totalReelPages = Math.ceil(filteredVideos.length / 4)
  const pagedVideos = filteredVideos.slice(reelPage * 4, (reelPage + 1) * 4)

  const handleSelectFeaturedFilm = (video) => {
    setFeaturedFilmId(video.id)
    setFeaturedFilmPlaying(true)
    if (featuredFilmRef.current) {
      featuredFilmRef.current.currentTime = 0
      void featuredFilmRef.current.play()
    }
  }

  const toggleFeaturedFilmPlay = () => {
    if (!featuredFilmRef.current) return
    if (featuredFilmRef.current.paused) {
      void featuredFilmRef.current.play()
      setFeaturedFilmPlaying(true)
    } else {
      featuredFilmRef.current.pause()
      setFeaturedFilmPlaying(false)
    }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.scroll-reveal').forEach((element) => observer.observe(element))

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches && filmRef.current) {
      filmRef.current.pause()
    }
    const handleMotionChange = (e) => {
      if (e.matches) {
        filmRef.current?.pause()
        setFilmPlaying(false)
      }
    }
    mediaQuery.addEventListener?.('change', handleMotionChange)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveStory(null)
        setPlannerOpen(false)
        setActiveVideo(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', handleKeyDown)
      mediaQuery.removeEventListener?.('change', handleMotionChange)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.08 },
    )
    const elements = document.querySelectorAll('.wedding-films .scroll-reveal')
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [videoFilter, reelPage])

  const toggleFilm = () => {
    if (!filmRef.current) return
    if (filmRef.current.paused) {
      void filmRef.current.play()
      setFilmPlaying(true)
    } else {
      filmRef.current.pause()
      setFilmPlaying(false)
    }
  }

  const handlePlannerSubmit = (e) => {
    e.preventDefault()
    setPlannerSubmitted(true)
    const text = encodeURIComponent(
      `Hello PS Three Wedding Stories! I would like to plan our wedding.\n` +
      `Names: ${formData.names}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Celebration: ${formData.service}\n` +
      `Destination: ${formData.destination}\n` +
      `Guests: ${formData.guests}\n` +
      `Date: ${formData.date}\n` +
      `Notes: ${formData.message}`
    )
    window.open(`https://wa.me/917306152083?text=${text}`, '_blank')
  }

  return (
    <main>
      {/* 01. NAVIGATION */}
      <header className={`site-header ${scrolled || menuOpen ? 'site-header--solid' : ''}`}>
        <a href="#home" className="brand" aria-label="PS Three Wedding Stories home">
          <img
            src="/image/ps-three-logo.png"
            alt="PS Three Wedding Stories"
            className="brand-logo"
          />
        </a>
        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Main navigation">
          {[
            { label: 'Home', href: '#home' },
            { label: 'About', href: '#about' },
            { label: 'Portfolio', href: '#wedding-films' },
            { label: 'Destinations', href: '#destinations' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="header-cta"
          onClick={() => setPlannerOpen(true)}
        >
          Plan your wedding
        </button>
        <button
          className={`menu-button ${menuOpen ? 'menu-button--active' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      {/* 02. CINEMATIC WEDDING HERO — CONTINUOUS ALTERNATING IMAGE & VIDEO SHOWCASE */}
      <section
        id="home"
        className="hero hero--slider"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        aria-label="PS Three Wedding Stories Signature Celebrations"
      >
        {/* Background Alternating Slides (1 Image after 1 Video continuously) */}
        <div className="hero-slides" aria-live="polite">
          {heroMediaSlides.map((slide, idx) => (
            <HeroSlideMediaItem
              key={slide.id}
              slide={slide}
              isActive={idx === heroSlide}
              heroAudio={heroAudio}
            />
          ))}
        </div>

        <div className="hero-overlay" />

        {/* Floating Slide Navigation Arrows */}
        <button
          type="button"
          className="hero-nav-arrow hero-nav-arrow--prev"
          onClick={prevHeroSlide}
          aria-label="Previous celebration"
        >
          <svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button
          type="button"
          className="hero-nav-arrow hero-nav-arrow--next"
          onClick={nextHeroSlide}
          aria-label="Next celebration"
        >
          <svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" /></svg>
        </button>

        {/* Hero Headline */}
        <div className="hero-content">
          <h1 className="hero-animate hero-animate--one">
            Every Love Story <br />Deserves a Grand <em>Celebration.</em>
          </h1>
        </div>

        {/* Bottom Right: Slide Progress, Audio Toggle & Indicators */}
        <div className="hero-pagination">
          {currentHeroSlide.type === 'video' && (
            <button
              type="button"
              className={`hero-audio-btn ${heroAudio ? 'hero-audio-btn--active' : ''}`}
              onClick={() => setHeroAudio((prev) => !prev)}
              aria-label={heroAudio ? 'Mute film sound' : 'Unmute film sound'}
              title={heroAudio ? 'Mute sound' : 'Unmute film sound'}
            >
              {heroAudio ? (
                <svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              ) : (
                <svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
              )}
              <span>{heroAudio ? 'Sound On' : 'Unmute'}</span>
            </button>
          )}

          <div className="hero-dots">
            {heroMediaSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                className={`hero-dot hero-dot--${slide.type} ${idx === heroSlide ? 'hero-dot--active' : ''} ${heroPaused ? 'hero-dot--paused' : ''}`}
                onClick={() => setHeroSlide(idx)}
                aria-label={`Show ${slide.title} (${idx + 1} of ${heroMediaSlides.length} - ${slide.type})`}
                title={`${slide.type === 'video' ? '🎬 Film' : '📷 Photo'}: ${slide.title}`}
              >
                <span className="hero-dot-fill" />
              </button>
            ))}
          </div>

          <span className="hero-counter">
            <em>{String(heroSlide + 1).padStart(2, '0')}</em> / {String(heroMediaSlides.length).padStart(2, '0')}
          </span>
        </div>

        <a href="#about" className="scroll-cue" aria-label="Scroll to introduction">
          <span>Scroll</span>
          <i />
        </a>
      </section>

      {/* 03. VISUAL BRAND INTRODUCTION */}
      <section id="about" className="intro intro--redesign section">
        <div className="intro-collage scroll-reveal">
          <WeddingImage
            src="/image/WhatsApp%20Image%202026-12-23%20at%2010.46.26%20AM.jpeg"
            alt="Ananthu and Nidushi royal wedding celebration"
            className="intro-main"
          />
          <WeddingImage
            src="/image/WhatsApp%20Image%202026-12-23%20at%2010.46.27%20AM.jpeg"
            alt="Handcrafted bridal floral artistry and intricate embroidery"
            className="intro-detail"
          />
          <span>Celebrations with soul</span>
        </div>
        <div className="intro-copy scroll-reveal reveal-delay">
          <p className="eyebrow">About PSTHREE Wedding Stories</p>
          <h2>
            Where Beautiful Celebrations Become <em>Timeless Memories.</em>
          </h2>
          <p className="lead">
            PSTHREE Wedding Stories is a professional photography and videography studio specializing in weddings, engagements, baptisms, naming ceremonies, corporate and private events, and fashion shoots.
          </p>
          <p>
            With a skilled team, modern equipment, and a meticulous approach to every project, we deliver high-quality visuals with consistency and attention to detail. From planning to final delivery, we are committed to a seamless and reliable experience for every client.
          </p>
          <a className="text-link" href="#experiences">
            Discover our story <Arrow />
          </a>
        </div>
      </section>

      {/* CONTINUOUS TIMELESS MEMORIES HALF-CIRCLE MARQUEE */}
      <section className="memories-section" aria-label="Timeless Wedding Memories">
        <HalfCircleMemoriesMarquee
          memories={timelessMemories}
          onCardClick={(item) => {
            setFormData((prev) => ({
              ...prev,
              message: `I would like to enquire about a wedding celebration similar to "${item.alt}".`,
            }))
            setPlannerOpen(true)
          }}
        />
      </section>

      {/* CINEMATIC WEDDING FILMS & REELS SHOWCASE */}
      <section id="wedding-films" className="wedding-films section" aria-label="PS Three wedding films and celebration reels">
        <div className="films-heading scroll-reveal">
          <p className="eyebrow">Cinematic Wedding Films & Reels</p>
          <h2>
            Moments in Motion.<br /><em>Stories That Breathe.</em>
          </h2>
          <p className="films-lead">
            Experience the unfiltered energy, candid emotion, sacred rituals and timeless frames captured live across our signature weddings.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="films-filter-bar scroll-reveal">
          {videoCategories.map((category) => {
            const count = category === 'All'
              ? weddingVideos.length
              : weddingVideos.filter((v) => v.category === category).length
            return (
              <button
                key={category}
                type="button"
                className={`film-filter-btn ${videoFilter === category ? 'film-filter-btn--active' : ''}`}
                onClick={() => setVideoFilter(category)}
              >
                {category}
                <span className="film-filter-count">{count}</span>
              </button>
            )
          })}
        </div>

        {/* Spotlight Showcase Container matching wireframe */}
        <div className="films-spotlight-container">
          {/* 1. TOP LARGE FEATURED PLAYER CARD */}
          <div className="films-featured-stage scroll-reveal">
            <div className="featured-film-card">
              <div className="featured-film-video-wrap">
                <video
                  ref={featuredFilmRef}
                  key={currentFeaturedFilm.src}
                  src={currentFeaturedFilm.src}
                  poster={currentFeaturedFilm.poster}
                  autoPlay
                  loop
                  playsInline
                  muted={!featuredFilmAudio}
                  className="featured-film-video"
                />
                <div className="featured-film-overlay-gradient" />

                {/* Top Control Bar */}
                <div className="featured-film-topbar">
                  <div className="featured-film-quick-actions">
                    <button
                      type="button"
                      className="featured-action-btn"
                      onClick={toggleFeaturedFilmPlay}
                      aria-label={featuredFilmPlaying ? 'Pause video' : 'Play video'}
                    >
                      {featuredFilmPlaying ? (
                        <>
                          <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                          <span>Play</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className={`featured-action-btn ${featuredFilmAudio ? 'featured-action-btn--active' : ''}`}
                      onClick={() => setFeaturedFilmAudio(!featuredFilmAudio)}
                      aria-label={featuredFilmAudio ? 'Mute sound' : 'Unmute sound'}
                    >
                      {featuredFilmAudio ? (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                          <span>Sound On</span>
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
                          <span>Mute</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="featured-action-btn featured-action-btn--cinema"
                      onClick={() => setActiveVideo(currentFeaturedFilm)}
                      aria-label="Open fullscreen cinema theater"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                      <span>Cinema View</span>
                    </button>
                  </div>
                </div>

                {/* Bottom Information Scrim */}
                <div className="featured-film-info">
                  <div className="featured-film-meta">
                    <p className="featured-film-subtitle">{currentFeaturedFilm.subtitle}</p>
                    <h3 className="featured-film-title">{currentFeaturedFilm.title}</h3>
                    <p className="featured-film-desc">{currentFeaturedFilm.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. BOTTOM 4 VERTICAL CARDS ROW (WIREFRAME 4-CARD QUAD) */}
          <div className="films-quad-section scroll-reveal reveal-delay">
            <div className="films-quad-header">
              <div className="films-quad-title-wrap">
                <span className="films-quad-eyebrow">CHOOSE A WEDDING CELEBRATION</span>
                <h4 className="films-quad-heading">Tap Any Reel to Watch</h4>
              </div>

              {/* Carousel / Pagination Controls */}
              {totalReelPages > 1 && (
                <div className="films-quad-pagination">
                  <span className="films-page-count">
                    Showing {reelPage * 4 + 1}–{Math.min((reelPage + 1) * 4, filteredVideos.length)} of {filteredVideos.length}
                  </span>
                  <div className="films-page-arrows">
                    <button
                      type="button"
                      className="films-page-btn"
                      disabled={reelPage === 0}
                      onClick={() => setReelPage((p) => Math.max(0, p - 1))}
                      aria-label="Previous 4 celebration reels"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
                    </button>

                    <div className="films-page-dots">
                      {Array.from({ length: totalReelPages }).map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          className={`films-dot ${reelPage === i ? 'films-dot--active' : ''}`}
                          onClick={() => setReelPage(i)}
                          aria-label={`Go to reels page ${i + 1}`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      className="films-page-btn"
                      disabled={reelPage >= totalReelPages - 1}
                      onClick={() => setReelPage((p) => Math.min(totalReelPages - 1, p + 1))}
                      aria-label="Next 4 celebration reels"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="films-quad-grid">
              {pagedVideos.map((video) => (
                <VideoReelCard
                  key={video.id}
                  video={video}
                  isActive={video.id === currentFeaturedFilm.id}
                  onSelect={(selected) => handleSelectFeaturedFilm(selected)}
                  onOpenCinema={(selected) => setActiveVideo(selected)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BRAND FILM — BEHIND THE CELEBRATION */}
      <section className="brand-film section" aria-label="A PS Three wedding transformation">
        <div className="brand-film-copy scroll-reveal">
          <p className="eyebrow">Behind the celebration</p>
          <h2>
            The Beauty Is<br />in Every <em>Detail.</em>
          </h2>
          <p>
            From the quiet morning preparations to the final dance under the stars, watch real PS Three wedding stories unfold in motion.
          </p>

          {/* Film Selector Pills */}
          <div className="film-selector-bar">
            {featuredBrandFilms.map((film, index) => (
              <button
                key={film.title}
                type="button"
                className={`film-selector-pill ${brandFilmIndex === index ? 'film-selector-pill--active' : ''}`}
                onClick={() => {
                  setBrandFilmIndex(index)
                  setFilmPlaying(true)
                }}
              >
                {film.tag}
              </button>
            ))}
          </div>

          <span className="film-signature">{featuredBrandFilms[brandFilmIndex].description}</span>
        </div>

        <div className="brand-film-visual scroll-reveal reveal-delay">
          <div className="film-frame">
            <video
              ref={filmRef}
              key={featuredBrandFilms[brandFilmIndex].src}
              src={featuredBrandFilms[brandFilmIndex].src}
              poster={featuredBrandFilms[brandFilmIndex].poster}
              autoPlay
              muted={!brandFilmAudio}
              loop
              playsInline
              preload="metadata"
              aria-label={featuredBrandFilms[brandFilmIndex].title}
            />
            <div className="film-controls-group">
              <button
                className="film-control-btn"
                type="button"
                onClick={toggleFilm}
                aria-label={filmPlaying ? 'Pause wedding film' : 'Play wedding film'}
              >
                {filmPlaying ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7v10M15 7v10" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 7 8 5-8 5Z" /></svg>
                )}
                <span>{filmPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                className="film-control-btn"
                type="button"
                onClick={() => setBrandFilmAudio((prev) => !prev)}
                aria-label={brandFilmAudio ? 'Mute sound' : 'Unmute sound'}
              >
                {brandFilmAudio ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>
                )}
                <span>{brandFilmAudio ? 'Sound On' : 'Unmute'}</span>
              </button>

              <button
                className="film-control-btn"
                type="button"
                onClick={() => {
                  const targetVideo = weddingVideos.find((v) => v.id === featuredBrandFilms[brandFilmIndex].fullVideoId) || weddingVideos[0]
                  setActiveVideo(targetVideo)
                }}
                aria-label="Watch in Cinema Theater"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
                <span>Cinema</span>
              </button>
            </div>
          </div>
          <div className="film-accent">
            <WeddingImage
              src="/image/WhatsApp%20Image%202026-12-23%20at%2010.46.29%20AM.jpeg"
              alt="Bespoke waterfront floral canopy, royal couple and traditional brass deepams"
            />
          </div>
          <span className="film-number">{featuredBrandFilms[brandFilmIndex].number}</span>
        </div>
      </section>

      {/* 04. THE ART OF WEDDING PHOTOGRAPHY */}
      <section id="experiences" className="experiences experiences--editorial section">
        <div className="section-heading section-heading--split scroll-reveal">
          <div>
            <p className="eyebrow">The art of wedding photography</p>
            <h2>
              Frames Beyond<br /><em>Expectations.</em>
            </h2>
          </div>
          <p>
            From the quiet anticipation of getting ready to the energy of the final dance, we capture weddings that are seen, felt and remembered.
          </p>
        </div>
        <div className="editorial-experiences">
          {experiences.map((experience) => (
            <article className="editorial-experience scroll-reveal" key={experience.title}>
              <a href="#contact" onClick={(e) => { e.preventDefault(); setPlannerOpen(true); }}>
                <div className="editorial-experience-image">
                  <WeddingImage id={experience.id} alt={experience.alt} />
                  <span>{experience.number}</span>
                  <div className="experience-hover">
                    <p>{experience.text}</p>
                    <Arrow diagonal />
                  </div>
                </div>
                <h3>{experience.title}</h3>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* 05. SIGNATURE WEDDING PORTFOLIO */}
      <section id="our-stories" className="portfolio section">
        <div className="portfolio-heading scroll-reveal">
          <p className="eyebrow">The signature portfolio</p>
          <h2>
            Real Celebrations.<br /><em>Extraordinary Stories.</em>
          </h2>
          <p>
            A glimpse into the worlds we have imagined—rich with ritual, beauty, joy and unforgettable detail.
          </p>
        </div>
        <div className="portfolio-grid">
          {portfolio.map((story, index) => (
            <article
              className={`portfolio-item ${story.shape} scroll-reveal`}
              key={`${story.id}-${index}`}
            >
              <div
                onClick={() => setActiveStory(story)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveStory(story)}
              >
                <div className="portfolio-image">
                  <WeddingImage id={story.id} alt={story.alt} />
                </div>
              </div>
            </article>
          ))}
        </div>
        <button
          type="button"
          className="portfolio-link"
          onClick={() => setPlannerOpen(true)}
        >
          View all celebrations <Arrow />
        </button>
      </section>

      {/* 06. GRAND WEDDING MOMENTS */}
      <section className="grand-moment">
        <WeddingImage
          id="04.jpg.jpeg"
          alt="Panoramic lakefront mandap with mirrored reflection runway"
        />
        <div className="grand-moment-overlay" />
        <div className="grand-moment-copy scroll-reveal">
          <p className="eyebrow">The grand moment</p>
          <h2>
            Designed to Take<br />Your Breath <em>Away.</em>
          </h2>
          <p>
            From the quietest glances to the grandest celebrations, every photograph is thoughtfully composed.
          </p>
        </div>
      </section>

      {/* 07. DESTINATION WEDDINGS */}
      <section id="destinations" className="destination-gallery section">
        <div className="section-heading section-heading--split scroll-reveal">
          <div>
            <p className="eyebrow">Destination weddings</p>
            <h2>
              Extraordinary Celebrations.<br />Beautiful <em>Destinations.</em>
            </h2>
          </div>
          <p>
            Palaces, coastlines and places beyond imagination—each destination becomes a timeless backdrop for your story.
          </p>
        </div>
        <div className="destination-mosaic">
          {destinations.map((destination, index) => (
            <div
              className={`destination-card destination-card--${index + 1} scroll-reveal`}
              onClick={() => setActiveStory({ id: destination.id, title: 'Wedding Photography', alt: 'PS Three Wedding Stories' })}
              key={destination.id}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setActiveStory({ id: destination.id, title: 'Wedding Photography', alt: 'PS Three Wedding Stories' })
                }
              }}
            >
              <WeddingImage id={destination.id} alt="PS Three Wedding Stories photography" />
            </div>
          ))}
        </div>
      </section>

      {/* 08. OUR APPROACH */}
      <section className="process process--redesign section">
        <div className="section-heading scroll-reveal">
          <p className="eyebrow">Our approach</p>
          <h2>
            Your Vision.<br /><em>Our Passion.</em>
          </h2>
        </div>
        <div className="process-grid">
          {process.map(([number, title, text]) => (
            <article className="process-step scroll-reveal" key={number}>
              <span>{number}</span>
              <div className="process-line" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 09. FINAL CINEMATIC CTA */}
      <section id="contact" className="contact-cta contact-cta--redesign">
        <WeddingImage
          id="05.jpg.jpeg"
          alt="Atmospheric evening wedding celebration glowing under ambient lighting"
        />
        <div className="contact-overlay" />
        <div className="contact-content scroll-reveal">
          <p className="eyebrow">Your story begins here</p>
          <h2>
            Let’s Create Something<br /><em>Extraordinary.</em>
          </h2>
          <p>
            Your forever story deserves a celebration unlike any other.
          </p>
          <button
            type="button"
            className="button button--light"
            onClick={() => setPlannerOpen(true)}
          >
            Start planning your wedding
          </button>
          <div className="quick-contact">
            <a href="https://wa.me/917306152083?text=Hello%20PS%20Three%20Wedding%20Stories%2C%20I%20would%20like%20to%20enquire%20about%20planning%20our%20wedding." target="_blank" rel="noreferrer">
              Connect on WhatsApp
            </a>
            <span />
            <a href="https://instagram.com/psthree.weddings" target="_blank" rel="noreferrer">
              @psthree.weddings
            </a>
          </div>
        </div>
      </section>

      {/* 10. PREMIUM FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="brand" aria-label="PS Three Wedding Stories">
              <img
                src="/image/ps-three-logo.png"
                alt="PS Three Wedding Stories"
                className="brand-logo brand-logo--footer"
              />
            </a>
            <p>
              Preserving moments that last forever through candid photography, cinematic wedding films and timeless storytelling.
            </p>
          </div>
          <div className="footer-column">
            <p className="footer-label">Explore</p>
            <a href="#about">Our philosophy</a>
            <a href="#wedding-films">Films & reels</a>
            <a href="#experiences">Photography</a>
            <a href="#our-stories">Gallery</a>
            <a href="#destinations">Destinations</a>
          </div>
          <div className="footer-column">
            <p className="footer-label">Services</p>
            <a href="#experiences">Weddings & engagements</a>
            <a href="#experiences">Baptisms & naming ceremonies</a>
            <a href="#experiences">Corporate & private events</a>
            <a href="#experiences">Fashion shoots</a>
          </div>
          <div className="footer-column footer-contact">
            <p className="footer-label">Enquiries</p>
            <a href="mailto:hello@psthreeweddings.example">hello@psthreeweddings.example</a>
            <a href="tel:+917306152083">Call · +91 73061 52083</a>
            <a href="https://wa.me/917306152083?text=Hello%20PS%20Three%20Wedding%20Stories%2C%20I%20would%20like%20to%20enquire%20about%20planning%20our%20wedding." target="_blank" rel="noreferrer">
              WhatsApp · +91 73061 52083
            </a>
            <p>Kerala, India · Worldwide</p>
            <a className="social" href="https://instagram.com/psthree.weddings" target="_blank" rel="noreferrer">
              <InstagramIcon /> @psthree.weddings
            </a>
          </div>
        </div>
        <div className="footer-wordmark">PSTHREE</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PS Three Wedding Stories</span>
          <span>Creating moments that last forever.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {/* INTERACTIVE LIGHTBOX MODAL */}
      {activeStory && (
        <div className="lightbox-backdrop" onClick={() => setActiveStory(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              type="button"
              onClick={() => setActiveStory(null)}
              aria-label="Close modal"
            >
              Close ✕
            </button>
            <div className="lightbox-image-wrapper">
              <WeddingImage id={activeStory.id} alt={activeStory.alt} />
            </div>
            <div className="lightbox-caption">
              <div>
                <span>PS Three Wedding Stories</span>
                <h4>{activeStory.title}</h4>
              </div>
              <button
                className="button button--light"
                type="button"
                onClick={() => {
                  setActiveStory(null)
                  setFormData((prev) => ({ ...prev, message: `Inquiring about ${activeStory.title}` }))
                  setPlannerOpen(true)
                }}
              >
                Enquire about this shoot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CINEMATIC THEATER VIDEO MODAL */}
      {activeVideo && (
        <CinemaModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
          onNavigate={(direction) => {
            const idx = weddingVideos.findIndex((v) => v.id === activeVideo.id)
            const nextIdx = (idx + direction + weddingVideos.length) % weddingVideos.length
            setActiveVideo(weddingVideos[nextIdx])
          }}
          onEnquire={(video) => {
            const videoTitle = video.title
            const videoSub = video.subtitle
            setActiveVideo(null)
            setFormData((prev) => ({
              ...prev,
              service: video.category === 'Rituals & Traditions' ? 'Destination Weddings' : 'Luxury Wedding Celebrations',
              message: `I would like to enquire about styling similar to "${videoTitle}" (${videoSub}).`,
            }))
            setPlannerOpen(true)
          }}
        />
      )}

      {/* INTERACTIVE WEDDING CONSULTATION PLANNER MODAL */}
      {plannerOpen && (
        <div className="modal-backdrop" onClick={() => setPlannerOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              type="button"
              onClick={() => setPlannerOpen(false)}
              aria-label="Close form"
            >
              Close ✕
            </button>
            <p className="eyebrow" style={{ marginBottom: '10px' }}>PS Three Wedding Stories</p>
            <h3>Book Your Wedding Shoot</h3>
            <p>
              Tell us about your wedding. Our photographers and filmmakers will curate a bespoke coverage plan for your special day.
            </p>

            {plannerSubmitted ? (
              <div className="modal-success">
                <h4>Thank You</h4>
                <p>Your details have been recorded and WhatsApp has been initiated. Our photography & film team will be in touch shortly.</p>
                <button
                  type="button"
                  className="button button--dark"
                  onClick={() => {
                    setPlannerSubmitted(false)
                    setPlannerOpen(false)
                  }}
                >
                  Return to Website
                </button>
              </div>
            ) : (
              <form className="modal-form" onSubmit={handlePlannerSubmit}>
                <div className="form-group">
                  <label htmlFor="names">Couple’s Names / Family</label>
                  <input
                    id="names"
                    required
                    placeholder="e.g. Ananya & Arjun"
                    value={formData.names}
                    onChange={(e) => setFormData({ ...formData, names: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp</label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="+91 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="service">Celebration Type</label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option>Weddings & Engagements</option>
                      <option>Baptisms & Naming Ceremonies</option>
                      <option>Corporate & Private Events</option>
                      <option>Fashion Shoots</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="destination">Preferred Destination</label>
                    <select
                      id="destination"
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    >
                      <option>Kerala</option>
                      <option>Goa</option>
                      <option>Rajasthan</option>
                      <option>Udaipur</option>
                      <option>International Destinations</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="guests">Estimated Guest Count</label>
                    <select
                      id="guests"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    >
                      <option>Under 150 (Intimate)</option>
                      <option>150 - 300 guests</option>
                      <option>300 - 600 guests</option>
                      <option>600 - 1,200 guests</option>
                      <option>1,200+ guests (Grand Scale)</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="date">Anticipated Date / Month</label>
                    <input
                      id="date"
                      type="text"
                      placeholder="e.g. December 2026"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Vision & Notes</label>
                  <textarea
                    id="message"
                    rows={3}
                    placeholder="Tell us about the atmosphere, mandap styling, or special preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="button button--dark">
                  Connect & Send Enquiry <Arrow />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
