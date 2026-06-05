import { useState } from 'react'
import { useStore } from '../store/useStore'
import { format, subDays } from 'date-fns'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from 'recharts'
import { Target, Zap, TrendingUp, Plus, Check, ChevronDown, ChevronUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { VERTICAL_LOGS } from '../data/mockData'
import clsx from 'clsx'

const DRILLS = [
  { id: 'd1', name: 'Cone Dribble Circuit', category: 'Dribbling', target: '< 12s', reps: 5, done: 3 },
  { id: 'd2', name: 'Full Court Layup', category: 'Shooting', target: '10/10', reps: 10, done: 7 },
  { id: 'd3', name: 'Defensive Slide Drill', category: 'Defense', target: '3 sets', reps: 3, done: 3 },
  { id: 'd4', name: 'Box Jump', category: 'Conditioning', target: '20 reps', reps: 20, done: 12 },
  { id: 'd5', name: 'Free Throw 50-shot Challenge', category: 'Shooting', target: '> 80%', reps: 50, done: 50 },
]

const MATCH_PREP = [
  { id: 'm1', text: 'Watch opponent film', done: true },
  { id: 'm2', text: 'Review fast break plays', done: true },
  { id: 'm3', text: 'Conditioning — pre-match run', done: false },
  { id: 'm4', text: 'Jersey & gear packed', done: true },
  { id: 'm5', text: 'Nutrition plan confirmed', done: false },
  { id: 'm6', text: 'Sleep 8+ hours night before', done: false },
]

const AI_SUGGESTIONS = [
  { icon: '🎯', title: 'Focus on three-point shooting', desc: 'Your mid-range is 73% but three-point is only 52%. Spend 30% more time on catch-and-shoot threes this week.' },
  { icon: '💪', title: 'Increase vertical training', desc: 'Your vertical jump has plateaued. Try plyometric ladder drills 3× this week to break through.' },
  { icon: '⚡', title: 'Sprint time trending down', desc: "Your 30m sprint is improving (4.82→4.62s). Keep it up — you're close to hitting the 4.5s team goal." },
  { icon: '🍎', title: 'Hydration reminder', desc: 'Match day hydration starts 24h before. Aim for 3L water today and 500ml 2h before tip-off.' },
]

const EVAL_CRITERIA = [
  { id: 'shooting', label: 'Shooting Accuracy' },
  { id: 'defense',  label: 'Defensive Intensity' },
  { id: 'teamwork', label: 'Teamwork & Communication' },
  { id: 'conditioning', label: 'Conditioning & Stamina' },
  { id: 'mental',   label: 'Mental Toughness' },
  { id: 'coachability', label: 'Coachability' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl px-3 py-2 text-sm">
      <p className="text-dark-300 text-xs mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="font-semibold" style={{ color: p.color }}>
          {p.name}: {p.value}{p.name === 'Time' ? 's' : p.name === 'Height' ? 'cm' : ''}
        </p>
      ))}
    </div>
  )
}

function ShootingLog() {
  const { shootingLogs, addShootingLog } = useStore()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ attempts: '', made: '', threes: '', freeThrows: '' })
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const latest = shootingLogs.at(-1)
  const pct = latest ? Math.round((latest.made / latest.attempts) * 100) : 0

  const chartData = shootingLogs.map(l => ({
    date: format(new Date(l.date + 'T00:00'), 'EEE'),
    FG: Math.round((l.made / l.attempts) * 100),
    '3P': Math.round((l.threes / (l.threes + 10)) * 100), // rough estimate
  }))

  const handleAdd = () => {
    addShootingLog({
      date: format(new Date(), 'yyyy-MM-dd'),
      attempts: +form.attempts, made: +form.made,
      threes: +form.threes, freeThrows: +form.freeThrows,
    })
    setForm({ attempts: '', made: '', threes: '', freeThrows: '' })
    setOpen(false)
  }

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Target size={18} className="text-orange-400" /> Shooting Tracker
        </h3>
        <button onClick={() => setOpen(!open)} className="btn-secondary text-sm px-3 py-1.5 flex items-center gap-1.5">
          <Plus size={14} /> Log session
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="bg-dark-900 rounded-xl p-4 mb-4 border border-dark-700"
        >
          <div className="grid grid-cols-2 gap-3 mb-3">
            {[
              { k: 'attempts', label: 'Total Attempts' },
              { k: 'made', label: 'Made' },
              { k: 'threes', label: '3-Pointers Made' },
              { k: 'freeThrows', label: 'Free Throws Made' },
            ].map(({ k, label }) => (
              <div key={k}>
                <label className="text-dark-300 text-xs mb-1 block">{label}</label>
                <input type="number" value={form[k]} onChange={set(k)} placeholder="0" className="input text-sm" />
              </div>
            ))}
          </div>
          <button onClick={handleAdd} className="btn-primary w-full flex items-center justify-center gap-2 py-2">
            <Check size={14} /> Save Log
          </button>
        </motion.div>
      )}

      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'FG%', value: `${pct}%`, color: 'text-orange-400' },
          { label: 'Attempts', value: latest?.attempts ?? 0, color: 'text-blue-400' },
          { label: 'Made', value: latest?.made ?? 0, color: 'text-green-400' },
        ].map(s => (
          <div key={s.label} className="bg-dark-900 rounded-xl p-3 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-dark-400 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="date" tick={{ fill: '#737373', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#737373', fontSize: 11 }} axisLine={false} tickLine={false} domain={[40, 100]} unit="%" />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="FG" stroke="#f97316" strokeWidth={2.5} dot={false} name="FG%" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function SprintLog() {
  const { sprintLogs, addSprintLog } = useStore()
  const [time, setTime] = useState('')
  const chartData = sprintLogs.map(l => ({
    date: format(new Date(l.date + 'T00:00'), 'EEE'),
    Time: l.time,
  }))

  const best = Math.min(...sprintLogs.map(l => l.time)).toFixed(2)
  const latest = sprintLogs.at(-1)?.time.toFixed(2)
  const improvement = (sprintLogs.at(0)?.time - sprintLogs.at(-1)?.time).toFixed(2)

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <Zap size={18} className="text-orange-400" /> Sprint Timing (30m)
        </h3>
        <div className="flex gap-2">
          <input
            type="number" step="0.01" placeholder="4.65"
            value={time} onChange={e => setTime(e.target.value)}
            className="input text-sm w-20 py-1.5 text-center"
          />
          <button
            onClick={() => {
              if (!time) return
              addSprintLog({ date: format(new Date(), 'yyyy-MM-dd'), time: +time })
              setTime('')
            }}
            className="btn-primary text-sm px-3 py-1.5"
          >
            Log
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Latest', value: `${latest}s`, color: 'text-orange-400' },
          { label: 'Best', value: `${best}s`, color: 'text-green-400' },
          { label: 'Improvement', value: `-${improvement}s`, color: 'text-blue-400' },
        ].map(s => (
          <div key={s.label} className="bg-dark-900 rounded-xl p-3 text-center">
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-dark-400 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="h-36">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="date" tick={{ fill: '#737373', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#737373', fontSize: 11 }} axisLine={false} tickLine={false} domain={[4.5, 5.0]} unit="s" />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="Time" stroke="#3b82f6" strokeWidth={2.5} dot={{ fill: '#3b82f6', r: 3 }} name="Time" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function VerticalJump() {
  const latest = VERTICAL_LOGS.at(-1)
  const first = VERTICAL_LOGS[0]
  const gain = latest.height - first.height

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold flex items-center gap-2">
          <TrendingUp size={18} className="text-orange-400" /> Vertical Jump
        </h3>
        <span className="text-green-400 text-sm font-semibold">+{gain}cm this season</span>
      </div>
      <div className="h-36">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={VERTICAL_LOGS}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="date" tick={{ fill: '#737373', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#737373', fontSize: 11 }} axisLine={false} tickLine={false} domain={[55, 70]} unit="cm" />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="height" fill="#f97316" radius={[4,4,0,0]} name="Height" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function PlayerEvalForm() {
  const [ratings, setRatings] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [notes, setNotes] = useState('')

  if (submitted) return (
    <div className="card p-6 text-center">
      <div className="text-5xl mb-3">✅</div>
      <p className="text-white font-semibold text-lg">Evaluation Submitted!</p>
      <p className="text-dark-400 text-sm mt-1">Thanks for your honest self-assessment.</p>
      <button onClick={() => { setSubmitted(false); setRatings({}) }} className="btn-secondary mt-4 px-6">Submit Another</button>
    </div>
  )

  return (
    <div className="card p-5">
      <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
        📝 Self-Evaluation Form
      </h3>
      <div className="space-y-4 mb-4">
        {EVAL_CRITERIA.map(c => (
          <div key={c.id}>
            <div className="flex justify-between mb-2">
              <label className="text-dark-300 text-sm">{c.label}</label>
              <span className="text-orange-400 font-semibold text-sm">{ratings[c.id] ?? '—'}/10</span>
            </div>
            <input
              type="range" min={1} max={10} value={ratings[c.id] ?? 5}
              onChange={e => setRatings(r => ({ ...r, [c.id]: +e.target.value }))}
              className="w-full accent-orange-500"
            />
            <div className="flex justify-between text-dark-600 text-xs mt-0.5">
              <span>Needs work</span><span>Excellent</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mb-4">
        <label className="text-dark-300 text-sm block mb-1.5">Notes for coach</label>
        <textarea
          value={notes} onChange={e => setNotes(e.target.value)}
          rows={3} placeholder="What are you working on? Any concerns or goals?"
          className="input resize-none text-sm"
        />
      </div>
      <button onClick={() => setSubmitted(true)} className="btn-primary w-full flex items-center justify-center gap-2">
        <Check size={16} /> Submit Evaluation
      </button>
    </div>
  )
}

export default function TrainingPage() {
  const [tab, setTab] = useState('tracker')
  const [prep, setPrep] = useState(MATCH_PREP)

  const tabs = [
    { id: 'tracker', label: '📊 Tracker' },
    { id: 'drills',  label: '🏋️ Drills' },
    { id: 'prep',    label: '⚡ Match Prep' },
    { id: 'ai',      label: '🤖 AI Tips' },
    { id: 'eval',    label: '📝 Evaluation' },
  ]

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-white font-bold text-xl">Training Hub</h2>
        <p className="text-dark-400 text-sm">Track your development, drills, and match readiness</p>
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

      {/* Tab content */}
      {tab === 'tracker' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <ShootingLog />
          <SprintLog />
          <div className="lg:col-span-2">
            <VerticalJump />
          </div>
        </div>
      )}

      {tab === 'drills' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-dark-400 text-sm">Today's drill targets</p>
            <span className="text-orange-400 text-sm font-semibold">
              {DRILLS.filter(d => d.done >= d.reps).length}/{DRILLS.length} complete
            </span>
          </div>
          {DRILLS.map(drill => {
            const pct = Math.min(100, Math.round((drill.done / drill.reps) * 100))
            const done = drill.done >= drill.reps
            return (
              <div key={drill.id} className={clsx('card p-4 transition-all', done && 'border-green-500/20')}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className={clsx('font-semibold text-sm', done ? 'text-green-400' : 'text-white')}>{drill.name}</p>
                    <p className="text-dark-400 text-xs mt-0.5">{drill.category} · Target: {drill.target}</p>
                  </div>
                  {done && <span className="badge bg-green-500/20 text-green-400 border border-green-500/30">✓ Done</span>}
                </div>
                <div className="progress-bar">
                  <div className={clsx('progress-fill', done && 'bg-gradient-to-r from-green-500 to-green-400')} style={{ width: `${pct}%` }} />
                </div>
                <p className="text-dark-400 text-xs mt-1.5">{drill.done}/{drill.reps} reps — {pct}%</p>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'prep' && (
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="text-white font-semibold mb-2">Match Preparation Checklist</h3>
            <p className="text-dark-400 text-sm mb-4">vs SMA Bintang — in 3 days</p>
            <div className="space-y-2">
              {prep.map(item => (
                <button
                  key={item.id}
                  onClick={() => setPrep(p => p.map(i => i.id === item.id ? { ...i, done: !i.done } : i))}
                  className="w-full flex items-center gap-3 p-3.5 bg-dark-900 rounded-xl hover:bg-dark-800 transition-colors text-left"
                >
                  <div className={clsx('w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 transition-colors',
                    item.done ? 'bg-orange-500 border-orange-500' : 'border-dark-500')}>
                    {item.done && <Check size={12} className="text-white" />}
                  </div>
                  <span className={clsx('text-sm font-medium', item.done ? 'line-through text-dark-400' : 'text-white')}>
                    {item.text}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-dark-400">Ready score</span>
                <span className="text-orange-400 font-semibold">
                  {Math.round((prep.filter(i => i.done).length / prep.length) * 100)}%
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(prep.filter(i => i.done).length / prep.length) * 100}%` }} />
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-white font-semibold mb-4">📖 Tactical Playbook Notes</h3>
            <div className="space-y-3">
              {[
                { play: 'Horns Set', desc: 'PG initiates elbow pass. Wings cut baseline. Center sets back screen.', tag: 'Offense' },
                { play: '2-3 Zone Defense', desc: 'Collapse on drive. Rotate to corner. Top defender pressures ball handler.', tag: 'Defense' },
                { play: 'Fast Break — Transition 3', desc: 'After defensive rebound, push ball to wing. Trail runner fills corner. PG drives to open lane.', tag: 'Fast Break' },
              ].map(p => (
                <div key={p.play} className="bg-dark-900 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-white font-semibold text-sm">{p.play}</span>
                    <span className="badge bg-blue-500/20 text-blue-400 border border-blue-500/30">{p.tag}</span>
                  </div>
                  <p className="text-dark-300 text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'ai' && (
        <div className="space-y-4">
          <div className="card p-5 bg-gradient-to-br from-orange-500/8 to-dark-800 border-orange-500/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-orange-500/20 rounded-xl flex items-center justify-center text-xl">🤖</div>
              <div>
                <p className="text-white font-semibold">AI Training Assistant</p>
                <p className="text-dark-400 text-xs">Personalized suggestions based on your data</p>
              </div>
            </div>
          </div>
          {AI_SUGGESTIONS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card p-5"
            >
              <div className="flex gap-4">
                <span className="text-3xl flex-shrink-0">{s.icon}</span>
                <div>
                  <p className="text-white font-semibold mb-1">{s.title}</p>
                  <p className="text-dark-300 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {tab === 'eval' && <PlayerEvalForm />}
    </div>
  )
}
