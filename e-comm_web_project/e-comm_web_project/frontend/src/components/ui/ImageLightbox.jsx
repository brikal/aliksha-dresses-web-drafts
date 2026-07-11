import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react'

export default function ImageLightbox({ images = [], activeIndex = 0, onClose, productName }) {
  const [currentIndex, setCurrentIndex] = useState(activeIndex)
  const [scale, setScale] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const dragStart = useRef({ x: 0, y: 0 })

  const currentImage = images[currentIndex]?.image || '/placeholder-product.jpg'

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex])

  const handleNext = () => {
    resetZoom()
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const handlePrev = () => {
    resetZoom()
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const zoomIn = () => {
    setScale((s) => Math.min(s + 0.5, 4))
  }

  const zoomOut = () => {
    setScale((s) => {
      const nextScale = Math.max(s - 0.5, 1)
      if (nextScale === 1) {
        setPosition({ x: 0, y: 0 })
      }
      return nextScale
    })
  }

  const resetZoom = () => {
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  const dragged = useRef(false)

  // Mouse Drag / Pan Logic
  const handleMouseDown = (e) => {
    dragged.current = false
    if (scale === 1) return
    setIsDragging(true)
    dragStart.current = { x: e.clientX - position.x, y: e.clientY - position.y }
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    dragged.current = true
    setPosition({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleImageClick = (e) => {
    if (dragged.current) return
    if (scale === 1) {
      setScale(2.5)
      // Focus zoom on clicked point
      const rect = e.currentTarget.getBoundingClientRect()
      const clickX = e.clientX - rect.left - rect.width / 2
      const clickY = e.clientY - rect.top - rect.height / 2
      setPosition({ x: -clickX * 1.5, y: -clickY * 1.5 })
    } else {
      resetZoom()
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex flex-col justify-between bg-navy/95 backdrop-blur-md text-white select-none"
        onMouseUp={handleMouseUp}
      >
        {/* Top Header / Actions */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/20">
          <div className="flex flex-col">
            <h2 className="font-display text-lg tracking-wide text-white font-medium">{productName}</h2>
            <p className="font-body text-xs text-white/50">
              Image {currentIndex + 1} of {images.length}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={zoomIn}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 transition-colors cursor-pointer"
              title="Zoom In"
              aria-label="Zoom in"
            >
              <ZoomIn size={18} />
            </button>
            <button
              onClick={zoomOut}
              disabled={scale === 1}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              title="Zoom Out"
              aria-label="Zoom out"
            >
              <ZoomOut size={18} />
            </button>
            <button
              onClick={resetZoom}
              disabled={scale === 1 && position.x === 0 && position.y === 0}
              className="p-2.5 rounded-full bg-white/5 hover:bg-white/15 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
              title="Reset Zoom"
              aria-label="Reset zoom"
            >
              <RotateCcw size={18} />
            </button>

            <span className="w-px h-6 bg-white/15 mx-2" />

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-teal text-white hover:bg-teal-dark transition-colors cursor-pointer"
              title="Close"
              aria-label="Close lightbox"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Main Viewing Area */}
        <div className="relative flex-1 flex items-center justify-center overflow-hidden px-4 md:px-12">
          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 z-10 p-3 rounded-full bg-white/5 hover:bg-white/15 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 z-10 p-3 rounded-full bg-white/5 hover:bg-white/15 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Interactive Image Container */}
          <div
            className={`w-full max-w-3xl aspect-[4/5] md:h-[65vh] flex items-center justify-center overflow-hidden rounded-lg shadow-2xl relative select-none ${
              scale > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
            }`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseUp}
            onClick={handleImageClick}
          >
            <motion.img
              src={currentImage}
              alt={productName}
              draggable={false}
              className="w-full h-full object-contain pointer-events-none rounded"
              animate={{
                scale: scale,
                x: position.x,
                y: position.y,
                opacity: 1,
              }}
              transition={isDragging ? { type: 'tween', duration: 0 } : { type: 'tween', duration: 0.25, ease: 'easeOut' }}
              initial={{ scale: 0.9, opacity: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              key={currentIndex}
            />
          </div>
        </div>

        {/* Bottom Thumbnails */}
        <footer className="w-full py-6 bg-black/30 border-t border-white/10 flex flex-col items-center gap-3">
          <p className="font-body text-xs text-white/40 tracking-wider uppercase">Gallery</p>
          <div className="flex gap-3 max-w-[90vw] overflow-x-auto px-4 pb-1">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => {
                  resetZoom()
                  setCurrentIndex(i)
                }}
                className={`w-14 h-16 rounded overflow-hidden border-2 shrink-0 cursor-pointer transition-all duration-300 ${
                  currentIndex === i
                    ? 'border-teal shadow-[0_0_12px_rgba(225,29,72,0.4)] scale-105'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                <img src={img.image} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </footer>
      </motion.div>
    </AnimatePresence>
  )
}
