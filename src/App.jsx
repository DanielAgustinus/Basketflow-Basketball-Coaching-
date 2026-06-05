import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useStore } from './store/useStore'
import Layout from './components/layout/Layout'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import TasksPage from './pages/TasksPage'
import TrainingPage from './pages/TrainingPage'
import AnalyticsPage from './pages/AnalyticsPage'
import TeamPage from './pages/TeamPage'
import SchedulePage from './pages/SchedulePage'
import ProfilePage from './pages/ProfilePage'

function ProtectedApp() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="tasks"     element={<TasksPage />} />
        <Route path="training"  element={<TrainingPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="team"      element={<TeamPage />} />
        <Route path="schedule"  element={<SchedulePage />} />
        <Route path="profile"   element={<ProfilePage />} />
        <Route path="*"         element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  const { isAuthenticated, theme } = useStore()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <BrowserRouter>
      <Routes>
        {isAuthenticated ? (
          <Route path="/*" element={<ProtectedApp />} />
        ) : (
          <Route path="*" element={<AuthPage />} />
        )}
      </Routes>
    </BrowserRouter>
  )
}
