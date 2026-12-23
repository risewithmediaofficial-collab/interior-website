export default function ThenralLogo({ variant = 'light', className = '' }) {
  const isDark = variant === 'dark'

  return (
    <div
      className={
        isDark
          ? `inline-flex items-center rounded-xl bg-white px-3 py-2 ${className}`
          : `inline-flex items-center ${className}`
      }
    >
      <img
        src="/thenral%20logo.jpeg"
        alt="Thenral uPVC Doors and Windows"
        className={
          isDark
            ? 'h-16 w-auto object-contain'
            : 'h-16 w-auto object-contain mix-blend-multiply sm:h-[72px]'
        }
        decoding="async"
      />
    </div>
  )
}
