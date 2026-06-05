import clsx from 'clsx'

const PRIORITY_STYLES = {
  urgent: 'priority-urgent',
  high:   'priority-high',
  medium: 'priority-medium',
  low:    'priority-low',
}

const ROLE_STYLES = {
  coach:           'role-coach',
  assistant_coach: 'role-coach',
  captain:         'role-captain',
  player:          'role-player',
  manager:         'role-manager',
}

const ROLE_LABELS = {
  coach:           'Coach',
  assistant_coach: 'Asst. Coach',
  captain:         'Captain',
  player:          'Player',
  manager:         'Manager',
}

const TYPE_STYLES = {
  practice: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  match:    'bg-red-500/20 text-red-400 border border-red-500/30',
}

export function PriorityBadge({ priority }) {
  return (
    <span className={clsx('badge', PRIORITY_STYLES[priority])}>
      {priority === 'urgent' && '🔴'}
      {priority === 'high'   && '🟠'}
      {priority === 'medium' && '🟡'}
      {priority === 'low'    && '🟢'}
      <span className="capitalize">{priority}</span>
    </span>
  )
}

export function RoleBadge({ role }) {
  return (
    <span className={clsx('badge', ROLE_STYLES[role])}>
      {ROLE_LABELS[role] ?? role}
    </span>
  )
}

export function TypeBadge({ type }) {
  return (
    <span className={clsx('badge', TYPE_STYLES[type])}>
      {type === 'practice' ? '🏀 Practice' : '⚡ Match'}
    </span>
  )
}

export function CategoryBadge({ category }) {
  const map = {
    shooting:    'bg-orange-500/20 text-orange-400',
    defense:     'bg-blue-500/20 text-blue-400',
    conditioning:'bg-red-500/20 text-red-400',
    nutrition:   'bg-green-500/20 text-green-400',
    recovery:    'bg-teal-500/20 text-teal-400',
    teamplay:    'bg-purple-500/20 text-purple-400',
  }
  return (
    <span className={clsx('badge border border-transparent capitalize', map[category] ?? 'bg-dark-600 text-dark-300')}>
      {category}
    </span>
  )
}
