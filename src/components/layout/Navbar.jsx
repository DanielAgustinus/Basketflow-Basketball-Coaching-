import { Menu, Bell, Sun, Moon, Search, ChevronLeft } from 'lucide-react'
import { useStore } from '../../store/useStore'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/tasks':     'Tasks Board',
  '/training':  'Training Hub',
  '/analytics': 'Analytics',
  '/team':      'Team',
  '/schedule':  'Schedule',
  '/profile':   'Profile',
}

export default function Navbar() {
  const { theme, toggleTheme, toggleSidebar, setMobileSidebar, sidebarOpen } = useStore()
  const [notifOpen, setNotifOpen] = useState(false)
  const location = useLocation()
  const title = PAGE_TITLES[location.pathname] ?? 'BasketFlow'

  return (
    <header className="h-14 flex items-center justify-between px-4 lg:px-6 bg-dark-900/80 backdrop-blur-sm border-b border-dark-700/50 sticky top-0 z-30 flex-shrink-0">
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile menu */}
        <button
          onClick={() => setMobileSidebar(true)}
          className="p-2 rounded-xl text-dark-400 hover:text-white hover:bg-dark-700 transition-colors lg:hidden"
        >
          <Menu size={20} />
        </button>
        {/* Desktop toggle */}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-xl text-dark-400 hover:text-white hover:bg-dark-700 transition-colors hidden lg:flex"
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {sidebarOpen ? <ChevronLeft size={18} /> : <Menu size={18} />}
        </button>
        <h1 className="text-white font-semibold text-base">{title}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-1">
        {/* Search */}
        <button className="p-2 rounded-xl text-dark-400 hover:text-white hover:bg-dark-700 transition-colors">
          <Search size={18} />
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl text-dark-400 hover:text-white hover:bg-dark-700 transition-colors"
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 rounded-xl text-dark-400 hover:text-white hover:bg-dark-700 transition-colors relative"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full animate-pulse-orange" />
          </button>

          {notifOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-12 w-80 bg-dark-800 border border-dark-700 rounded-2xl shadow-2xl z-20 overflow-hidden">
                <div className="px-4 py-3 border-b border-dark-700">
                  <p className="text-white font-semibold">Notifications</p>
                </div>
                <div className="py-2 max-h-80 overflow-y-auto">
                  {[
                    { icon: '🏀', text: 'Practice tomorrow 07:00 at GOR Gelora', time: '2h ago' },
                    { icon: '✅', text: 'Farhan completed "Shooting drill"', time: '4h ago' },
                    { icon: '📢', text: 'Coach Reza posted an announcement', time: '6h ago' },
                    { icon: '⚡', text: 'Match vs SMA Bintang in 3 days', time: '1d ago' },
                  ].map((n, i) => (
                    <div key={i} className="px-4 py-3 hover:bg-dark-700/50 transition-colors cursor-pointer flex gap-3">
                      <span className="text-lg flex-shrink-0">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm">{n.text}</p>
                        <p className="text-dark-400 text-xs mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-dark-700">
                  <button className="text-orange-400 text-sm font-medium hover:text-orange-300 transition-colors">
                    Mark all as read
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
