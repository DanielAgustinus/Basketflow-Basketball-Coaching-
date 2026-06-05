import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, User, ChevronRight, ArrowLeft } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store/useStore'

const ROLES = [
  { value: 'coach',           label: 'Head Coach',       icon: '🏆', desc: 'Manage the full team' },
  { value: 'assistant_coach', label: 'Assistant Coach',  icon: '📋', desc: 'Support coaching staff' },
  { value: 'captain',         label: 'Captain',          icon: '⭐', desc: 'Lead your teammates' },
  { value: 'player',          label: 'Player',           icon: '🏀', desc: 'Train and compete' },
  { value: 'manager',         label: 'Manager',          icon: '📊', desc: 'Handle logistics' },
]

const AVATARS = {
  coach: 'CO', assistant_coach: 'AC', captain: 'CA', player: 'PL', manager: 'MG'
}

export default function AuthPage() {
  const [mode, setMode] = useState('login') // login | register | role
  const [showPass, setShowPass] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const { login } = useStore()
  const navigate = useNavigate()

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleLogin = (e) => {
    e.preventDefault()
    login({
      id: 99,
      name: form.name || 'Coach Reza Pratama',
      email: form.email || 'reza@basketflow.id',
      role: 'coach',
      avatar: 'RP',
      color: 'orange',
    })
    navigate('/dashboard')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    setMode('role')
  }

  const handleRoleSelect = () => {
    if (!selectedRole) return
    login({
      id: 99,
      name: form.name || 'New User',
      email: form.email,
      role: selectedRole,
      avatar: AVATARS[selectedRole],
      color: selectedRole === 'coach' || selectedRole === 'assistant_coach' ? 'purple' : 'orange',
    })
    navigate('/dashboard')
  }

  const handleDemoLogin = (role) => {
    const demos = {
      coach:   { id: 1, name: 'Coach Reza Pratama', email: 'reza@demo.id', role: 'coach', avatar: 'RP', color: 'purple' },
      captain: { id: 2, name: 'Farhan Akbar', email: 'farhan@demo.id', role: 'captain', avatar: 'FA', color: 'orange' },
      player:  { id: 3, name: 'Dimas Surya', email: 'dimas@demo.id', role: 'player', avatar: 'DS', color: 'blue' },
    }
    login(demos[role])
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-dark-900 via-dark-900 to-orange-950/30 flex-col justify-between p-12">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-600/8 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-orange-500/3 rounded-full blur-3xl" />
        </div>

        {/* Basketball pattern */}
        <div className="absolute inset-0 opacity-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-orange-500/20"
              style={{
                width: `${120 + i * 80}px`,
                height: `${120 + i * 80}px`,
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/30">
              <span className="text-white font-black text-2xl">B</span>
            </div>
            <div>
              <h1 className="text-white font-black text-3xl">BasketFlow</h1>
              <p className="text-orange-400/80 text-sm font-medium">Basketball Team Management</p>
            </div>
          </div>
        </div>

        <div className="relative space-y-8">
          <div>
            <h2 className="text-white font-bold text-4xl leading-tight mb-4">
              Elevate your team<br />
              <span className="text-gradient">performance.</span>
            </h2>
            <p className="text-dark-300 text-lg leading-relaxed">
              Smart task management, training tracking, and team coordination — all in one powerful platform built for basketball.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '📋', label: 'Smart Tasks', desc: 'Assign & track player tasks' },
              { icon: '📊', label: 'Analytics', desc: 'Data-driven insights' },
              { icon: '🏋️', label: 'Training Hub', desc: 'Workout & drill logs' },
              { icon: '📅', label: 'Schedule', desc: 'Practice & match planning' },
            ].map(f => (
              <div key={f.label} className="bg-dark-800/50 border border-dark-700/40 rounded-xl p-4">
                <div className="text-2xl mb-2">{f.icon}</div>
                <p className="text-white font-semibold text-sm">{f.label}</p>
                <p className="text-dark-400 text-xs mt-0.5">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-dark-500 text-sm">© 2026 BasketFlow. Built for champions.</p>
      </div>

      {/* Right panel — auth form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">

            {/* LOGIN */}
            {mode === 'login' && (
              <motion.div
                key="login"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-8">
                  <div className="lg:hidden flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center">
                      <span className="text-white font-black text-sm">B</span>
                    </div>
                    <span className="text-white font-bold">BasketFlow</span>
                  </div>
                  <h2 className="text-white font-bold text-3xl mb-1">Welcome back</h2>
                  <p className="text-dark-400">Sign in to your team account</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="text-dark-300 text-sm font-medium block mb-1.5">Email</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
                      <input
                        type="email" placeholder="coach@team.id"
                        value={form.email} onChange={set('email')}
                        className="input pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-dark-300 text-sm font-medium block mb-1.5">Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
                      <input
                        type={showPass ? 'text' : 'password'} placeholder="••••••••"
                        value={form.password} onChange={set('password')}
                        className="input pl-10 pr-10"
                      />
                      <button type="button" onClick={() => setShowPass(!showPass)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200 transition-colors">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base">
                    Sign In <ChevronRight size={18} />
                  </button>
                </form>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-dark-700" />
                    <span className="text-dark-400 text-xs">or continue with</span>
                    <div className="flex-1 h-px bg-dark-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleDemoLogin('coach')}
                      className="flex items-center justify-center gap-2.5 bg-dark-800 border border-dark-700 hover:border-dark-500 hover:bg-dark-700 rounded-xl py-2.5 px-4 transition-all"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                      <span className="text-white text-sm font-medium">Google</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDemoLogin('player')}
                      className="flex items-center justify-center gap-2.5 bg-dark-800 border border-dark-700 hover:border-dark-500 hover:bg-dark-700 rounded-xl py-2.5 px-4 transition-all"
                    >
                      <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                      <span className="text-white text-sm font-medium">Apple</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-dark-700" />
                    <span className="text-dark-400 text-xs">or try a demo account</span>
                    <div className="flex-1 h-px bg-dark-700" />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { role: 'coach', label: 'Coach', icon: '🏆' },
                      { role: 'captain', label: 'Captain', icon: '⭐' },
                      { role: 'player', label: 'Player', icon: '🏀' },
                    ].map(d => (
                      <button
                        key={d.role}
                        onClick={() => handleDemoLogin(d.role)}
                        className="bg-dark-800 border border-dark-700 hover:border-orange-500/40 hover:bg-dark-700 rounded-xl py-3 px-2 text-center transition-all"
                      >
                        <div className="text-2xl mb-1">{d.icon}</div>
                        <p className="text-white text-xs font-medium">{d.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-center text-dark-400 text-sm mt-6">
                  No account?{' '}
                  <button onClick={() => setMode('register')} className="text-orange-400 hover:text-orange-300 font-medium transition-colors">
                    Create one
                  </button>
                </p>
              </motion.div>
            )}

            {/* REGISTER */}
            {mode === 'register' && (
              <motion.div
                key="register"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <button onClick={() => setMode('login')} className="flex items-center gap-2 text-dark-400 hover:text-white text-sm mb-6 transition-colors">
                  <ArrowLeft size={16} /> Back to login
                </button>
                <div className="mb-8">
                  <h2 className="text-white font-bold text-3xl mb-1">Create account</h2>
                  <p className="text-dark-400">Join your basketball team</p>
                </div>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="text-dark-300 text-sm font-medium block mb-1.5">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
                      <input type="text" placeholder="Ahmad Reza" value={form.name} onChange={set('name')} required className="input pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-dark-300 text-sm font-medium block mb-1.5">Email</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
                      <input type="email" placeholder="you@team.id" value={form.email} onChange={set('email')} required className="input pl-10" />
                    </div>
                  </div>
                  <div>
                    <label className="text-dark-300 text-sm font-medium block mb-1.5">Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
                      <input type={showPass ? 'text' : 'password'} placeholder="min 8 characters" value={form.password} onChange={set('password')} required className="input pl-10 pr-10" />
                      <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200 transition-colors">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base">
                    Continue — Choose Role <ChevronRight size={18} />
                  </button>
                </form>
                <p className="text-center text-dark-400 text-sm mt-6">
                  Already have an account?{' '}
                  <button onClick={() => setMode('login')} className="text-orange-400 hover:text-orange-300 font-medium transition-colors">Sign in</button>
                </p>
              </motion.div>
            )}

            {/* ROLE SELECT */}
            {mode === 'role' && (
              <motion.div
                key="role"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                <button onClick={() => setMode('register')} className="flex items-center gap-2 text-dark-400 hover:text-white text-sm mb-6 transition-colors">
                  <ArrowLeft size={16} /> Back
                </button>
                <div className="mb-6">
                  <h2 className="text-white font-bold text-3xl mb-1">Your role</h2>
                  <p className="text-dark-400">How do you contribute to the team?</p>
                </div>
                <div className="space-y-2 mb-6">
                  {ROLES.map(r => (
                    <button
                      key={r.value}
                      onClick={() => setSelectedRole(r.value)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                        selectedRole === r.value
                          ? 'bg-orange-500/15 border-orange-500/50 shadow-lg shadow-orange-500/10'
                          : 'bg-dark-800 border-dark-700 hover:border-dark-600'
                      }`}
                    >
                      <span className="text-2xl">{r.icon}</span>
                      <div className="flex-1">
                        <p className="text-white font-semibold">{r.label}</p>
                        <p className="text-dark-400 text-sm">{r.desc}</p>
                      </div>
                      {selectedRole === r.value && (
                        <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleRoleSelect}
                  disabled={!selectedRole}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Enter BasketFlow <ChevronRight size={18} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
