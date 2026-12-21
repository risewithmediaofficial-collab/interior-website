export default function ThenralLogo({ variant = 'light', className = '' }) {
  const isDark = variant === 'dark'

  return (
    <div
      className={
        isDark
          ? `inline-flex items-center rounded-xl bg-white px-4 py-2.5 ${className}`
          : `inline-flex items-center ${className}`
      }
    >
      <img
        src="/Logo.png"
        alt="Thenral uPVC Doors and Windows — Built with Science, Built for Future"
        className={isDark ? 'h-14 w-auto object-contain' : 'h-14 w-auto object-contain sm:h-16'}
        decoding="async"
      />
    </div>
  )
}
