import { Link } from 'react-router-dom'
import {
  LayoutDashboard,
  Building2,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <aside className="flex flex-col justify-between border-r border-slate-800 bg-[#0b1329] text-slate-300 w-full lg:w-[260px] lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
      {/* Top Logo Section */}
      <div>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold font-['Space_Grotesk'] text-lg">
            A
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wide">AdminCore</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">Super Admin</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-6 px-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'dashboard' || item.id === 'companies' || item.id === 'users') {
                    setActiveTab(item.id)
                  }
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-left text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                <Icon size={18} className={isActive ? "text-white" : "text-slate-400"} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="px-4 py-6 border-t border-slate-800 space-y-1">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-left text-sm font-medium text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 cursor-pointer"
        >
          <ChevronLeft size={18} />
          <span>Collapse</span>
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-left text-sm font-medium text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 cursor-pointer"
        >
          <HelpCircle size={18} />
          <span>Help Center</span>
        </button>
        <Link
          to="/"
          className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-left text-sm font-medium text-slate-400 hover:bg-slate-800/50 hover:text-rose-400 cursor-pointer"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  )
}

export default Sidebar
