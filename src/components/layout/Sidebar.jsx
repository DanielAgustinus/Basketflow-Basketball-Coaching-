import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, CheckSquare, Dumbbell, BarChart3,
  Users, Calendar, User, LogOut, X, ChevronLeft
} from 'lucide-react'
import { useStore } from '../../store/useStore'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  { to: '/dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tasks',      icon: CheckSquare,     label: 'Tasks' },
  { to: '/training',   icon: Dumbbell,        label: 'Training' },
  { to: '/analytics',  icon: BarChart3,       label: 'Analytics' },
  { to: '/team',       icon: Users,           label: 'Team' },
  { to: '/schedule',   icon: Calendar,        label: 'Schedule' },
  { to: '/profile',    icon: User,            label: 'Profile' },
]

function SidebarContent({ onClose }) {
  const { currentUser, logout, sidebarOpen } = useStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-dark-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
            <span className="text-white font-black text-lg">B</span>
          </div>
          {(sidebarOpen || onClose) && (
            <div>
              <p className="text-white font-bold text-base leading-none">BasketFlow</p>
              <p className="text-dark-400 text-xs mt-0.5">Team Management</p>
            </div>
          )}
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1.5 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700 transition-colors">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Team badge */}
      {(sidebarOpen || onClose) && (
        <div className="mx-3 mt-4 mb-2 px-3 py-2.5 bg-orange-500/10 border border-orange-500/20 rounded-xl">
          <p className="text-orange-400 text-xs font-semibold uppercase tracking-wider">Active Team</p>
          <p className="text-white font-semibold text-sm mt-0.5">SMA Garuda Jakarta</p>
          <p className="text-dark-400 text-xs">Liga Pelajar 2026</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            {(sidebarOpen || onClose) && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-3 py-3 border-t border-dark-700/50">
        {(sidebarOpen || onClose) ? (
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl">
            <div className="w-8 h-8 bg-orange-500/20 border border-orange-500/40 rounded-full flex items-center justify-center text-orange-400 font-bold text-xs flex-shrink-0">
              {currentUser?.avatar ?? 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{currentUser?.name ?? 'User'}</p>
              <p className="text-dark-400 text-xs capitalize">{currentUser?.role?.replace('_', ' ') ?? ''}</p>
            </div>
            <button onClick={handleLogout} className="p-1.5 rounded-lg text-dark-400 hover:text-red-400 transition-colors" title="Logout">
              <LogOut size={15} />
            </button>
          </div>
        ) : (
          <button onClick={handleLogout} className="sidebar-link w-full justify-center text-red-400 hover:text-red-300">
            <LogOut size={18} />
          </button>
        )}
      </div>
    </div>
  )
}

export default function Sidebar() {
  const { sidebarOpen, mobileSidebarOpen, setMobileSidebar } = useStore()

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex flex-col h-screen sticky top-0 bg-dark-900 border-r border-dark-700/50 transition-all duration-300 flex-shrink-0 ${sidebarOpen ? 'w-60' : 'w-16'}`}>
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileSidebar(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 z-50 h-full w-72 bg-dark-900 border-r border-dark-700/50 flex flex-col lg:hidden"
            >
              <SidebarContent onClose={() => setMobileSidebar(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
