/** Small atom with orbiting comets, used as a Suspense fallback. */
export function CometOrbitAtom({ size = 40 }: { size?: number }) {
  return (
    <div
      aria-hidden
      className="relative"
      style={{ width: size, height: size }}
    >
      <div className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-2 shadow-glow-violet" />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute inset-0 animate-spin"
          style={{ animationDuration: `${2 + i * 0.7}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}
        >
          <div
            className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full bg-violet-3"
            style={{ transform: `translateY(-${size / 2 - 2}px)` }}
          />
        </div>
      ))}
    </div>
  )
}