'use client'
import { useState } from 'react'

export default function AIOverlay({ image }: { image: string }) {
  const [opacity, setOpacity] = useState(50)
  
  return (
    <>
      <div className="absolute inset-0 z-40 pointer-events-none flex items-center justify-center">
        <img
          src={image}
          alt="AI suggestion"
          className="max-w-full max-h-full object-contain"
          style={{ opacity: opacity / 100 }}
        />
      </div>
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-50 bg-white rounded-lg shadow-lg p-4">
        <label className="flex items-center gap-3">
          <span className="text-sm font-medium">Opacity:</span>
          <input
            type="range"
            min="0"
            max="100"
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-32"
          />
          <span className="text-sm">{opacity}%</span>
        </label>
      </div>
    </>
  )
}
