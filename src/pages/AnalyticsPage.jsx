import { useStore } from '../store/useStore'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, PieChart, Pie, Cell, Legend, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
} from 'recharts'
import { WEEKLY_PRODUCTIVITY, MONTHLY_ATTENDANCE, VERTICAL_LOGS } from '../data/mockData'
import { TrendingUp, Award, Target, Users, CheckSquare, Activity } from 'lucide-react'
import { motion } from 'framer-motion'

const ORANGE = '#f97316'
const BLUE = '#3b82f6'
const GREEN = '#22c55e'
const PURPLE = '#a855f7'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl px-3 py-2 text-sm shadow-xl">
      <p className="text-dark-300 text-xs mb-1.5 font-medium">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value}{typeof p.value === 'number' && p.name.includes('%') ? '%' : ''}
        </p>
      ))}
    </div>
  )
}

const RADAR_DATA = [
  { skill: 'Shooting', A: 78, B: 65 },
  { skill: 'Defense', A: 82, B: 70 },
  { skill: 'Dribbling', A: 88, B: 75 },
  { skill: 'Conditioning', A: 75, B: 80 },
  { skill: 'Teamplay', A: 90, B: 72 },
  { skill: 'Mental', A: 85, B: 68 },
]

const TASK_COMPLETION_DATA = [
  { name: 'Done', value: 2, color: GREEN },
  { name: 'In Progress', value: 2, color: ORANGE },
  { name: 'To Do', value: 4, color: '#404040' },
]

function StatWidget({ icon: Icon, label, value, change, color = 'orange' }) {
  const colors = {
    orange: 'text-orange-400 bg-orange-500/10',
    blue:   'text-blue-400 bg-blue-500/10',
    green:  'text-green-400 bg-green-500/10',
    purple: 'text-purple-400 bg-purple-500/10',
  }
  const isPositive = change?.startsWith('+')
  return (
    <div className="card p-5">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${colors[color]}`}>
        <Icon size={20} className={colors[color].split(' ')[0]} />
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      <p className="text-dark-300 text-sm mt-0.5">{label}</p>
      {change && (
        <p className={`text-xs mt-1 font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {change} vs last week
        </p>
      )}
    </div>
  )
}

export default function AnalyticsPage() {
  const { tasks, teamMembers } = useStore()

  const done = tasks.filter(t => t.status === 'done').length
  const inProg = tasks.filter(t => t.status === 'in_progress').length
  const todo = tasks.filter(t => t.status === 'todo').length
  const total = tasks.length
  const completionRate = total ? Math.round((done / total) * 100) : 0

  const taskPieData = [
    { name: 'Done', value: done, color: GREEN },
    { name: 'In Progress', value: inProg, color: ORANGE },
    { name: 'To Do', value: todo, color: '#404040' },
  ]

  const avgAttendance = Math.round(teamMembers.reduce((s, m) => s + m.attendance, 0) / teamMembers.length)

  const productivityData = WEEKLY_PRODUCTIVITY.map(d => ({
    ...d,
    rate: d.total ? Math.round((d.completed / d.total) * 100) : 0,
  }))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white font-bold text-xl">Analytics & Progress</h2>
        <p className="text-dark-400 text-sm">Data-driven insights for your team's development</p>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatWidget icon={CheckSquare} label="Task Completion" value={`${completionRate}%`} change="+8%" color="orange" />
        <StatWidget icon={Users} label="Avg Attendance" value={`${avgAttendance}%`} change="+3%" color="blue" />
        <StatWidget icon={Activity} label="Training Sessions" value="18" change="+2" color="green" />
        <StatWidget icon={Award} label="Consistency Score" value="87" change="+5" color="purple" />
      </motion.div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Weekly productivity */}
        <div className="lg:col-span-2 card p-5">
          <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
            <TrendingUp size={18} className="text-orange-400" /> Weekly Productivity
          </h3>
          <p className="text-dark-400 text-xs mb-4">Task completion rate per day</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productivityData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#737373', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#737373', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="completed" fill={ORANGE} radius={[4,4,0,0]} name="Completed" />
                <Bar dataKey="total" fill="#2a2a2a" radius={[4,4,0,0]} name="Total" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Task pie */}
        <div className="card p-5 flex flex-col">
          <h3 className="text-white font-semibold mb-1">Task Status</h3>
          <p className="text-dark-400 text-xs mb-4">{total} total tasks</p>
          <div className="flex-1 flex items-center justify-center">
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={taskPieData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} dataKey="value" paddingAngle={3}>
                    {taskPieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="space-y-2 mt-2">
            {taskPieData.map(item => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                  <span className="text-dark-300 text-sm">{item.name}</span>
                </div>
                <span className="text-white font-semibold text-sm">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Attendance */}
        <div className="card p-5">
          <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
            <Users size={18} className="text-orange-400" /> Monthly Attendance
          </h3>
          <p className="text-dark-400 text-xs mb-4">Presence rate by week (%)</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_ATTENDANCE}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: '#737373', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#737373', fontSize: 12 }} axisLine={false} tickLine={false} unit="%" domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="present" fill={GREEN} radius={[4,4,0,0]} name="Present %" />
                <Bar dataKey="absent" fill="#dc2626" radius={[4,4,0,0]} name="Absent %" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill radar */}
        <div className="card p-5">
          <h3 className="text-white font-semibold mb-1 flex items-center gap-2">
            <Target size={18} className="text-orange-400" /> Player Skill Radar
          </h3>
          <p className="text-dark-400 text-xs mb-4">
            <span style={{ color: ORANGE }}>■</span> Farhan (Captain) &nbsp;
            <span style={{ color: BLUE }}>■</span> Team Average
          </p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="#2a2a2a" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#737373', fontSize: 11 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Farhan" dataKey="A" stroke={ORANGE} fill={ORANGE} fillOpacity={0.15} strokeWidth={2} />
                <Radar name="Avg" dataKey="B" stroke={BLUE} fill={BLUE} fillOpacity={0.1} strokeWidth={2} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Individual player development */}
      <div className="card p-5">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Award size={18} className="text-orange-400" /> Individual Player Dashboard
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-dark-700">
                {['Player','Role','Attendance','Tasks Done','Consistency','Status'].map(h => (
                  <th key={h} className="text-left text-dark-400 text-xs font-semibold uppercase tracking-wider px-3 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {teamMembers.map(m => {
                const score = Math.round((m.attendance * 0.5) + (m.tasksCompleted * 0.5))
                const status = score >= 85 ? 'Elite' : score >= 70 ? 'Good' : 'Developing'
                const statusColor = status === 'Elite' ? 'text-green-400 bg-green-500/20 border-green-500/30' : status === 'Good' ? 'text-orange-400 bg-orange-500/20 border-orange-500/30' : 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30'
                return (
                  <tr key={m.id} className="border-b border-dark-700/40 hover:bg-dark-700/20 transition-colors">
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-dark-700 text-dark-200`}>
                          {m.avatar}
                        </div>
                        <span className="text-white text-sm font-medium">{m.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-dark-400 text-sm capitalize">{m.role.replace('_',' ')}</span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div className="progress-bar w-16" style={{ height: '4px' }}>
                          <div className={`h-full rounded-full ${m.attendance >= 90 ? 'bg-green-400' : m.attendance >= 80 ? 'bg-yellow-400' : 'bg-red-400'}`} style={{ width: `${m.attendance}%` }} />
                        </div>
                        <span className="text-dark-300 text-xs">{m.attendance}%</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-dark-300 text-sm">{m.tasksCompleted}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <div className="progress-bar w-16" style={{ height: '4px' }}>
                          <div className="progress-fill" style={{ width: `${Math.min(100, score)}%` }} />
                        </div>
                        <span className="text-dark-300 text-xs">{Math.min(100, score)}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`badge border text-xs ${statusColor}`}>{status}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
