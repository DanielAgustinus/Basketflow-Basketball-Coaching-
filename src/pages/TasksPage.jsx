import { useState } from 'react'
import { useStore } from '../store/useStore'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { Plus, LayoutGrid, List, X, Check, Paperclip, Clock, GripVertical, Tag, RefreshCw, Bell, Upload, Trash2, Search } from 'lucide-react'
import { format, parseISO, isBefore, addDays } from 'date-fns'
import { motion, AnimatePresence } from 'framer-motion'
import { PriorityBadge, CategoryBadge } from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import Modal from '../components/ui/Modal'
import clsx from 'clsx'

const COLUMNS = [
  { id: 'todo',        label: 'To Do',       color: 'bg-dark-400', count_color: 'bg-dark-700 text-dark-300' },
  { id: 'in_progress', label: 'In Progress',  color: 'bg-orange-400', count_color: 'bg-orange-500/20 text-orange-400' },
  { id: 'done',        label: 'Done',         color: 'bg-green-400', count_color: 'bg-green-500/20 text-green-400' },
]

const CATEGORIES = ['shooting','defense','conditioning','nutrition','recovery','teamplay']

const PRIORITY_COLORS = {
  low: 'border-green-500/50 bg-green-500/15 text-green-400',
  medium: 'border-yellow-500/50 bg-yellow-500/15 text-yellow-400',
  high: 'border-orange-500/50 bg-orange-500/15 text-orange-400',
  urgent: 'border-red-500/50 bg-red-500/15 text-red-400',
}

function TaskModal({ open, onClose, task, onSave }) {
  const { teamMembers } = useStore()
  const defaultForm = {
    title: '', description: '', priority: 'medium', category: 'shooting',
    deadline: format(addDays(new Date(), 2), 'yyyy-MM-dd'),
    assignedTo: [], subtasks: [], tags: [],
    status: 'todo',
    recurring: 'none',
    reminder: 'none',
    attachments: [],
  }
  const [form, setForm] = useState(task ? { ...defaultForm, ...task, recurring: task.recurring ?? 'none', reminder: task.reminder ?? 'none' } : defaultForm)
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))
  const [newSub, setNewSub] = useState('')
  const [newTag, setNewTag] = useState('')
  const [tab, setTab] = useState('basic') // basic | assign | subtasks | extras

  const addSub = () => {
    if (!newSub.trim()) return
    setForm(f => ({ ...f, subtasks: [...f.subtasks, { id: `st${Date.now()}`, text: newSub.trim(), done: false }] }))
    setNewSub('')
  }

  const addTag = () => {
    const t = newTag.trim().toLowerCase()
    if (!t || form.tags.includes(t)) return
    setForm(f => ({ ...f, tags: [...f.tags, t] }))
    setNewTag('')
  }

  const removeTag = (tag) => setForm(f => ({ ...f, tags: f.tags.filter(x => x !== tag) }))

  const toggleAssignee = (id) => {
    setForm(f => ({
      ...f,
      assignedTo: f.assignedTo.includes(id)
        ? f.assignedTo.filter(x => x !== id)
        : [...f.assignedTo, id]
    }))
  }

  const addFakeAttachment = () => {
    const types = [
      { name: 'defensive_playbook.pdf', type: 'pdf', size: '2.4 MB' },
      { name: 'drill_video_week3.mp4', type: 'video', size: '18.7 MB' },
      { name: 'court_diagram.png', type: 'image', size: '842 KB' },
    ]
    const pick = types[Math.floor(Math.random() * types.length)]
    setForm(f => ({
      ...f,
      attachments: [...f.attachments, { id: `att${Date.now()}`, ...pick }]
    }))
  }

  const removeAttachment = (id) => setForm(f => ({ ...f, attachments: f.attachments.filter(a => a.id !== id) }))

  const handleSave = () => {
    if (!form.title.trim()) return
    onSave({ ...form, id: form.id ?? `t${Date.now()}`, createdAt: form.createdAt ?? new Date().toISOString(), createdBy: 1 })
    onClose()
  }

  const TABS = [
    { id: 'basic', label: 'Basic' },
    { id: 'assign', label: 'Assign' },
    { id: 'subtasks', label: `Checklist${form.subtasks.length > 0 ? ` (${form.subtasks.length})` : ''}` },
    { id: 'extras', label: 'Extras' },
  ]

  return (
    <Modal open={open} onClose={onClose} title={task ? 'Edit Task' : 'New Task'} size="lg">
      <div className="space-y-4">
        {/* Priority quick select */}
        <div className="flex gap-2">
          {['low','medium','high','urgent'].map(p => (
            <button
              key={p}
              type="button"
              onClick={() => setForm(f => ({ ...f, priority: p }))}
              className={clsx(
                'flex-1 py-1.5 rounded-lg border text-xs font-semibold capitalize transition-all',
                form.priority === p ? PRIORITY_COLORS[p] : 'border-dark-700 text-dark-500 hover:text-dark-300'
              )}
            >
              {p === 'urgent' && '🔴 '}
              {p === 'high' && '🟠 '}
              {p === 'medium' && '🟡 '}
              {p === 'low' && '🟢 '}
              {p}
            </button>
          ))}
        </div>

        {/* Title */}
        <div>
          <input
            value={form.title} onChange={set('title')}
            placeholder="Task title... (required)"
            className="input text-base font-medium"
            autoFocus
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-dark-900 p-1 rounded-xl">
          {TABS.map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={clsx(
                'flex-1 py-1.5 text-xs font-medium rounded-lg transition-all',
                tab === t.id ? 'bg-orange-500 text-white' : 'text-dark-400 hover:text-white'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* BASIC TAB */}
        {tab === 'basic' && (
          <div className="space-y-4">
            <div>
              <label className="text-dark-300 text-xs font-medium block mb-1.5">Description</label>
              <textarea
                value={form.description} onChange={set('description')}
                rows={3} placeholder="Details, instructions, notes..."
                className="input resize-none text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-dark-300 text-xs font-medium block mb-1.5">Category</label>
                <select value={form.category} onChange={set('category')} className="input text-sm">
                  {CATEGORIES.map(c => (
                    <option key={c} value={c} className="bg-dark-800 capitalize">{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-dark-300 text-xs font-medium block mb-1.5">Status</label>
                <select value={form.status} onChange={set('status')} className="input text-sm">
                  {['todo','in_progress','done'].map(s => (
                    <option key={s} value={s} className="bg-dark-800">{s.replace('_',' ')}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="text-dark-300 text-xs font-medium block mb-1.5">Deadline</label>
              <input type="date" value={form.deadline} onChange={set('deadline')} className="input text-sm" />
            </div>
          </div>
        )}

        {/* ASSIGN TAB */}
        {tab === 'assign' && (
          <div className="space-y-3">
            <p className="text-dark-400 text-xs">{form.assignedTo.length} member{form.assignedTo.length !== 1 ? 's' : ''} selected</p>
            <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
              {teamMembers.map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleAssignee(m.id)}
                  className={clsx(
                    'flex items-center gap-3 p-3 rounded-xl border transition-all text-left',
                    form.assignedTo.includes(m.id)
                      ? 'bg-orange-500/15 border-orange-500/40'
                      : 'bg-dark-900 border-dark-700 hover:border-dark-600'
                  )}
                >
                  <Avatar initials={m.avatar} color={m.color} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className={clsx('text-sm font-medium', form.assignedTo.includes(m.id) ? 'text-orange-300' : 'text-white')}>
                      {m.name}
                    </p>
                    <p className="text-dark-400 text-xs capitalize">{m.role.replace('_', ' ')} · {m.position ?? ''}</p>
                  </div>
                  {form.assignedTo.includes(m.id) && (
                    <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={11} className="text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* SUBTASKS TAB */}
        {tab === 'subtasks' && (
          <div className="space-y-3">
            <div className="space-y-2 max-h-52 overflow-y-auto">
              {form.subtasks.length === 0 && (
                <p className="text-dark-500 text-sm text-center py-4">No checklist items yet</p>
              )}
              <AnimatePresence>
                {form.subtasks.map((st, i) => (
                  <motion.div
                    key={st.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 bg-dark-900 rounded-xl px-3 py-2.5"
                  >
                    <div className="w-4 h-4 rounded border border-dark-500 flex-shrink-0" />
                    <span className="text-dark-200 text-sm flex-1">{st.text}</span>
                    <button
                      type="button"
                      onClick={() => setForm(f => ({ ...f, subtasks: f.subtasks.filter((_, j) => j !== i) }))}
                      className="text-dark-600 hover:text-red-400 transition-colors flex-shrink-0"
                    >
                      <X size={14} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <div className="flex gap-2">
              <input
                value={newSub} onChange={e => setNewSub(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSub() } }}
                placeholder="Add checklist item... (Enter to add)"
                className="input text-sm flex-1"
              />
              <button type="button" onClick={addSub} className="btn-secondary px-3">
                <Plus size={16} />
              </button>
            </div>
          </div>
        )}

        {/* EXTRAS TAB */}
        {tab === 'extras' && (
          <div className="space-y-5">
            {/* Recurring */}
            <div>
              <label className="text-dark-300 text-xs font-medium flex items-center gap-1.5 mb-2">
                <RefreshCw size={13} className="text-orange-400" /> Recurring Task
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['none','daily','weekly','monthly'].map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, recurring: r }))}
                    className={clsx(
                      'py-2 rounded-xl border text-xs font-medium capitalize transition-all',
                      form.recurring === r
                        ? 'bg-orange-500/20 border-orange-500/50 text-orange-300'
                        : 'bg-dark-900 border-dark-700 text-dark-400 hover:border-dark-600'
                    )}
                  >
                    {r === 'none' ? 'None' : r}
                  </button>
                ))}
              </div>
            </div>

            {/* Reminder */}
            <div>
              <label className="text-dark-300 text-xs font-medium flex items-center gap-1.5 mb-2">
                <Bell size={13} className="text-orange-400" /> Reminder
              </label>
              <select value={form.reminder} onChange={set('reminder')} className="input text-sm">
                <option value="none" className="bg-dark-800">No reminder</option>
                <option value="1h" className="bg-dark-800">1 hour before deadline</option>
                <option value="3h" className="bg-dark-800">3 hours before deadline</option>
                <option value="1d" className="bg-dark-800">1 day before deadline</option>
                <option value="3d" className="bg-dark-800">3 days before deadline</option>
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className="text-dark-300 text-xs font-medium flex items-center gap-1.5 mb-2">
                <Tag size={13} className="text-orange-400" /> Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {form.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1.5 bg-dark-700 text-dark-200 px-2.5 py-1 rounded-full text-xs font-medium">
                    #{tag}
                    <button type="button" onClick={() => removeTag(tag)} className="text-dark-400 hover:text-red-400 transition-colors">
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newTag} onChange={e => setNewTag(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
                  placeholder="Add tag... (e.g. defense, urgent)"
                  className="input text-sm flex-1"
                />
                <button type="button" onClick={addTag} className="btn-secondary px-3">
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Attachments */}
            <div>
              <label className="text-dark-300 text-xs font-medium flex items-center gap-1.5 mb-2">
                <Paperclip size={13} className="text-orange-400" /> Attachments
              </label>
              <div className="space-y-2 mb-3">
                {form.attachments.map(att => (
                  <div key={att.id} className="flex items-center gap-3 bg-dark-900 rounded-xl px-3 py-2.5">
                    <span className="text-xl flex-shrink-0">
                      {att.type === 'pdf' ? '📄' : att.type === 'video' ? '🎬' : att.type === 'image' ? '🖼️' : '📎'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium truncate">{att.name}</p>
                      <p className="text-dark-500 text-xs">{att.size}</p>
                    </div>
                    <button type="button" onClick={() => removeAttachment(att.id)} className="text-dark-500 hover:text-red-400 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addFakeAttachment}
                className="w-full flex flex-col items-center justify-center gap-2 py-5 rounded-xl border-2 border-dashed border-dark-700 hover:border-orange-500/40 hover:bg-orange-500/5 transition-all text-dark-400 hover:text-orange-400"
              >
                <Upload size={20} />
                <span className="text-sm font-medium">Click to upload or drag & drop</span>
                <span className="text-xs">Video, PDF, Image (max 50MB)</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!form.title.trim()}
            className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Check size={16} /> {task ? 'Update Task' : 'Create Task'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

function TaskCard({ task, index, onClick }) {
  const { teamMembers, toggleSubtask } = useStore()
  const assignees = teamMembers.filter(m => task.assignedTo.includes(m.id))
  const doneSubtasks = task.subtasks.filter(s => s.done).length
  const isOverdue = task.status !== 'done' && isBefore(parseISO(task.deadline), new Date())

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={clsx(
            'card p-4 cursor-pointer group transition-all duration-150',
            snapshot.isDragging ? 'shadow-2xl shadow-orange-500/20 rotate-1 border-orange-500/40' : 'hover:border-orange-500/30'
          )}
          onClick={onClick}
        >
          <div className="flex items-start gap-2 mb-3">
            <div {...provided.dragHandleProps} className="text-dark-600 hover:text-dark-400 mt-0.5 flex-shrink-0 cursor-grab active:cursor-grabbing">
              <GripVertical size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap gap-1.5 mb-2">
                <PriorityBadge priority={task.priority} />
                <CategoryBadge category={task.category} />
              </div>
              <p className={clsx('text-sm font-semibold leading-snug', task.status === 'done' ? 'line-through text-dark-400' : 'text-white')}>
                {task.title}
              </p>
            </div>
          </div>

          {/* Progress bar if subtasks */}
          {task.subtasks.length > 0 && (
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-dark-400">Progress</span>
                <span className="text-dark-300">{doneSubtasks}/{task.subtasks.length}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${task.subtasks.length ? (doneSubtasks / task.subtasks.length) * 100 : 0}%` }} />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            {/* Deadline */}
            <span className={clsx('text-xs flex items-center gap-1', isOverdue ? 'text-red-400' : 'text-dark-400')}>
              <Clock size={11} />
              {isOverdue ? 'Overdue · ' : ''}{format(parseISO(task.deadline), 'MMM d')}
            </span>

            {/* Assignees */}
            <div className="flex items-center -space-x-2">
              {assignees.slice(0, 3).map(m => (
                <Avatar key={m.id} initials={m.avatar} color={m.color} size="sm" className="ring-2 ring-dark-800" />
              ))}
              {assignees.length > 3 && (
                <div className="w-7 h-7 rounded-full bg-dark-700 border-2 border-dark-800 flex items-center justify-center text-xs text-dark-300 font-medium">
                  +{assignees.length - 3}
                </div>
              )}
            </div>
          </div>

          {(task.attachments?.length > 0 || task.recurring !== 'none' || task.tags?.length > 0 || task.reminder !== 'none') && (
            <div className="mt-2 flex items-center gap-2.5 flex-wrap">
              {task.attachments?.length > 0 && (
                <span className="flex items-center gap-1 text-dark-500 text-xs">
                  <Paperclip size={10} /> {task.attachments.length}
                </span>
              )}
              {task.recurring && task.recurring !== 'none' && (
                <span className="flex items-center gap-1 text-blue-400/70 text-xs">
                  <RefreshCw size={10} /> {task.recurring}
                </span>
              )}
              {task.reminder && task.reminder !== 'none' && (
                <span className="flex items-center gap-1 text-purple-400/70 text-xs">
                  <Bell size={10} />
                </span>
              )}
              {task.tags?.slice(0, 2).map(tag => (
                <span key={tag} className="text-dark-500 text-xs">#{tag}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </Draggable>
  )
}

function TaskDetailModal({ task, open, onClose, onEdit, onDelete }) {
  const { toggleSubtask, updateTask, teamMembers } = useStore()
  if (!task) return null

  const assignees = teamMembers.filter(m => task.assignedTo.includes(m.id))
  const doneCount = task.subtasks.filter(s => s.done).length
  const isOverdue = task.status !== 'done' && task.deadline && isBefore(parseISO(task.deadline), new Date())

  return (
    <Modal open={open} onClose={onClose} title="Task Details" size="lg">
      <div className="space-y-5">
        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            <PriorityBadge priority={task.priority} />
            <CategoryBadge category={task.category} />
            <span className={clsx('badge border', {
              'bg-dark-600 text-dark-300 border-dark-500': task.status === 'todo',
              'bg-orange-500/20 text-orange-400 border-orange-500/30': task.status === 'in_progress',
              'bg-green-500/20 text-green-400 border-green-500/30': task.status === 'done',
              'bg-red-500/20 text-red-400 border-red-500/30': isOverdue,
            })}>
              {isOverdue ? 'overdue' : task.status.replace('_',' ')}
            </span>
            {task.recurring && task.recurring !== 'none' && (
              <span className="badge bg-blue-500/20 text-blue-400 border border-blue-500/30">
                <RefreshCw size={10} /> {task.recurring}
              </span>
            )}
          </div>
          <h3 className="text-white font-bold text-xl leading-tight">{task.title}</h3>
          {task.description && <p className="text-dark-300 text-sm mt-2 leading-relaxed">{task.description}</p>}
        </div>

        <div className="flex gap-6 text-sm flex-wrap">
          {task.deadline && (
            <div>
              <p className="text-dark-400 text-xs mb-0.5">Deadline</p>
              <p className={clsx('font-medium', isOverdue ? 'text-red-400' : 'text-white')}>
                {format(parseISO(task.deadline), 'EEEE, d MMM yyyy')}
              </p>
            </div>
          )}
          {task.reminder && task.reminder !== 'none' && (
            <div>
              <p className="text-dark-400 text-xs mb-0.5">Reminder</p>
              <p className="text-white font-medium flex items-center gap-1">
                <Bell size={13} className="text-orange-400" />
                {task.reminder === '1h' ? '1 hour' : task.reminder === '3h' ? '3 hours' : task.reminder === '1d' ? '1 day' : '3 days'} before
              </p>
            </div>
          )}
        </div>

        {/* Tags */}
        {task.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {task.tags.map(tag => (
              <span key={tag} className="bg-dark-700 text-dark-300 px-2.5 py-0.5 rounded-full text-xs font-medium">#{tag}</span>
            ))}
          </div>
        )}

        {/* Assignees */}
        {assignees.length > 0 && (
          <div>
            <p className="text-dark-400 text-xs mb-2">Assigned To ({assignees.length})</p>
            <div className="flex flex-wrap gap-2">
              {assignees.map(m => (
                <div key={m.id} className="flex items-center gap-2 bg-dark-900 rounded-lg px-3 py-1.5">
                  <Avatar initials={m.avatar} color={m.color} size="sm" />
                  <span className="text-dark-200 text-sm">{m.name.split(' ')[0]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Subtasks */}
        {task.subtasks.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-dark-400 text-xs">Checklist ({doneCount}/{task.subtasks.length})</p>
              <span className="text-orange-400 text-xs font-semibold">
                {task.subtasks.length ? Math.round((doneCount / task.subtasks.length) * 100) : 0}%
              </span>
            </div>
            <div className="progress-bar mb-3">
              <div className="progress-fill" style={{ width: `${task.subtasks.length ? (doneCount / task.subtasks.length) * 100 : 0}%` }} />
            </div>
            <div className="space-y-2">
              {task.subtasks.map(st => (
                <button
                  key={st.id}
                  onClick={() => toggleSubtask(task.id, st.id)}
                  className="w-full flex items-center gap-3 p-3 bg-dark-900 rounded-xl hover:bg-dark-800 transition-colors text-left"
                >
                  <div className={clsx('w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 transition-all',
                    st.done ? 'bg-orange-500 border-orange-500' : 'border-dark-500')}>
                    {st.done && <Check size={12} className="text-white" />}
                  </div>
                  <span className={clsx('text-sm', st.done ? 'line-through text-dark-400' : 'text-white')}>
                    {st.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Attachments */}
        {task.attachments?.length > 0 && (
          <div>
            <p className="text-dark-400 text-xs mb-2">Attachments ({task.attachments.length})</p>
            <div className="space-y-2">
              {task.attachments.map(att => (
                <div key={att.id} className="flex items-center gap-3 bg-dark-900 rounded-xl px-3 py-2.5">
                  <span className="text-xl">{att.type === 'pdf' ? '📄' : att.type === 'video' ? '🎬' : '🖼️'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{att.name}</p>
                    <p className="text-dark-500 text-xs">{att.size}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2 flex-wrap">
          <button
            onClick={() => {
              updateTask(task.id, { status: task.status === 'done' ? 'todo' : 'done' })
              onClose()
            }}
            className={clsx('flex-1 py-2.5 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 text-sm',
              task.status === 'done'
                ? 'bg-dark-700 hover:bg-dark-600 text-white'
                : 'bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30'
            )}
          >
            <Check size={15} />
            {task.status === 'done' ? 'Mark Undone' : 'Mark Complete'}
          </button>
          <button
            onClick={() => onEdit?.(task)}
            className="py-2.5 px-4 rounded-xl bg-dark-700 hover:bg-dark-600 text-white font-semibold text-sm transition-all"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete?.(task.id)}
            className="py-2.5 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default function TasksPage() {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useStore()
  const [view, setView] = useState('kanban')
  const [createOpen, setCreateOpen] = useState(false)
  const [detailTask, setDetailTask] = useState(null)
  const [editTask, setEditTask] = useState(null)
  const [filterPriority, setFilterPriority] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [search, setSearch] = useState('')

  const filteredTasks = tasks.filter(t => {
    if (filterPriority !== 'all' && t.priority !== filterPriority) return false
    if (filterCategory !== 'all' && t.category !== filterCategory) return false
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.description?.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const onDragEnd = (result) => {
    if (!result.destination) return
    const { draggableId, destination } = result
    moveTask(draggableId, destination.droppableId)
  }

  const handleCreate = (task) => addTask(task)
  const handleUpdate = (task) => updateTask(task.id, task)

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-white font-bold text-xl">Task Board</h2>
            <p className="text-dark-400 text-sm">
              {tasks.filter(t => t.status === 'done').length}/{tasks.length} completed ·{' '}
              <span className="text-red-400">{tasks.filter(t => t.priority === 'urgent').length} urgent</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            {/* View toggle */}
            <div className="flex bg-dark-800 border border-dark-700 rounded-xl p-1">
              {[
                { v: 'kanban', icon: LayoutGrid },
                { v: 'list',   icon: List },
              ].map(({ v, icon: Icon }) => (
                <button key={v} onClick={() => setView(v)}
                  className={clsx('p-1.5 rounded-lg transition-colors', view === v ? 'bg-orange-500 text-white' : 'text-dark-400 hover:text-white')}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
            <button onClick={() => setCreateOpen(true)} className="btn-primary flex items-center gap-2">
              <Plus size={16} /> New Task
            </button>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="flex gap-2 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search tasks..." className="input pl-9 text-sm py-2"
            />
          </div>
          <select
            value={filterPriority}
            onChange={e => setFilterPriority(e.target.value)}
            className="bg-dark-800 border border-dark-700 text-dark-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-orange-500/50"
          >
            <option value="all">All priorities</option>
            {['urgent','high','medium','low'].map(p => (
              <option key={p} value={p} className="capitalize bg-dark-800">{p}</option>
            ))}
          </select>
          <select
            value={filterCategory}
            onChange={e => setFilterCategory(e.target.value)}
            className="bg-dark-800 border border-dark-700 text-dark-300 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-orange-500/50"
          >
            <option value="all">All categories</option>
            {CATEGORIES.map(c => (
              <option key={c} value={c} className="capitalize bg-dark-800">{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Kanban */}
      {view === 'kanban' && (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {COLUMNS.map(col => {
              const colTasks = filteredTasks.filter(t => t.status === col.id)
              return (
                <div key={col.id} className="flex flex-col gap-3">
                  {/* Column header */}
                  <div className="flex items-center gap-2.5 px-1">
                    <div className={`w-2 h-2 rounded-full ${col.color}`} />
                    <h3 className="text-white font-semibold text-sm">{col.label}</h3>
                    <span className={clsx('ml-auto text-xs font-bold px-2 py-0.5 rounded-full', col.count_color)}>
                      {colTasks.length}
                    </span>
                  </div>

                  <Droppable droppableId={col.id}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={clsx(
                          'flex flex-col gap-3 min-h-32 p-2 rounded-2xl border-2 border-dashed transition-all duration-150',
                          snapshot.isDraggingOver ? 'border-orange-500/40 bg-orange-500/5' : 'border-transparent'
                        )}
                      >
                        {colTasks.map((task, i) => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            index={i}
                            onClick={() => setDetailTask(task)}
                          />
                        ))}
                        {provided.placeholder}
                        <button
                          onClick={() => setCreateOpen(true)}
                          className="flex items-center gap-2 text-dark-500 hover:text-dark-300 text-sm py-2 px-3 rounded-xl border border-dashed border-dark-700 hover:border-dark-500 transition-all"
                        >
                          <Plus size={14} /> Add task
                        </button>
                      </div>
                    )}
                  </Droppable>
                </div>
              )
            })}
          </div>
        </DragDropContext>
      )}

      {/* List view */}
      {view === 'list' && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-700">
                {['Task','Priority','Category','Deadline','Status'].map(h => (
                  <th key={h} className="text-left text-dark-400 text-xs font-semibold uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map(task => (
                <tr
                  key={task.id}
                  onClick={() => setDetailTask(task)}
                  className="border-b border-dark-700/40 hover:bg-dark-700/30 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <p className={clsx('text-sm font-medium', task.status === 'done' ? 'line-through text-dark-400' : 'text-white')}>
                      {task.title}
                    </p>
                  </td>
                  <td className="px-4 py-3"><PriorityBadge priority={task.priority} /></td>
                  <td className="px-4 py-3"><CategoryBadge category={task.category} /></td>
                  <td className="px-4 py-3 text-dark-300 text-sm">{format(parseISO(task.deadline), 'MMM d')}</td>
                  <td className="px-4 py-3">
                    <span className={clsx('badge border capitalize', {
                      'bg-dark-600 text-dark-300 border-dark-500': task.status === 'todo',
                      'bg-orange-500/20 text-orange-400 border-orange-500/30': task.status === 'in_progress',
                      'bg-green-500/20 text-green-400 border-green-500/30': task.status === 'done',
                    })}>
                      {task.status.replace('_',' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create modal */}
      <TaskModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSave={handleCreate}
      />

      {/* Edit modal */}
      <TaskModal
        open={!!editTask}
        task={editTask}
        onClose={() => setEditTask(null)}
        onSave={handleUpdate}
      />

      {/* Detail modal */}
      <TaskDetailModal
        open={!!detailTask}
        task={detailTask}
        onClose={() => setDetailTask(null)}
        onEdit={(t) => { setDetailTask(null); setEditTask(t) }}
        onDelete={(id) => { deleteTask(id); setDetailTask(null) }}
      />
    </div>
  )
}
