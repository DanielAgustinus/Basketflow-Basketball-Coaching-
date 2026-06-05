import { useState } from 'react'
import { useStore } from '../store/useStore'
import { Users, UserPlus, Copy, Check, Mail, Phone, Search } from 'lucide-react'
import { RoleBadge } from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import Modal from '../components/ui/Modal'
import clsx from 'clsx'

const POSITIONS = ['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center']

function PlayerModal({ player, open, onClose }) {
  if (!player) return null
  return (
    <Modal open={open} onClose={onClose} title="Player Profile">
      <div className="space-y-5">
        <div className="flex items-center gap-5">
          <Avatar initials={player.avatar} color={player.color} size="2xl" />
          <div>
            <h3 className="text-white font-bold text-xl">{player.name}</h3>
            <p className="text-dark-300 text-sm mt-0.5">{player.position}</p>
            <div className="flex gap-2 mt-2">
              <RoleBadge role={player.role} />
              {player.number && <span className="badge bg-dark-600 text-dark-200 border border-dark-500">#{player.number}</span>}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Attendance', value: `${player.attendance}%`, color: player.attendance >= 90 ? 'text-green-400' : 'text-yellow-400' },
            { label: 'Tasks Done', value: player.tasksCompleted, color: 'text-orange-400' },
            { label: 'Season', value: '2026', color: 'text-blue-400' },
          ].map(s => (
            <div key={s.label} className="bg-dark-900 rounded-xl p-3 text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-dark-400 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        <div>
          <p className="text-dark-400 text-xs mb-2">Skill Overview</p>
          {[
            { label: 'Shooting', value: 72 },
            { label: 'Defense', value: 80 },
            { label: 'Dribbling', value: 85 },
            { label: 'Conditioning', value: 78 },
          ].map(s => (
            <div key={s.label} className="flex items-center gap-3 mb-2">
              <span className="text-dark-300 text-xs w-24">{s.label}</span>
              <div className="flex-1 progress-bar">
                <div className="progress-fill" style={{ width: `${s.value}%` }} />
              </div>
              <span className="text-dark-400 text-xs w-8 text-right">{s.value}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <p className="text-dark-400 text-xs">Joined</p>
          <p className="text-dark-300 text-sm">{player.joinDate}</p>
        </div>
      </div>
    </Modal>
  )
}

export default function TeamPage() {
  const { teamMembers } = useStore()
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterPos, setFilterPos] = useState('all')
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [inviteCopied, setInviteCopied] = useState(false)
  const [inviteOpen, setInviteOpen] = useState(false)
  const INVITE_CODE = 'GARUDA-2026-X9K'
  const INVITE_LINK = `https://basketflow.id/join/${INVITE_CODE}`

  const filtered = teamMembers.filter(m => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false
    if (filterRole !== 'all' && m.role !== filterRole) return false
    if (filterPos !== 'all' && m.position !== filterPos) return false
    return true
  })

  const copyLink = () => {
    navigator.clipboard.writeText(INVITE_LINK).catch(() => {})
    setInviteCopied(true)
    setTimeout(() => setInviteCopied(false), 2000)
  }

  const roleGroups = ['coach', 'assistant_coach', 'captain', 'player', 'manager']
  const stats = {
    total: teamMembers.length,
    players: teamMembers.filter(m => m.role === 'player').length,
    avgAttendance: Math.round(teamMembers.reduce((s, m) => s + m.attendance, 0) / teamMembers.length),
    active: teamMembers.filter(m => m.attendance >= 80).length,
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-white font-bold text-xl">SMA Garuda Jakarta</h2>
          <p className="text-dark-400 text-sm">Liga Pelajar 2026 · {teamMembers.length} members</p>
        </div>
        <button onClick={() => setInviteOpen(true)} className="btn-primary flex items-center gap-2">
          <UserPlus size={16} /> Invite Member
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Members', value: stats.total, icon: '👥' },
          { label: 'Players', value: stats.players, icon: '🏀' },
          { label: 'Avg Attendance', value: `${stats.avgAttendance}%`, icon: '📊' },
          { label: 'Active Players', value: stats.active, icon: '⚡' },
        ].map(s => (
          <div key={s.label} className="card p-4 flex items-center gap-3">
            <span className="text-2xl">{s.icon}</span>
            <div>
              <p className="text-white font-bold text-xl">{s.value}</p>
              <p className="text-dark-400 text-xs">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search members..." className="input pl-9 text-sm py-2"
          />
        </div>
        <select value={filterRole} onChange={e => setFilterRole(e.target.value)}
          className="bg-dark-800 border border-dark-700 text-dark-300 text-sm rounded-xl px-3 py-2 focus:outline-none">
          <option value="all">All roles</option>
          {['coach','assistant_coach','captain','player','manager'].map(r => (
            <option key={r} value={r} className="bg-dark-800 capitalize">{r.replace('_',' ')}</option>
          ))}
        </select>
        <select value={filterPos} onChange={e => setFilterPos(e.target.value)}
          className="bg-dark-800 border border-dark-700 text-dark-300 text-sm rounded-xl px-3 py-2 focus:outline-none">
          <option value="all">All positions</option>
          {POSITIONS.map(p => (
            <option key={p} value={p} className="bg-dark-800">{p}</option>
          ))}
        </select>
      </div>

      {/* Members grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(m => (
          <button
            key={m.id}
            onClick={() => setSelectedPlayer(m)}
            className="card-hover p-5 text-left group"
          >
            <div className="flex items-center gap-3 mb-4">
              <Avatar initials={m.avatar} color={m.color} size="lg" />
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold text-sm truncate">{m.name}</p>
                <p className="text-dark-400 text-xs mt-0.5">{m.position}</p>
              </div>
              {m.number && (
                <span className="text-2xl font-black text-dark-600 group-hover:text-orange-500/40 transition-colors">
                  #{m.number}
                </span>
              )}
            </div>

            <div className="flex gap-2 mb-3 flex-wrap">
              <RoleBadge role={m.role} />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-dark-400">Attendance</span>
                <span className={m.attendance >= 90 ? 'text-green-400 font-semibold' : m.attendance >= 80 ? 'text-yellow-400 font-semibold' : 'text-red-400 font-semibold'}>
                  {m.attendance}%
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className={clsx('h-full rounded-full transition-all', m.attendance >= 90 ? 'bg-green-400' : m.attendance >= 80 ? 'bg-yellow-400' : 'bg-red-400')}
                  style={{ width: `${m.attendance}%` }}
                />
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-dark-700/50 flex justify-between text-xs text-dark-400">
              <span>✅ {m.tasksCompleted} tasks done</span>
              <span>Since {m.joinDate.slice(0,7)}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Player modal */}
      <PlayerModal player={selectedPlayer} open={!!selectedPlayer} onClose={() => setSelectedPlayer(null)} />

      {/* Invite modal */}
      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite Members">
        <div className="space-y-5">
          <div className="bg-dark-900 rounded-xl p-5 text-center">
            <p className="text-dark-400 text-sm mb-2">Team invite code</p>
            <p className="text-white font-mono font-bold text-3xl tracking-widest">{INVITE_CODE}</p>
            <p className="text-dark-500 text-xs mt-2">Valid for 7 days</p>
          </div>

          <div>
            <p className="text-dark-300 text-sm font-medium mb-2">Invite link</p>
            <div className="flex gap-2">
              <input readOnly value={INVITE_LINK} className="input text-sm flex-1 text-dark-300" />
              <button onClick={copyLink} className={clsx('btn-primary px-4 flex items-center gap-2 transition-all', inviteCopied && 'bg-green-600 hover:bg-green-600')}>
                {inviteCopied ? <Check size={16} /> : <Copy size={16} />}
                {inviteCopied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          <div>
            <p className="text-dark-300 text-sm font-medium mb-2">Or invite by email</p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
                <input type="email" placeholder="player@email.com" className="input pl-9 text-sm" />
              </div>
              <button className="btn-primary px-4">Send</button>
            </div>
          </div>

          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4">
            <p className="text-orange-400 text-sm font-medium mb-1">Join flow</p>
            <p className="text-dark-300 text-xs leading-relaxed">
              Share the code or link with your players. When they sign up, they enter the code and choose their role. You'll receive a notification to approve them.
            </p>
          </div>
        </div>
      </Modal>
    </div>
  )
}
