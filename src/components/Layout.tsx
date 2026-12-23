import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { Camera, LogOut, Menu, X, History, Home } from 'lucide-react'
import { useState } from 'react'
import { logout } from '../lib/auth'
import { APP_NAME } from '../config'

export default function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const nav = [
    { to: '/', label: 'Beranda', icon: Home },
    { to: '/history', label: 'Riwayat', icon: History },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold text-gray-900">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white">
              <Camera className="h-4 w-4" />
            </div>
            <span>{APP_NAME}</span>
          </Link>

          <nav className="hidden items-center gap-1 sm:flex">
            {nav.map((item) => {
              const active = location.pathname === item.to
              const Icon = item.icon
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    active ? 'bg-brand-50 text-brand-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
            <button onClick={handleLogout} className="btn-secondary !ml-2 !px-3 !py-1.5 text-xs">
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </nav>

          <button
            className="sm:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="space-y-1 border-t border-gray-100 bg-white px-4 py-3 sm:hidden">
            {nav.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
            <button onClick={handleLogout} className="btn-secondary w-full">
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
        {APP_NAME} · Penggunaan pribadi
      </footer>
    </div>
  )
}
