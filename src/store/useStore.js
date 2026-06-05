import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  TEAM_MEMBERS, SCHEDULES, ANNOUNCEMENTS,
  INITIAL_TASKS, QUOTES, SHOOTING_LOGS, SPRINT_LOGS
} from '../data/mockData'

const todayQuote = QUOTES[new Date().getDay() % QUOTES.length]

export const useStore = create(
  persist(
    (set, get) => ({
      // ── Auth ──────────────────────────────────────────────
      isAuthenticated: false,
      currentUser: null,
      login: (user) => set({ isAuthenticated: true, currentUser: user }),
      logout: () => set({ isAuthenticated: false, currentUser: null }),

      // ── Theme ─────────────────────────────────────────────
      theme: 'dark',
      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark'
        document.documentElement.classList.toggle('dark', next === 'dark')
        set({ theme: next })
      },

      // ── Navigation ────────────────────────────────────────
      sidebarOpen: true,
      toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),
      mobileSidebarOpen: false,
      setMobileSidebar: (v) => set({ mobileSidebarOpen: v }),

      // ── Team & Data ───────────────────────────────────────
      teamMembers: TEAM_MEMBERS,
      schedules: SCHEDULES,
      announcements: ANNOUNCEMENTS,
      tasks: INITIAL_TASKS,
      quote: todayQuote,
      shootingLogs: SHOOTING_LOGS,
      sprintLogs: SPRINT_LOGS,

      // ── Tasks ─────────────────────────────────────────────
      addTask: (task) => set(s => ({ tasks: [task, ...s.tasks] })),
      updateTask: (id, patch) =>
        set(s => ({ tasks: s.tasks.map(t => t.id === id ? { ...t, ...patch } : t) })),
      deleteTask: (id) => set(s => ({ tasks: s.tasks.filter(t => t.id !== id) })),
      moveTask: (id, status) =>
        set(s => ({ tasks: s.tasks.map(t => t.id === id ? { ...t, status } : t) })),
      toggleSubtask: (taskId, subId) =>
        set(s => ({
          tasks: s.tasks.map(t =>
            t.id === taskId
              ? { ...t, subtasks: t.subtasks.map(st => st.id === subId ? { ...st, done: !st.done } : st) }
              : t
          )
        })),

      // ── Schedule ──────────────────────────────────────────
      addSchedule: (s) => set(st => ({ schedules: [...st.schedules, s] })),

      // ── Announcements ─────────────────────────────────────
      addAnnouncement: (a) => set(s => ({ announcements: [a, ...s.announcements] })),

      // ── Training ──────────────────────────────────────────
      addShootingLog: (log) => set(s => ({ shootingLogs: [...s.shootingLogs, log] })),
      addSprintLog: (log) => set(s => ({ sprintLogs: [...s.sprintLogs, log] })),
    }),
    {
      name: 'basketflow-store',
      partialize: (s) => ({
        isAuthenticated: s.isAuthenticated,
        currentUser: s.currentUser,
        theme: s.theme,
        tasks: s.tasks,
        announcements: s.announcements,
        shootingLogs: s.shootingLogs,
        sprintLogs: s.sprintLogs,
      }),
    }
  )
)
