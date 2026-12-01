import { useState } from 'react'

/** 3D flip card. Flips on hover (desktop) / tap (touch). */
export function FlipCard({
  front,
  back,
  className = '',
}: {
  front: React.ReactNode
  back: React.ReactNode
  className?: string
}) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      className={`group [perspective:1000px] ${className}`}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((v) => !v)}
    >
      <div
        className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        <div className="absolute inset-0 [backface-visibility:hidden]">{front}</div>
        <div
          className="absolute inset-0 [backface-visibility:hidden]"
          style={{ transform: 'rotateY(180deg)' }}
        >
          {back}
        </div>
      </div>
    </div>
  )
}