import { useMemo, useRef, useState } from 'react'
import './App.css'

const TABS = [
  { key: 'about', label: 'About Me' },
  { key: 'experiences', label: 'Experiences' },
  { key: 'recommended', label: 'Recommended' },
]

function TabbedCard() {
  const [active, setActive] = useState('about')

  const contentByKey = useMemo(
    () => ({
      about:
        "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM.",
      experiences:
        'Account Executive at Salesforce (3 yrs). Previously at Acme Corp (4 yrs) leading mid‑market deals across SaaS and integrations. Comfort with discovery, ROI storytelling, and multi‑threading complex opportunities.',
      recommended:
        'Clients often recommend me for responsiveness and clarity. I like to keep stakeholders aligned, surface risks early, and make pricing and implementation trade‑offs transparent.',
    }),
    [],
  )

  return (
    <div className="card-root">
      <div className="tab-bar" role="tablist" aria-label="Profile tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={active === t.key}
            className={active === t.key ? 'tab active' : 'tab'}
            onClick={() => setActive(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="card-surface">
        <div className="card-content scrollable" role="region" aria-live="polite">
          {contentByKey[active]}
        </div>
      </div>
    </div>
  )
}

function GalleryCard() {
  const [images, setImages] = useState(() =>
    Array.from({ length: 6 }).map((_, i) => `https://picsum.photos/seed/sf-${i}/480/320`),
  )
  const scrollerRef = useRef(null)
  const fileRef = useRef(null)

  function onAddClick() {
    fileRef.current?.click()
  }

  function onFilesChosen(e) {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    const next = files.map((f) => URL.createObjectURL(f))
    setImages((prev) => [...prev, ...next])
    e.target.value = ''
  }

  function scrollBy(dx) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dx, behavior: 'smooth' })
  }

  return (
    <div className="gallery-root">
      <div className="gallery-header">
        <div className="gallery-title">Gallery</div>
        <div className="spacer" />
        <button className="add-btn" onClick={onAddClick}>+ Add Image</button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={onFilesChosen}
        />
        <button className="icon-btn" aria-label="previous" onClick={() => scrollBy(-320)}>
          ◀
        </button>
        <button className="icon-btn" aria-label="next" onClick={() => scrollBy(320)}>
          ▶
        </button>
      </div>

      <div className="gallery-surface">
        <div className="thumbs" ref={scrollerRef}>
          {images.map((src, idx) => (
            <img key={idx} src={src} alt={`Gallery ${idx + 1}`} className="thumb" />
          ))}
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="layout">
      <div className="left-blank" />
      <div className="right-widgets">
        <TabbedCard />
        <GalleryCard />
      </div>
    </div>
  )
}

export default App
