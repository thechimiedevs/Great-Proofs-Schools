type IconProps = { size?: number; stroke?: string; strokeWidth?: number }

function Stroke({
  size = 22,
  stroke = 'currentColor',
  strokeWidth = 2.4,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      {children}
    </svg>
  )
}

export const ArrowRight = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Stroke>
)
export const ChevronLeft = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M15 18l-6-6 6-6" />
  </Stroke>
)
export const Check = (p: IconProps) => (
  <Stroke size={20} {...p}>
    <path d="M5 13l4 4L19 7" />
  </Stroke>
)
export const Bulb = (p: IconProps) => (
  <Stroke size={24} strokeWidth={2.2} {...p}>
    <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3z" />
  </Stroke>
)
export const Backspace = (p: IconProps) => (
  <Stroke size={24} strokeWidth={2} {...p}>
    <path d="M21 5H9l-6 7 6 7h12z" />
    <path d="M17 9l-6 6M11 9l6 6" />
  </Stroke>
)
export const Send = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 12l16-8-6 16-2.5-6.5z" />
  </Stroke>
)
export const Lock = (p: IconProps) => (
  <Stroke size={18} strokeWidth={2.2} {...p}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Stroke>
)

/** The three-dot mark on the Welcome "Get started" button. */
export const Dots = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <circle cx="9" cy="3" r="2" fill="currentColor" />
    <circle cx="14" cy="10" r="2" fill="currentColor" />
    <circle cx="6" cy="14" r="2" fill="currentColor" />
  </svg>
)
