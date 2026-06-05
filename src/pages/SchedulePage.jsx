import { useState } from 'react'
import { useStore } from '../store/useStore'
import { format, parseISO, isFuture, isToday, isPast, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay, addMonths, subMonths } from 'date-fns'
import { Plus, ChevronLeft, ChevronRight, Clock, MapPin, Users } from 'lucide-react'
import { TypeBadge } from '../components/ui/Badge'
import Modal from '../components/ui/Modal'
import clsx from 'clsx'

function AddEventModal({ open, onClose, onAdd }) {
  const [form, setForm] = useState({
    title: '', type: 'practice', date: format(new Date(), 'yyyy-MM-dd'),
    time: '07:00', duration: 90, location: '', description: '', opponent: '',
  })
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleAdd = () => {
    if (!form.title.trim()) return
    onAdd({ ...form, id: Date.now(), attendees: [], confirmed: [] })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add Event">
      <div className="space-y-4">
        <div>
          <label className="text-dark-300 text-sm font-medium block mb-1.5">Title *</label>
          <input value={form.title} onChange={set('title')} placeholder="Practice session name..." className="input" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-dark-300 text-sm font-medium block mb-1.5">Type</label>
            <select value={form.type} onChange={set('type')} className="input">
              <option value="practice" className="bg-dark-800">Practice</option>
              <option value="match" className="bg-dark-800">Match</option>
            </select>
          </div>
          <div>
            <label className="text-dark-300 text-sm font-medium block mb-1.5">Date</label>
            <input type="date" value={form.date} onChange={set('date')} className="input" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-dark-300 text-sm font-medium block mb-1.5">Time</label>
            <input type="time" value={form.time} onChange={set('time')} className="input" />
          </div>
          <div>
            <label className="text-dark-300 text-sm font-medium block mb-1.5">Duration (min)</label>
            <input type="number" value={form.duration} onChange={set('duration')} className="input" />
          </div>
        </div>
        <div>
          <label className="text-dark-300 text-sm font-medium block mb-1.5">Location</label>
          <input value={form.location} onChange={set('location')} placeholder="GOR name, address..." className="input" />
        </div>
        {form.type === 'match' && (
          <div>
            <label className="text-dark-300 text-sm font-medium block mb-1.5">Opponent</label>
            <input value={form.opponent} onChange={set('opponent')} placeholder="Opponent team name" className="input" />
          </div>
        )}
        <div>
          <label className="text-dark-300 text-sm font-medium block mb-1.5">Notes</label>
          <textarea value={form.description} onChange={set('description')} rows={2} className="input resize-none" placeholder="Any notes..." />
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleAdd} className="btn-primary flex-1">Add Event</button>
        </div>
      </div>
    </Modal>
  )
}

export default function SchedulePage() {
  const { schedules, addSchedule } = useStore()
  const [view, setView] = useState('list')
  const [addOpen, setAddOpen] = useState(false)
  const [calMonth, setCalMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)

  const sorted = [...schedules].sort((a, b) => parseISO(a.date) - parseISO(b.date))
  const upcoming = sorted.filter(s => isFuture(parseISO(s.date)) || isToday(parseISO(s.date)))
  const past = sorted.filter(s => isPast(parseISO(s.date)) && !isToday(parseISO(s.date)))

  // Calendar
  const monthStart = startOfMonth(calMonth)
  const monthEnd = endOfMonth(calMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startPad = getDay(monthStart)
  const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

  const getEventsForDay = (day) => schedules.filter(s => isSameDay(parseISO(s.date), day))
  const selectedEvents = selectedDate ? getEventsForDay(selectedDate) : []

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-white font-bold text-xl">Schedule</h2>
          <p className="text-dark-400 text-sm">{upcoming.length} upcoming events</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-dark-800 border border-dark-700 rounded-xl p-1">
            {['list','calendar'].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={clsx('px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize',
                  view === v ? 'bg-orange-500 text-white' : 'text-dark-400 hover:text-white')}>
                {v}
              </button>
            ))}
          </div>
          <button onClick={() => setAddOpen(true)} className="btn-primary flex items-center gap-2">
            <Plus size={16} /> Add Event
          </button>
        </div>
      </div>

      {/* LIST VIEW */}
      {view === 'list' && (
        <div className="space-y-6">
          {/* Upcoming */}
          <div>
            <h3 className="text-dark-300 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-400 rounded-full" /> Upcoming
            </h3>
            <div className="space-y-3">
              {upcoming.map(event => (
                <div key={event.id} className={clsx('card p-5 flex gap-4', event.type === 'match' && 'border-red-500/20')}>
                  {/* Date pill */}
                  <div className={clsx('w-14 flex-shrink-0 rounded-xl flex flex-col items-center justify-center py-3', event.type === 'match' ? 'bg-red-500/15 border border-red-500/25' : 'bg-blue-500/15 border border-blue-500/25')}>
                    <p className={clsx('text-2xl font-black', event.type === 'match' ? 'text-red-400' : 'text-blue-400')}>
                      {format(parseISO(event.date), 'dd')}
                    </p>
                    <p className={clsx('text-xs font-semibold', event.type === 'match' ? 'text-red-300' : 'text-blue-300')}>
                      {format(parseISO(event.date), 'MMM')}
                    </p>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap mb-2">
                      <TypeBadge type={event.type} />
                      {isToday(parseISO(event.date)) && (
                        <span className="badge bg-orange-500/20 text-orange-400 border border-orange-500/30 animate-pulse-orange">Today</span>
                      )}
                    </div>
                    <h4 className="text-white font-semibold">{event.title}</h4>
                    {event.opponent && <p className="text-red-300 text-sm mt-0.5">vs {event.opponent}</p>}
                    {event.description && <p className="text-dark-400 text-sm mt-1 line-clamp-2">{event.description}</p>}

                    <div className="flex items-center gap-4 mt-3 flex-wrap">
                      <span className="text-dark-400 text-xs flex items-center gap-1.5">
                        <Clock size={12} /> {event.time} · {event.duration} min
                      </span>
                      <span className="text-dark-400 text-xs flex items-center gap-1.5">
                        <MapPin size={12} /> {event.location || 'TBA'}
                      </span>
                      <span className="text-dark-400 text-xs flex items-center gap-1.5">
                        <Users size={12} /> {event.confirmed?.length ?? 0}/{event.attendees?.length ?? 0} confirmed
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {upcoming.length === 0 && (
                <div className="card p-10 text-center">
                  <div className="text-4xl mb-3">📅</div>
                  <p className="text-dark-300 font-medium">No upcoming events</p>
                </div>
              )}
            </div>
          </div>

          {/* Past */}
          {past.length > 0 && (
            <div>
              <h3 className="text-dark-300 text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-dark-500 rounded-full" /> Past Events
              </h3>
              <div className="space-y-2">
                {past.map(event => (
                  <div key={event.id} className="card p-4 flex gap-3 opacity-60">
                    <div className="w-10 h-10 flex-shrink-0 bg-dark-700 rounded-xl flex flex-col items-center justify-center">
                      <p className="text-dark-300 text-sm font-bold leading-none">{format(parseISO(event.date), 'dd')}</p>
                      <p className="text-dark-500 text-xs">{format(parseISO(event.date), 'MMM')}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-dark-300 text-sm font-medium">{event.title}</p>
                      <p className="text-dark-500 text-xs mt-0.5">{event.time} · {event.location}</p>
                    </div>
                    <TypeBadge type={event.type} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* CALENDAR VIEW */}
      {view === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 card p-5">
            {/* Month nav */}
            <div className="flex items-center justify-between mb-4">
              <button onClick={() => setCalMonth(m => subMonths(m, 1))}
                className="p-2 rounded-xl text-dark-400 hover:text-white hover:bg-dark-700 transition-colors">
                <ChevronLeft size={18} />
              </button>
              <h3 className="text-white font-bold text-lg">{format(calMonth, 'MMMM yyyy')}</h3>
              <button onClick={() => setCalMonth(m => addMonths(m, 1))}
                className="p-2 rounded-xl text-dark-400 hover:text-white hover:bg-dark-700 transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Day names */}
            <div className="grid grid-cols-7 mb-2">
              {DAY_NAMES.map(d => (
                <div key={d} className="text-center text-dark-400 text-xs font-semibold py-2">{d}</div>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: startPad }).map((_, i) => <div key={`pad-${i}`} />)}
              {days.map(day => {
                const events = getEventsForDay(day)
                const isSelected = selectedDate && isSameDay(day, selectedDate)
                const isToday_ = isToday(day)
                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => setSelectedDate(day)}
                    className={clsx(
                      'relative aspect-square rounded-xl flex flex-col items-center justify-start pt-2 text-sm transition-all',
                      isSelected ? 'bg-orange-500 text-white' : isToday_ ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40' : 'hover:bg-dark-700 text-dark-300'
                    )}
                  >
                    <span className={clsx('font-semibold', isSelected ? 'text-white' : '')}>
                      {format(day, 'd')}
                    </span>
                    {events.length > 0 && (
                      <div className="flex gap-0.5 mt-1">
                        {events.slice(0, 2).map(e => (
                          <div key={e.id} className={clsx('w-1.5 h-1.5 rounded-full', isSelected ? 'bg-white' : e.type === 'match' ? 'bg-red-400' : 'bg-blue-400')} />
                        ))}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Selected day events */}
          <div className="card p-5">
            <h3 className="text-white font-semibold mb-4">
              {selectedDate ? format(selectedDate, 'EEEE, d MMM') : 'Select a date'}
            </h3>
            {selectedDate ? (
              selectedEvents.length > 0 ? (
                <div className="space-y-3">
                  {selectedEvents.map(e => (
                    <div key={e.id} className={clsx('p-4 rounded-xl border', e.type === 'match' ? 'bg-red-500/8 border-red-500/20' : 'bg-blue-500/8 border-blue-500/20')}>
                      <TypeBadge type={e.type} />
                      <p className="text-white font-semibold text-sm mt-2">{e.title}</p>
                      {e.opponent && <p className="text-red-300 text-xs">vs {e.opponent}</p>}
                      <div className="mt-2 space-y-1">
                        <p className="text-dark-400 text-xs flex items-center gap-1"><Clock size={10} /> {e.time}</p>
                        <p className="text-dark-400 text-xs flex items-center gap-1"><MapPin size={10} /> {e.location || 'TBA'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-dark-400 text-sm">No events this day</p>
                  <button onClick={() => setAddOpen(true)} className="btn-secondary mt-3 text-sm px-4 py-2">
                    <Plus size={14} className="inline mr-1" /> Add event
                  </button>
                </div>
              )
            ) : (
              <p className="text-dark-400 text-sm">Click on a day to see events</p>
            )}
          </div>
        </div>
      )}

      <AddEventModal open={addOpen} onClose={() => setAddOpen(false)} onAdd={addSchedule} />
    </div>
  )
}
