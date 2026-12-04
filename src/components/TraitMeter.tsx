import type { TraitLevel } from '../types/breed'

interface TraitMeterProps {
  label: string
  value: TraitLevel
  compact?: boolean
  tone?: 'terracotta' | 'sage' | 'ink'
}

const TONE_MAP = {
  terracotta: 'bg-[#B85233]',
  sage: 'bg-[#4B6B58]',
  ink: 'bg-[#3D352E]',
}

export function TraitMeter({
  label,
  value,
  compact = false,
  tone = 'terracotta',
}: TraitMeterProps) {
  return (
    <div className={compact ? 'flex items-center justify-between gap-2' : 'space-y-1.5'}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[#5A5148]">{label}</span>
        {!compact && <span className="font-semibold text-[#1F1B18]">{value}/5</span>}
      </div>
      <div
        className={`flex gap-1 ${compact ? 'w-20' : 'w-full'}`}
        aria-label={`${label}: ${value} out of 5`}
      >
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              step <= value ? TONE_MAP[tone] : 'bg-[#E7DFD3]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
