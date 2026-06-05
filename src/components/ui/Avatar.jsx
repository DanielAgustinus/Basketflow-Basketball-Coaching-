import clsx from 'clsx'

const COLOR_MAP = {
  purple: 'bg-purple-500/30 text-purple-300 border-purple-500/40',
  orange: 'bg-orange-500/30 text-orange-300 border-orange-500/40',
  blue:   'bg-blue-500/30 text-blue-300 border-blue-500/40',
  green:  'bg-green-500/30 text-green-300 border-green-500/40',
  red:    'bg-red-500/30 text-red-300 border-red-500/40',
}

const SIZE_MAP = {
  sm:  'w-7 h-7 text-xs',
  md:  'w-9 h-9 text-sm',
  lg:  'w-11 h-11 text-base',
  xl:  'w-14 h-14 text-lg',
  '2xl': 'w-20 h-20 text-2xl',
}

export default function Avatar({ initials, color = 'blue', size = 'md', className }) {
  return (
    <div className={clsx(
      'rounded-full border flex items-center justify-center font-bold flex-shrink-0 select-none',
      COLOR_MAP[color] ?? COLOR_MAP.blue,
      SIZE_MAP[size] ?? SIZE_MAP.md,
      className
    )}>
      {initials}
    </div>
  )
}
