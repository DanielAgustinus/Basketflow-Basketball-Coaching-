import { useState } from 'react'
import { useStore } from '../store/useStore'
import { useNavigate } from 'react-router-dom'
import { Camera, Edit2, Check, LogOut, Shield, Bell, Palette, Globe, Moon, Sun } from 'lucide-react'
import { RoleBadge } from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import clsx from 'clsx'

const ACHIEVEMENTS = [
  { icon: '🏆', title: '10-Game Streak', desc: 'Attended 10 consecutive practices', earned: true },
  { icon: '🎯', title: 'Sharp Shooter', desc: 'Completed 1000 shooting attempts', earned: true },
  { icon: '⚡', title: 'Sub 4.7 Sprint', desc: 'Broke 4.7s in 30m sprint', earned: true },
  { icon: '📋', title: 'Task Master', desc: 'Complete 50 assigned tasks', earned: false },
  { icon: '🌟', title: 'All-Star Month', desc: 'Top performer in monthly review', earned: false },
  { icon: '💪', title: 'Iron Conditioning', desc: '30 conditioning sessions in a month', earned: false },
]

const NOTIFICATIONS = [
  { label: 'Practice reminders', desc: '24h before practice', enabled: true },
  { label: 'Task deadlines', desc: '1h before deadline', enabled: true },
  { label: 'Team announcements', desc: 'Immediately', enabled: true },
  { label: 'Weekly progress report', desc: 'Every Monday 8am', enabled: false },
  { label: 'Match day reminder', desc: 'Day before match', enabled: true },
]

export default function ProfilePage() {
  const { currentUser, logout, theme, toggleTheme } = useStore()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [notifs, setNotifs] = useState(NOTIFICATIONS)
  const [tab, setTab] = useState('profile')

  const handleLogout = () => { logout(); navigate('/') }

  const tabs = [
    { id: 'profile', label: '👤 Profile' },
    { id: 'achievements', label: '🏆 Achievements' },
    { id: 'notifications', label: '🔔 Notifications' },
    { id: 'settings', label: '⚙️ Settings' },
  ]

  return (
    <div className="space-y-5 max-w-2xl mx-auto">
      {/* Profile card */}
      <div className="card p-6">
        <div className="flex items-start gap-5">
          <div className="relative">
            <Avatar initials={currentUser?.avatar ?? 'U'} color={currentUser?.color ?? 'orange'} size="2xl" />
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center border-2 border-dark-800 hover:bg-orange-600 transition-colors">
              <Camera size={13} className="text-white" />
            </button>
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-white font-bold text-xl">{currentUser?.name ?? 'User'}</h2>
                <p className="text-dark-400 text-sm mt-0.5">{currentUser?.email ?? 'user@team.id'}</p>
                <div className="flex gap-2 mt-2">
                  <RoleBadge role={currentUser?.role ?? 'player'} />
                  <span className="badge bg-dark-700 text-dark-300 border border-dark-600">SMA Garuda Jakarta</span>
                </div>
              </div>
              <button
                onClick={() => setEditing(!editing)}
                className="btn-ghost p-2"
              >
                {editing ? <Check size={16} className="text-green-400" /> : <Edit2 size={16} />}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: 'Attendance', value: '94%', color: 'text-green-400' },
            { label: 'Tasks Done', value: '38', color: 'text-orange-400' },
            { label: 'Season', value: '2026', color: 'text-blue-400' },
          ].map(s => (
            <div key={s.label} className="bg-dark-900 rounded-xl p-3 text-center">
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-dark-400 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={clsx('px-4 py-2 rounded-xl text-sm font-medium transition-all', tab === t.id ? 'bg-orange-500 text-white' : 'bg-dark-800 text-dark-400 hover:text-white border border-dark-700')}>
            {t.label}
          </button>
        ))}
      </div>

      {/* PROFILE */}
      {tab === 'profile' && (
        <div className="card p-5 space-y-4">
          <h3 className="text-white font-semibold">Personal Information</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Full Name', value: currentUser?.name ?? '' },
              { label: 'Email', value: currentUser?.email ?? '' },
              { label: 'Jersey Number', value: '#7' },
              { label: 'Position', value: 'Point Guard' },
              { label: 'Height', value: '183 cm' },
              { label: 'Weight', value: '76 kg' },
            ].map(f => (
              <div key={f.label}>
                <label className="text-dark-400 text-xs block mb-1">{f.label}</label>
                {editing ? (
                  <input defaultValue={f.value} className="input text-sm py-2" />
                ) : (
                  <p className="text-white text-sm font-medium">{f.value}</p>
                )}
              </div>
            ))}
          </div>
          {editing && (
            <button onClick={() => setEditing(false)} className="btn-primary flex items-center justify-center gap-2 w-full">
              <Check size={16} /> Save Changes
            </button>
          )}
        </div>
      )}

      {/* ACHIEVEMENTS */}
      {tab === 'achievements' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-dark-400 text-sm">{ACHIEVEMENTS.filter(a => a.earned).length}/{ACHIEVEMENTS.length} unlocked</p>
            <div className="progress-bar w-32">
              <div className="progress-fill" style={{ width: `${(ACHIEVEMENTS.filter(a => a.earned).length / ACHIEVEMENTS.length) * 100}%` }} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ACHIEVEMENTS.map(a => (
              <div key={a.title} className={clsx('card p-4 flex items-center gap-4', !a.earned && 'opacity-40')}>
                <span className="text-3xl">{a.icon}</span>
                <div>
                  <p className="text-white font-semibold text-sm">{a.title}</p>
                  <p className="text-dark-400 text-xs mt-0.5">{a.desc}</p>
                  {a.earned && <span className="badge bg-orange-500/20 text-orange-400 border border-orange-500/30 mt-1.5">Earned ✓</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {tab === 'notifications' && (
        <div className="card p-5 space-y-1">
          <h3 className="text-white font-semibold mb-4">Notification Preferences</h3>
          {notifs.map((n, i) => (
            <div key={n.label} className="flex items-center justify-between py-3 border-b border-dark-700/40 last:border-0">
              <div>
                <p className="text-white text-sm font-medium">{n.label}</p>
                <p className="text-dark-400 text-xs mt-0.5">{n.desc}</p>
              </div>
              <button
                onClick={() => setNotifs(ns => ns.map((x, j) => j === i ? { ...x, enabled: !x.enabled } : x))}
                className={clsx('w-11 h-6 rounded-full transition-all relative', n.enabled ? 'bg-orange-500' : 'bg-dark-700')}
              >
                <div className={clsx('absolute top-1 w-4 h-4 rounded-full bg-white transition-all', n.enabled ? 'left-6' : 'left-1')} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* SETTINGS */}
      {tab === 'settings' && (
        <div className="space-y-3">
          <div className="card p-5">
            <h3 className="text-white font-semibold mb-4">App Settings</h3>
            <div className="space-y-4">
              {/* Theme */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {theme === 'dark' ? <Moon size={18} className="text-dark-300" /> : <Sun size={18} className="text-orange-400" />}
                  <div>
                    <p className="text-white text-sm font-medium">Dark Mode</p>
                    <p className="text-dark-400 text-xs">Currently {theme} mode</p>
                  </div>
                </div>
                <button
                  onClick={toggleTheme}
                  className={clsx('w-11 h-6 rounded-full transition-all relative', theme === 'dark' ? 'bg-orange-500' : 'bg-dark-700')}
                >
                  <div className={clsx('absolute top-1 w-4 h-4 rounded-full bg-white transition-all', theme === 'dark' ? 'left-6' : 'left-1')} />
                </button>
              </div>
              {/* Language */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe size={18} className="text-dark-300" />
                  <div>
                    <p className="text-white text-sm font-medium">Language</p>
                    <p className="text-dark-400 text-xs">Bahasa Indonesia</p>
                  </div>
                </div>
                <span className="text-dark-400 text-sm">ID 🇮🇩</span>
              </div>
              {/* Security */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Shield size={18} className="text-dark-300" />
                  <div>
                    <p className="text-white text-sm font-medium">Change Password</p>
                    <p className="text-dark-400 text-xs">Last changed 30 days ago</p>
                  </div>
                </div>
                <button className="btn-secondary text-sm px-3 py-1.5">Update</button>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all font-semibold"
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      )}
    </div>
  )
}
