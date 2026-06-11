import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { RootState } from '../store'

export default function Sidebar() {
  const location = useLocation()
  const { user } = useSelector((state: RootState) => state.auth)

  const isActive = (path: string) => location.pathname === path

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/trip-planner', label: 'Trip Planner' },
    { path: '/destinations', label: 'Destinations' },
    { path: '/budget-tracker', label: 'Budget' },
    { path: '/packing-list', label: 'Packing' },
    { path: '/travel-journal', label: 'Journal' },
    { path: '/profile', label: 'Profile' },
  ]

  const adminItems = user?.role === 'admin' ? [{ path: '/admin', label: 'Admin Panel' }] : []

  return (
    <aside className="w-64 bg-gray-900 text-white shadow-lg hidden md:block">
      <div className="p-6">
        <h2 className="text-2xl font-bold">✈️ Travel</h2>
      </div>
      <nav className="px-4 py-6 space-y-2">
        {[...menuItems, ...adminItems].map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-2 rounded-lg transition ${
              isActive(item.path)
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
