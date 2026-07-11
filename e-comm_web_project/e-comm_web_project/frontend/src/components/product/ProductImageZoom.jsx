import { useState } from 'react'
import { ZoomIn } from 'lucide-react'
import ImageLightbox from '../ui/ImageLightbox'

export default function ProductImageZoom({ images = [], selectedImage = 0, onSelectImage, productName }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const currentImage = images[selectedImage]?.image || '/placeholder-product.jpg'

  return (
    <div className="w-full">
      {/* Main image container */}
      <div 
        className="relative aspect-[4/5] rounded-xl overflow-hidden bg-off-white mb-4 border border-border cursor-zoom-in group select-none shadow-sm hover:shadow-md transition-shadow duration-300"
        onClick={() => setLightboxOpen(true)}
      >
        <img
          src={currentImage}
          alt={productName}
          className="w-full h-full object-cover pointer-events-none transition-transform duration-500 group-hover:scale-[1.02]"
        />

        {/* Hover Hint Overlay */}
        <div className="absolute bottom-4 right-4 bg-navy/85 backdrop-blur-md text-white p-2.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-center justify-center">
          <ZoomIn size={18} />
        </div>

        {/* Click Instructions Hint */}
        <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm text-navy text-[11px] font-body font-medium px-2.5 py-1 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none tracking-wide">
          Click to zoom & expand gallery
        </div>
      </div>

      {/* Thumbnails strip */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-border">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => onSelectImage(i)}
              className={`w-16 h-20 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer transition-all duration-300 hover:shadow-md ${
                selectedImage === i 
                  ? 'border-teal shadow-[0_0_12px_rgba(225,29,72,0.2)] scale-[1.03]' 
                  : 'border-border hover:border-teal/50'
              }`}
            >
              <img src={img.image} alt={`${productName} thumbnail ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Full-screen Lightbox */}
      {lightboxOpen && (
        <ImageLightbox
          images={images}
          activeIndex={selectedImage}
          onClose={() => setLightboxOpen(false)}
          productName={productName}
        />
      )}
    </div>
  )
}
