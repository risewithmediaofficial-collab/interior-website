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
        src="/thenral-logo.webp"
        alt="Thenral uPVC Doors and Windows"
        width={872}
        height={1017}
        className={
          isDark
            ? 'h-20 w-auto object-contain'
            : 'h-20 w-auto object-contain mix-blend-multiply sm:h-24'
        }
        decoding="async"
      />
    </div>
  )
}
