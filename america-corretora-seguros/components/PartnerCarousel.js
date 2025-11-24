import Image from 'next/image'
import React from 'react'

// Simple static carousel-like component (no dependency)
const partners = [
  '/partners/bradesco.svg',
  '/partners/porto.svg',
  '/partners/tokio.svg',
  '/partners/hdi.svg',
  '/partners/allianz.svg',
  '/partners/mapfre.svg'
]

export default function PartnerCarousel() {
  return (
    <div className="flex gap-6 items-center overflow-x-auto py-3">
      {partners.map((p, i) => (
        <div key={i} className="flex-shrink-0 w-32 h-16 bg-white rounded-md flex items-center justify-center shadow">
          <Image src={p} alt="partner" width={120} height={48} />
        </div>
      ))}
    </div>
  )
}
