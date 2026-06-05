import { useStore } from '../store/useStore'
import { format, isToday, isTomorrow, isFuture, parseISO, differenceInDays } from 'date-fns'
import { Calendar, Clock, MapPin, CheckSquare, Users, Megaphone, Trophy, TrendingUp, Target, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { TypeBadge, PriorityBadge } from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import { WEEKLY_PRODUCTIVITY } from '../data/mockData'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, delay, ease: 'easeOut' },
})

function formatEventDate(dateStr) {
  const d = parseISO(dateStr)
  if (isToday(d)) return 'Today'
  if (isTomorrow(d)) return 'Tomorrow'
  const diff = differenceInDays(d, new Date())
  return `In ${diff} days`
}

function StatCard({ icon: Icon, label, value, sub, color = 'orange' }) {
  const colors = {
    orange: 'text-orange-400 bg-orange-500/10',
    blue:   'text-blue-400 bg-blue-500/10',
    green:  'text-green-400 bg-green-500/10',
    purple: 'text-purple-400 bg-purple-500/10',
  }
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${colors[color]}`}>
          <Icon size={20} className={colors[color].split(' ')[0]} />
        </div>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="text-dark-300 font-medium text-sm mt-0.5">{label}</p>
      {sub && <p className="text-dark-500 text-xs mt-1">{sub}</p>}
    </div>
  )
}

export default function DashboardPage() {
  const { currentUser, schedules, tasks, announcements, teamMembers, quote } = useStore()

  const upcoming = schedules
    .filter(s => isFuture(parseISO(s.date)) || isToday(parseISO(s.date)))
    .sort((a, b) => parseISO(a.date) - parseISO(b.date))
    .slice(0, 3)

  const nextSchedule = upcoming[0]
  const nextMatch = upcoming.find(s => s.type === 'match')

  const myTasks = tasks.filter(t =>
    currentUser && (t.assignedTo.includes(currentUser.id) || t.createdBy === currentUser.id)
  )
  const todayTasks = myTasks.filter(t => t.deadline === format(new Date(), 'yyyy-MM-dd'))
  const doneTasks = tasks.filter(t => t.status === 'done').length
  const completionRate = tasks.length ? Math.round((doneTasks / tasks.length) * 100) : 0

  const presentToday = teamMembers.filter(m => m.attendance > 85).length
  const totalMembers = teamMembers.length

  const totalWeekCompleted = WEEKLY_PRODUCTIVITY.reduce((s, d) => s + d.completed, 0)
  const totalWeekTotal = WEEKLY_PRODUCTIVITY.reduce((s, d) => s + d.total, 0)
  const weekRate = totalWeekTotal ? Math.round((totalWeekCompleted / totalWeekTotal) * 100) : 0

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <motion.div {...fade(0)} className="flex items-center justify-between">
        <div>
          <p className="text-dark-400 text-sm">Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'},</p>
          <h2 className="text-white font-bold text-2xl">{currentUser?.name?.split(' ')[0] ?? 'Coach'} 👋</h2>
        </div>
        <div className="text-right hidden sm:block">
          <p className="text-white font-semibold text-sm">{format(new Date(), 'EEEE, d MMMM yyyy')}</p>
          <p className="text-dark-400 text-xs mt-0.5">Liga Pelajar 2026 Season</p>
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div {...fade(0.05)} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={CheckSquare} label="Tasks Completed" value={`${completionRate}%`} sub={`${doneTasks} of ${tasks.length} done`} color="orange" />
        <StatCard icon={Users} label="Active Players" value={`${presentToday}/${totalMembers}`} sub="High attendance rate" color="blue" />
        <StatCard icon={TrendingUp} label="Week Productivity" value={`${weekRate}%`} sub="7-day task rate" color="green" />
        <StatCard icon={Trophy} label="Next Match" value={nextMatch ? formatEventDate(nextMatch.date) : 'TBD'} sub={nextMatch?.opponent ?? 'No upcoming match'} color="purple" />
      </motion.div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left col */}
        <div className="lg:col-span-2 space-y-6">

          {/* Upcoming Schedule */}
          <motion.div {...fade(0.1)} className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Calendar size={18} className="text-orange-400" /> Upcoming Schedule
              </h3>
              <button className="text-orange-400 text-sm hover:text-orange-300 transition-colors font-medium">View all</button>
            </div>
            <div className="space-y-3">
              {upcoming.length === 0 && (
                <p className="text-dark-400 text-sm py-4 text-center">No upcoming events</p>
              )}
              {upcoming.map((event, i) => (
                <div key={event.id} className={`flex gap-4 p-4 rounded-xl border transition-all ${i === 0 ? 'bg-orange-500/8 border-orange-500/25' : 'bg-dark-900/60 border-dark-700/40'}`}>
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center text-center ${event.type === 'match' ? 'bg-red-500/20 border border-red-500/30' : 'bg-blue-500/20 border border-blue-500/30'}`}>
                    <p className={`text-xs font-bold ${event.type === 'match' ? 'text-red-400' : 'text-blue-400'}`}>
                      {format(parseISO(event.date), 'dd')}
                    </p>
                    <p className={`text-xs ${event.type === 'match' ? 'text-red-300' : 'text-blue-300'}`}>
                      {format(parseISO(event.date), 'MMM')}
                    </p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <TypeBadge type={event.type} />
                      {i === 0 && <span className="badge bg-orange-500/20 text-orange-400 border border-orange-500/30">Next up</span>}
                    </div>
                    <p className="text-white font-medium text-sm leading-tight">{event.title}</p>
                    <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                      <span className="text-dark-400 text-xs flex items-center gap-1">
                        <Clock size={11} /> {event.time} · {event.duration}min
                      </span>
                      <span className="text-dark-400 text-xs flex items-center gap-1">
                        <MapPin size={11} /> {event.location}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className={`text-xs font-semibold ${i === 0 ? 'text-orange-400' : 'text-dark-400'}`}>
                      {formatEventDate(event.date)}
                    </p>
                    <p className="text-dark-500 text-xs mt-0.5">{event.confirmed?.length ?? 0} confirmed</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Today's Tasks */}
          <motion.div {...fade(0.15)} className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Target size={18} className="text-orange-400" /> Today's Tasks
              </h3>
              <span className="text-dark-400 text-sm">{todayTasks.length} tasks</span>
            </div>
            {todayTasks.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">🎉</div>
                <p className="text-dark-300 font-medium">All clear for today!</p>
                <p className="text-dark-500 text-sm mt-1">No tasks due today</p>
              </div>
            ) : (
              <div className="space-y-2">
                {todayTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 p-3 bg-dark-900/60 rounded-xl border border-dark-700/40">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${task.status === 'done' ? 'bg-green-400' : task.status === 'in_progress' ? 'bg-orange-400' : 'bg-dark-500'}`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${task.status === 'done' ? 'line-through text-dark-400' : 'text-white'}`}>
                        {task.title}
                      </p>
                    </div>
                    <PriorityBadge priority={task.priority} />
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Weekly Productivity mini chart */}
          <motion.div {...fade(0.2)} className="card p-5">
            <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
              <Zap size={18} className="text-orange-400" /> This Week's Activity
            </h3>
            <div className="flex items-end gap-2 h-24">
              {WEEKLY_PRODUCTIVITY.map((d, i) => {
                const pct = d.total ? d.completed / d.total : 0
                return (
                  <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-dark-700 rounded-t-lg relative overflow-hidden" style={{ height: '72px' }}>
                      <div
                        className="absolute bottom-0 w-full bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-lg transition-all duration-700"
                        style={{ height: `${pct * 100}%` }}
                      />
                    </div>
                    <span className="text-dark-400 text-xs">{d.day}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Right col */}
        <div className="space-y-6">

          {/* Quote */}
          <motion.div {...fade(0.1)} className="card p-5 bg-gradient-to-br from-orange-500/10 to-orange-900/5 border-orange-500/20">
            <p className="text-orange-300 text-xs font-semibold uppercase tracking-wider mb-3">Daily Motivation</p>
            <p className="text-white font-medium text-sm leading-relaxed italic">"{quote.text}"</p>
            <p className="text-orange-400/70 text-xs mt-3 font-medium">— {quote.author}</p>
          </motion.div>

          {/* Attendance Summary */}
          <motion.div {...fade(0.15)} className="card p-5">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Users size={18} className="text-orange-400" /> Attendance
            </h3>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-dark-400">Overall rate</span>
                <span className="text-white font-semibold">91%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '91%' }} />
              </div>
            </div>
            <div className="space-y-2.5">
              {teamMembers.slice(0, 6).map(m => (
                <div key={m.id} className="flex items-center gap-3">
                  <Avatar initials={m.avatar} color={m.color} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-dark-300 truncate">{m.name.split(' ')[0]}</span>
                      <span className={m.attendance >= 90 ? 'text-green-400' : m.attendance >= 80 ? 'text-yellow-400' : 'text-red-400'}>
                        {m.attendance}%
                      </span>
                    </div>
                    <div className="progress-bar" style={{ height: '4px' }}>
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${m.attendance >= 90 ? 'bg-green-400' : m.attendance >= 80 ? 'bg-yellow-400' : 'bg-red-400'}`}
                        style={{ width: `${m.attendance}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Announcements */}
          <motion.div {...fade(0.2)} className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Megaphone size={18} className="text-orange-400" /> Announcements
              </h3>
            </div>
            <div className="space-y-3">
              {announcements.slice(0, 3).map(a => (
                <div key={a.id} className={`p-3 rounded-xl border ${a.pinned ? 'bg-orange-500/8 border-orange-500/20' : 'bg-dark-900/50 border-dark-700/40'}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-lg flex-shrink-0">{a.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        {a.pinned && <span className="badge bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs py-0">📌 Pinned</span>}
                      </div>
                      <p className="text-white text-sm font-medium mt-0.5">{a.title}</p>
                      <p className="text-dark-400 text-xs mt-1 line-clamp-2">{a.body}</p>
                      <p className="text-dark-500 text-xs mt-1">{a.author}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
