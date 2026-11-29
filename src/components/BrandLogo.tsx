interface BrandLogoProps {
    showWordmark?: boolean
    size?: 'md' | 'lg'
}

export function BrandLogo({ showWordmark = false, size = 'md' }: BrandLogoProps) {
    const iconDimensions = size === 'lg' ? 'w-7 h-7' : 'w-6 h-6'

    return (
        <div className="inline-flex items-center gap-2.5 shrink-0 select-none">
            <svg
                viewBox="0 0 28 28"
                fill="none"
                className={`${iconDimensions} shrink-0`}
                aria-hidden="true"
            >
                <path
                    d="M14 3.5C8.20101 3.5 3.5 8.20101 3.5 14C3.5 19.799 8.20101 24.5 14 24.5C19.799 24.5 24.5 19.799 24.5 14"
                    stroke="#A3E635"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                />
                <circle cx="21.5" cy="6.5" r="2.5" fill="#A3E635" />
            </svg>

            {showWordmark && (
                <span className="text-xl font-bold tracking-tight text-white leading-none">
          ritmo
        </span>
            )}
        </div>
    )
}