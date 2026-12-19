import { Outlet, Link, useNavigate } from 'react-router-dom'
import { Camera, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Layout() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('mf_logged_in')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-semibold text-gray-900">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white">
              <Camera className="h-4 w-4" />
            </div>
            <span>Mantra Foto</span>
            <span className="ml-1 rounded-full bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-700">
              Prototype
            </span>
          </Link>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="text-sm text-gray-500">Akun Demo</span>
            <button onClick={handleLogout} className="btn-secondary !px-3 !py-1.5 text-xs">
              <LogOut className="h-3.5 w-3.5" />
              Keluar
            </button>
          </div>

          <button
            className="sm:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3 sm:hidden">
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
        Prototype Mantra Foto · Siap di-deploy ke Cloudflare Pages
      </footer>
    </div>
  )
}
