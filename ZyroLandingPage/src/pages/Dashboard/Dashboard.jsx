import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  TrendingUp,
  Users as UsersIcon,
  Building,
  Activity,
  Plus,
  Filter,
  Download,
  Upload,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  AlertTriangle,
  Image as ImageIcon,
  Mail,
  Phone,
  Lock,
  Search,
  Bell,
  HelpCircle,
  MoreHorizontal,
  PlusCircle,
  Trash2,
  RefreshCw,
  LogOut
} from 'lucide-react'

// Mock data for Companies list
const initialCompanies = [
  { id: 1, name: 'TechFlow Solutions', domain: 'app.techflow.io', industry: 'Software', employees: 1240, plan: 'Enterprise', status: 'Active', created: 'Oct 12, 2023', initials: 'TF', color: 'bg-blue-500/10 text-blue-400' },
  { id: 2, name: 'Starlight Logistics', domain: 'starlight.admincore.com', industry: 'Supply Chain', employees: 850, plan: 'Pro', status: 'Active', created: 'Nov 04, 2023', initials: 'SL', color: 'bg-emerald-500/10 text-emerald-400' },
  { id: 3, name: 'Nexus Media', domain: 'nexus.agency', industry: 'Marketing', employees: 120, plan: 'Starter', status: 'Trial', created: 'Jan 15, 2024', initials: 'NM', color: 'bg-amber-500/10 text-amber-400' },
  { id: 4, name: 'EcoHealth Partners', domain: 'portal.ecohealth.org', industry: 'Healthcare', employees: 3500, plan: 'Enterprise', status: 'Suspended', created: 'Feb 28, 2023', initials: 'EH', color: 'bg-rose-500/10 text-rose-400' },
  { id: 5, name: 'Quantum Financial', domain: 'qfin.app', industry: 'Finance', employees: 450, plan: 'Pro', status: 'Active', created: 'Mar 10, 2024', initials: 'QF', color: 'bg-indigo-500/10 text-indigo-400' },
  { id: 6, name: 'Apex Manufacturing', domain: 'apex.mfg', industry: 'Manufacturing', employees: 2100, plan: 'Enterprise', status: 'Active', created: 'Apr 05, 2023', initials: 'AM', color: 'bg-cyan-500/10 text-cyan-400' },
  { id: 7, name: 'Velocity Retail', domain: 'shop.velocity.co', industry: 'Retail', employees: 85, plan: 'Starter', status: 'Active', created: 'May 12, 2024', initials: 'VR', color: 'bg-purple-500/10 text-purple-400' },
  { id: 8, name: 'Orbit Aerospace', domain: 'orbit.aero', industry: 'Aerospace', employees: 5000, plan: 'Enterprise', status: 'Suspended', created: 'Jun 14, 2022', initials: 'OA', color: 'bg-sky-500/10 text-sky-400' },
  { id: 9, name: 'Pioneer Education', domain: 'edu.pioneer.net', industry: 'Education', employees: 320, plan: 'Pro', status: 'Trial', created: 'Jul 01, 2024', initials: 'PE', color: 'bg-orange-500/10 text-orange-400' },
  { id: 10, name: 'Crest Real Estate', domain: 'crest.realty', industry: 'Real Estate', employees: 45, plan: 'Starter', status: 'Active', created: 'Aug 19, 2023', initials: 'CR', color: 'bg-teal-500/10 text-teal-400' },
  { id: 11, name: 'Horizon Energy', domain: 'horizon.energy', industry: 'Energy', employees: 1900, plan: 'Enterprise', status: 'Active', created: 'Sep 08, 2022', initials: 'HE', color: 'bg-green-500/10 text-green-400' }
]

// Mock data for Users list
const initialUsers = [
  { id: 1, name: 'Alex Rivera', email: 'alex.r@stripe-global.com', company: 'Stripe Inc.', logo: 'ST', logoColor: 'bg-slate-900 text-slate-100', role: 'ORG ADMIN', status: 'Active', lastLogin: '2 mins ago', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 2, name: 'Sarah Chen', email: 's.chen@vercel.com', company: 'Vercel Corp.', logo: 'V', logoColor: 'bg-slate-950 text-white', role: 'DEVELOPER', status: 'Active', lastLogin: '14 hours ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 3, name: 'Marcus Knight', email: 'marcus@acme-dyn.io', company: 'Acme Dynamics', logo: 'A', logoColor: 'bg-blue-900 text-blue-100', role: 'BILLING MGR', status: 'Inactive', lastLogin: 'Oct 24, 2023', avatar: null, initials: 'MK', color: 'bg-amber-100 text-amber-800' },
  { id: 4, name: 'Elena Soros', email: 'e.soros@stripe-global.com', company: 'Stripe Inc.', logo: 'ST', logoColor: 'bg-slate-900 text-slate-100', role: 'AUDITOR', status: 'Suspended', lastLogin: '3 days ago', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 5, name: 'David Vance', email: 'd.vance@techflow.io', company: 'TechFlow Solutions', logo: 'TF', logoColor: 'bg-blue-600 text-white', role: 'ORG ADMIN', status: 'Active', lastLogin: '1 hour ago', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 6, name: 'Lila Moss', email: 'lila@nexus.agency', company: 'Nexus Media', logo: 'NM', logoColor: 'bg-indigo-600 text-white', role: 'DEVELOPER', status: 'Active', lastLogin: '5 mins ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 7, name: 'Owen Patel', email: 'owen.p@qfin.app', company: 'Quantum Financial', logo: 'QF', logoColor: 'bg-indigo-900 text-indigo-100', role: 'DEVELOPER', status: 'Active', lastLogin: '12 hours ago', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' }
]

const initialForm = {
  name: '',
  registrationNumber: '',
  industry: 'Software',
  website: '',
  email: '',
  phone: '',
  address: '',
  country: 'United States',
  timezone: 'UTC (Universal Coordinated Time)',
  plan: 'Starter',
  trialPeriod: '14',
  status: 'Active',
  employees: '150'
}

const initialUserForm = {
  name: '',
  email: '',
  company: 'Stripe Inc.',
  role: 'DEVELOPER',
  status: 'Active'
}

function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard') // 'dashboard', 'companies', 'users'
  const [companies, setCompanies] = useState(initialCompanies)
  const [users, setUsers] = useState(initialUsers)
  
  // Dialog visibility states
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false)
  
  // Form states
  const [formData, setFormData] = useState(initialForm)
  const [userFormData, setUserFormData] = useState(initialUserForm)

  // Search & Filter state for companies tab
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [planFilter, setPlanFilter] = useState('All Plans')
  const [selectedIds, setSelectedIds] = useState([])

  // Search & Filter state for users tab
  const [userSearchQuery, setUserSearchQuery] = useState('')
  const [userCompanyFilter, setUserCompanyFilter] = useState('All Companies')
  const [userStatusFilter, setUserStatusFilter] = useState('Any Status')
  const [selectedUserIds, setSelectedUserIds] = useState([])
  const [userSubTab, setUserSubTab] = useState('admins') // 'overview', 'admins', 'employees', 'usage'

  // Revenue trend chart filter
  const [revenueRange, setRevenueRange] = useState('12M')

  // Global search input state (controlled header search)
  const [globalSearch, setGlobalSearch] = useState('')

  // Handle individual selection checkbox
  const handleSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  // Handle select all checkbox
  const handleSelectAll = () => {
    if (selectedIds.length === filteredCompanies.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(filteredCompanies.map(c => c.id))
    }
  }

  // Handle user select checkbox
  const handleUserSelect = (id) => {
    setSelectedUserIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  // Handle user select all checkbox
  const handleUserSelectAll = () => {
    if (selectedUserIds.length === filteredUsers.length) {
      setSelectedUserIds([])
    } else {
      setSelectedUserIds(filteredUsers.map(u => u.id))
    }
  }

  // Bulk actions for Users table
  const handleBulkDisable = () => {
    setUsers(prev => 
      prev.map(u => selectedUserIds.includes(u.id) ? { ...u, status: 'Suspended' } : u)
    )
    setSelectedUserIds([])
  }

  const handleBulkResendInvites = () => {
    alert(`Resent invites to ${selectedUserIds.length} user(s).`)
    setSelectedUserIds([])
  }

  // Filtering Logic for Companies
  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          company.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          company.industry.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'All Statuses' || company.status === statusFilter
    const matchesPlan = planFilter === 'All Plans' || company.plan === planFilter
    
    return matchesSearch && matchesStatus && matchesPlan
  })

  // Filtering Logic for Users
  const filteredUsers = users.filter(user => {
    // Sub-tab role matches (mock filters: 'admins' shows ORG ADMIN and BILLING MGR; 'employees' shows DEVELOPER and AUDITOR)
    const matchesSubTab = 
      userSubTab === 'overview' ? true :
      userSubTab === 'admins' ? (user.role === 'ORG ADMIN' || user.role === 'BILLING MGR') :
      userSubTab === 'employees' ? (user.role === 'DEVELOPER' || user.role === 'AUDITOR') : true

    const query = (userSearchQuery || globalSearch).toLowerCase()
    const matchesSearch = user.name.toLowerCase().includes(query) || 
                          user.email.toLowerCase().includes(query) ||
                          user.role.toLowerCase().includes(query) ||
                          user.company.toLowerCase().includes(query)
    
    const matchesCompany = userCompanyFilter === 'All Companies' || user.company === userCompanyFilter
    const matchesStatus = userStatusFilter === 'Any Status' || user.status === userStatusFilter
    
    return matchesSubTab && matchesSearch && matchesCompany && matchesStatus
  })

  // Submit Handler for Add Company Form
  const handleSubmitCompany = (e) => {
    e.preventDefault()
    if (!formData.name) return

    const newCompany = {
      id: companies.length + 1,
      name: formData.name,
      domain: formData.website.replace(/^https?:\/\//, '') || 'example.com',
      industry: formData.industry,
      employees: parseInt(formData.employees) || 120,
      plan: formData.plan,
      status: formData.status,
      created: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      initials: formData.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'CO',
      color: 'bg-blue-500/10 text-blue-400'
    }

    setCompanies([newCompany, ...companies])
    setIsDialogOpen(false)
    setFormData(initialForm)
  }

  // Submit Handler for Provision User Form
  const handleSubmitUser = (e) => {
    e.preventDefault()
    if (!userFormData.name || !userFormData.email) return

    const logoMapping = {
      'Stripe Inc.': 'ST',
      'Vercel Corp.': 'V',
      'Acme Dynamics': 'A',
      'TechFlow Solutions': 'TF',
      'Nexus Media': 'NM',
      'Quantum Financial': 'QF'
    }

    const colorMapping = {
      'Stripe Inc.': 'bg-slate-900 text-slate-100',
      'Vercel Corp.': 'bg-slate-950 text-white',
      'Acme Dynamics': 'bg-blue-900 text-blue-100',
      'TechFlow Solutions': 'bg-blue-600 text-white',
      'Nexus Media': 'bg-indigo-600 text-white',
      'Quantum Financial': 'bg-indigo-900 text-indigo-100'
    }

    const newUser = {
      id: users.length + 1,
      name: userFormData.name,
      email: userFormData.email,
      company: userFormData.company,
      logo: logoMapping[userFormData.company] || 'CO',
      logoColor: colorMapping[userFormData.company] || 'bg-slate-500 text-white',
      role: userFormData.role,
      status: userFormData.status,
      lastLogin: 'Never logged in',
      avatar: null,
      initials: userFormData.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'US',
      color: 'bg-slate-100 text-slate-800'
    }

    setUsers([newUser, ...users])
    setIsUserDialogOpen(false)
    setUserFormData(initialUserForm)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:flex-row lg:items-start">
        {/* Sidebar Nav */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Content Pane */}
        <div className="flex flex-1 flex-col min-w-0">
          {/* Header/Topbar - Render custom navigation bar on the Users view */}
          {activeTab === 'users' ? (
            <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">
              <div className="flex items-center gap-8">
                {/* Header Title */}
                <span className="font-['Space_Grotesk'] text-base font-bold text-slate-950 tracking-tight">
                  Enterprise Platform
                </span>

                {/* Sub-Tabs Nav */}
                <nav className="flex h-16 items-center gap-6">
                  {['overview', 'admins', 'employees', 'usage'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setUserSubTab(tab)}
                      className={`relative flex h-full items-center text-sm font-semibold capitalize transition cursor-pointer ${
                        userSubTab === tab ? 'text-blue-600' : 'text-slate-500 hover:text-slate-950'
                      }`}
                    >
                      <span>{tab}</span>
                      {userSubTab === tab && (
                        <span className="absolute bottom-0 left-0 h-[3px] w-full bg-blue-600 rounded-t-full" />
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Sub-Header Actions */}
              <div className="flex items-center gap-4">
                {/* Search */}
                <div className="relative w-64">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Search className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Global search..."
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-4 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
                  />
                </div>

                {/* Bell */}
                <button type="button" className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 cursor-pointer">
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
                </button>

                {/* Help Info */}
                <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 cursor-pointer">
                  <HelpCircle className="h-4 w-4" />
                </button>
              </div>
            </header>
          ) : (
            <Header 
              placeholder={activeTab === 'companies' ? "Search across platform..." : "Search companies, users, or reports..."} 
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
            />
          )}

          <main className="flex-1 px-6 py-6 lg:px-8">
            {activeTab === 'dashboard' ? (
              /* PLATFORM OVERVIEW (DASHBOARD) TAB */
              <div className="space-y-6">
                {/* Breadcrumbs & Title */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Platform &gt; Overview
                    </span>
                    <h1 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-slate-950 sm:text-3xl">
                      Platform Overview
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                      Real-time metrics and system health across all tenant organizations.
                    </p>
                  </div>
                  
                  {/* Actions buttons */}
                  <div className="flex items-center gap-3">
                    <Button variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-semibold cursor-pointer">
                      Create Plan
                    </Button>
                    <Button 
                      className="bg-blue-600 text-white hover:bg-blue-700 font-semibold flex items-center gap-1.5 cursor-pointer"
                      onClick={() => setIsDialogOpen(true)}
                    >
                      <Plus size={16} />
                      Add Company
                    </Button>
                  </div>
                </div>

                {/* Metrics Cards Grid */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {/* Card 1 */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Companies</span>
                      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <Building size={16} />
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="font-['Space_Grotesk'] text-3xl font-bold text-slate-950">{companies.length}</p>
                      <p className="mt-1.5 flex items-center text-xs font-semibold text-emerald-600 gap-1">
                        <TrendingUp size={14} />
                        <span>+12%</span>
                        <span className="text-slate-400 font-normal ml-0.5">vs last month</span>
                      </p>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Users</span>
                      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <UsersIcon size={16} />
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="font-['Space_Grotesk'] text-3xl font-bold text-slate-950">45.2k</p>
                      <p className="mt-1.5 flex items-center text-xs font-semibold text-emerald-600 gap-1">
                        <TrendingUp size={14} />
                        <span>+8.4%</span>
                        <span className="text-slate-400 font-normal ml-0.5">vs last month</span>
                      </p>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Monthly Revenue (MRR)</span>
                      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <TrendingUp size={16} />
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="font-['Space_Grotesk'] text-3xl font-bold text-slate-950">$842k</p>
                      <p className="mt-1.5 flex items-center text-xs font-semibold text-emerald-600 gap-1">
                        <TrendingUp size={14} />
                        <span>+15.2%</span>
                        <span className="text-slate-400 font-normal ml-0.5">vs last month</span>
                      </p>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Sessions</span>
                      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <Activity size={16} />
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="font-['Space_Grotesk'] text-3xl font-bold text-slate-950">3,192</p>
                      <p className="mt-1.5 flex items-center text-xs font-semibold text-emerald-600 gap-1">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>Live</span>
                        <span className="text-slate-400 font-normal ml-0.5">across 4 regions</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Plans Status Bar & Edit Button */}
                <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span className="font-medium text-slate-900">Active Plans:</span>
                      <span>{companies.filter(c => c.status === 'Active').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                      <span className="font-medium text-slate-900">Trial Companies:</span>
                      <span>{companies.filter(c => c.status === 'Trial').length}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                      <span className="font-medium text-slate-900">Expired/Churned:</span>
                      <span>{companies.filter(c => c.status === 'Suspended').length}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="border-slate-200 text-slate-700 font-semibold self-start sm:self-center cursor-pointer">
                    Edit Dashboard
                  </Button>
                </div>

                {/* Middle Charts & Stats Section */}
                <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
                  {/* Revenue Trend Line Chart Card */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-slate-100">
                      <div>
                        <h3 className="font-semibold text-slate-900 text-base">Revenue Trend</h3>
                        <p className="text-xs text-slate-400">Trailing 12 months recurring revenue</p>
                      </div>
                      <div className="flex rounded-lg bg-slate-100 p-0.5">
                        {['12M', 'YTD', 'ALL'].map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setRevenueRange(r)}
                            className={`rounded-md px-3 py-1 text-xs font-semibold cursor-pointer ${
                              revenueRange === r ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-500 hover:text-slate-950'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Custom SVG Line Chart */}
                    <div className="relative mt-6 h-64 w-full">
                      <svg className="h-full w-full" viewBox="0 0 600 240" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.16" />
                            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.00" />
                          </linearGradient>
                        </defs>

                        <line x1="0" y1="40" x2="600" y2="40" stroke="#f1f5f9" strokeWidth="1" />
                        <line x1="0" y1="90" x2="600" y2="90" stroke="#f1f5f9" strokeWidth="1" />
                        <line x1="0" y1="140" x2="600" y2="140" stroke="#f1f5f9" strokeWidth="1" />
                        <line x1="0" y1="190" x2="600" y2="190" stroke="#f1f5f9" strokeWidth="1" />

                        <path
                          d="M 0 200 C 60 170, 100 180, 160 120 C 220 60, 260 100, 320 80 C 380 60, 420 40, 500 50 C 540 55, 570 30, 600 25 L 600 200 L 0 200 Z"
                          fill="url(#chartGradient)"
                        />

                        <path
                          d="M 0 200 C 60 170, 100 180, 160 120 C 220 60, 260 100, 320 80 C 380 60, 420 40, 500 50 C 540 55, 570 30, 600 25"
                          fill="none"
                          stroke="#2563eb"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />

                        <circle cx="160" cy="120" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2.5" />
                        <circle cx="320" cy="80" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2.5" />
                        <circle cx="500" cy="50" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2.5" />
                        <circle cx="600" cy="25" r="5.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2.5" />
                      </svg>
                      
                      <div className="absolute top-12 left-[23%] -translate-x-1/2 rounded-lg bg-slate-950 p-2 text-white shadow-lg text-[10px] leading-none z-10">
                        <p className="font-semibold">Jun: $520k</p>
                        <p className="text-slate-400 mt-1">Growth: +14%</p>
                      </div>
                    </div>

                    <div className="mt-2 flex justify-between px-1 text-[11px] font-semibold text-slate-400">
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                      <span>Jun</span>
                      <span>Jul</span>
                      <span>Aug</span>
                      <span>Sep</span>
                      <span>Oct</span>
                      <span>Nov</span>
                      <span>Dec</span>
                    </div>
                  </div>

                  {/* User Distribution Card */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <div>
                          <h3 className="font-semibold text-slate-900 text-base">User Distribution</h3>
                          <p className="text-xs text-slate-400">By active plan tier</p>
                        </div>
                        <button type="button" className="text-slate-400 hover:text-slate-600">
                          <MoreVertical size={18} />
                        </button>
                      </div>

                      <div className="mt-5 space-y-4">
                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-slate-700">Enterprise Plan</span>
                            <span className="text-slate-900">24.3k (54%)</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div className="h-full bg-blue-600 rounded-full" style={{ width: '54%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-slate-700">Professional Plan</span>
                            <span className="text-slate-900">15.2k (33%)</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: '33%' }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-slate-700">Started/Trial</span>
                            <span className="text-slate-900">5.5k (13%)</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div className="h-full bg-amber-500 rounded-full" style={{ width: '13%' }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button variant="outline" className="mt-6 w-full border-slate-200 text-slate-700 font-semibold cursor-pointer">
                      View Detailed Breakdown
                    </Button>
                  </div>
                </div>

                {/* Bottom Row - 3 Columns */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {/* Latest Onboarded Companies */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                        <h3 className="font-semibold text-slate-900 text-base">Latest Onboarded</h3>
                        <button 
                          type="button" 
                          onClick={() => setActiveTab('companies')}
                          className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                        >
                          View All
                        </button>
                      </div>

                      <div className="space-y-4">
                        {companies.slice(0, 3).map((comp) => (
                          <div key={comp.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`flex h-9 w-9 items-center justify-center rounded-lg font-bold text-xs ${comp.color}`}>
                                {comp.initials}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-900">{comp.name}</p>
                                <p className="text-xs text-slate-400">{comp.plan} Plan • {comp.employees} users</p>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-1.5">
                              <span className="text-[10px] text-slate-400">Recently</span>
                              <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                comp.status === 'Active' 
                                  ? 'bg-emerald-50 text-emerald-600' 
                                  : comp.status === 'Trial' 
                                    ? 'bg-amber-50 text-amber-600' 
                                    : 'bg-rose-50 text-rose-600'
                              }`}>
                                {comp.status.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* System Health & Alerts */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="font-semibold text-slate-900 text-base pb-3 border-b border-slate-100 mb-4">
                      System Health & Alerts
                    </h3>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border border-emerald-100 bg-emerald-50/30 p-3">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-slate-950">US-East Region</p>
                            <p className="text-xs text-slate-500 mt-0.5">All services online and operational.</p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-emerald-600">99.99%</span>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border border-amber-100 bg-amber-50/30 p-3">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-slate-950">EU-West Database</p>
                            <p className="text-xs text-slate-500 mt-0.5">High latency detected in replication.</p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-amber-600">Warning</span>
                      </div>
                    </div>
                  </div>

                  {/* Recent Audit Log */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="font-semibold text-slate-900 text-base pb-3 border-b border-slate-100 mb-4">
                      Recent Audit Log
                    </h3>

                    <div className="relative border-l border-slate-100 pl-4 ml-2 space-y-5 py-1">
                      <div className="relative">
                        <span className="absolute -left-[20.5px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-600" />
                        <div>
                          <p className="text-xs font-bold text-slate-900">Feature Flag Enabled</p>
                          <p className="text-xs text-slate-500 mt-0.5">Admin Sarah Connor enabled &apos;Advanced Reporting&apos; for all Enterprise tenants.</p>
                          <p className="text-[10px] text-slate-400 mt-1 font-medium">10:42 AM PDT</p>
                        </div>
                      </div>

                      <div className="relative">
                        <span className="absolute -left-[20.5px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-600" />
                        <div>
                          <p className="text-xs font-bold text-slate-900">API Key Regenerated</p>
                          <p className="text-xs text-slate-500 mt-0.5">System auto-rotated staging API keys following security protocol.</p>
                          <p className="text-[10px] text-slate-400 mt-1 font-medium">09:00 AM PDT</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeTab === 'companies' ? (
              /* COMPANIES TAB VIEW */
              <div className="space-y-6">
                {/* Breadcrumbs & Title */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Dashboard &gt; Companies
                    </span>
                    <h1 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-slate-950 sm:text-3xl">
                      Companies
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                      Manage and monitor all tenant organizations across the platform.
                    </p>
                  </div>
                  
                  {/* Actions buttons */}
                  <div className="flex items-center gap-3">
                    <Button 
                      className="bg-blue-600 text-white hover:bg-blue-700 font-semibold flex items-center gap-1.5 cursor-pointer"
                      onClick={() => setIsDialogOpen(true)}
                    >
                      <Plus size={16} />
                      Add Company
                    </Button>
                  </div>
                </div>

                {/* Filter and Search Bar Row */}
                <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  {/* Left Filters */}
                  <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1 max-w-xs">
                      <input
                        type="text"
                        placeholder="Search companies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-10 text-xs text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
                      />
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                        <Filter className="h-3.5 w-3.5 text-slate-400" />
                      </div>
                    </div>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none hover:bg-slate-50 cursor-pointer"
                    >
                      <option>All Statuses</option>
                      <option>Active</option>
                      <option>Trial</option>
                      <option>Suspended</option>
                    </select>

                    <select
                      value={planFilter}
                      onChange={(e) => setPlanFilter(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none hover:bg-slate-50 cursor-pointer"
                    >
                      <option>All Plans</option>
                      <option>Enterprise</option>
                      <option>Pro</option>
                      <option>Starter</option>
                    </select>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center gap-2">
                    <Button variant="outline" className="border-slate-200 text-slate-700 font-semibold flex items-center gap-1.5 py-1.5 h-auto text-xs cursor-pointer">
                      <Download size={14} />
                      Export
                    </Button>
                    <Button variant="outline" className="border-slate-200 text-slate-700 font-semibold flex items-center gap-1.5 py-1.5 h-auto text-xs cursor-pointer">
                      <Upload size={14} />
                      Import
                    </Button>
                  </div>
                </div>

                {/* Companies Data Table */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm text-slate-600">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-400">
                        <tr>
                          <th className="px-6 py-4 w-12">
                            <input
                              type="checkbox"
                              checked={filteredCompanies.length > 0 && selectedIds.length === filteredCompanies.length}
                              onChange={handleSelectAll}
                              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                            />
                          </th>
                          <th className="px-6 py-4">Company</th>
                          <th className="px-6 py-4">Industry</th>
                          <th className="px-6 py-4">Employees</th>
                          <th className="px-6 py-4">Plan</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Created</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredCompanies.length > 0 ? (
                          filteredCompanies.map((company) => {
                            const isSelected = selectedIds.includes(company.id)
                            return (
                              <tr 
                                key={company.id} 
                                className={`hover:bg-slate-50/50 transition-colors ${
                                  isSelected ? 'bg-blue-50/20' : ''
                                }`}
                              >
                                <td className="px-6 py-4">
                                  <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => handleSelect(company.id)}
                                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                                  />
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg font-bold text-xs ${company.color}`}>
                                      {company.initials}
                                    </div>
                                    <div>
                                      <p className="font-semibold text-slate-900 leading-tight">{company.name}</p>
                                      <p className="text-xs text-slate-400 mt-0.5">{company.domain}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 font-medium text-slate-700">{company.industry}</td>
                                <td className="px-6 py-4 text-slate-900 font-semibold">{company.employees.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                  <span className={`inline-flex rounded-md px-2 py-0.5 text-xs font-bold ${
                                    company.plan === 'Enterprise' 
                                      ? 'bg-slate-900 text-white' 
                                      : company.plan === 'Pro' 
                                        ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                                        : 'bg-slate-100 text-slate-700'
                                  }`}>
                                    {company.plan}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold items-center gap-1 ${
                                    company.status === 'Active' 
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                                      : company.status === 'Trial' 
                                        ? 'bg-amber-50 text-amber-700 border border-amber-100' 
                                        : 'bg-rose-50 text-rose-700 border border-rose-100'
                                  }`}>
                                    <span className={`h-1.5 w-1.5 rounded-full ${
                                      company.status === 'Active' 
                                        ? 'bg-emerald-500' 
                                        : company.status === 'Trial' 
                                          ? 'bg-amber-500' 
                                          : 'bg-rose-500'
                                    }`} />
                                    {company.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 text-xs font-semibold text-slate-400">{company.created}</td>
                              </tr>
                            )
                          })
                        ) : (
                          <tr>
                            <td colSpan="7" className="px-6 py-12 text-center text-slate-400 font-medium">
                              No companies match the selected search or filters.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex flex-col gap-4 items-center justify-between border-t border-slate-200 bg-white px-6 py-4 sm:flex-row">
                    <p className="text-xs font-semibold text-slate-500">
                      Showing 1 to {filteredCompanies.length} of {filteredCompanies.length} results
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button type="button" className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:bg-slate-50 cursor-pointer">
                        <ChevronLeft size={16} />
                      </button>
                      <button type="button" className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow-xs cursor-pointer">
                        1
                      </button>
                      <button type="button" className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500 hover:bg-slate-50 cursor-pointer">
                        2
                      </button>
                      <button type="button" className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500 hover:bg-slate-50 cursor-pointer">
                        3
                      </button>
                      <span className="px-1 text-slate-400">...</span>
                      <button type="button" className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500 hover:bg-slate-50 cursor-pointer">
                        5
                      </button>
                      <button type="button" className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:bg-slate-50 cursor-pointer">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* USERS TAB VIEW */
              <div className="space-y-6">
                {/* Breadcrumbs & Title */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Platform &gt; User Management
                    </span>
                    <h1 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-slate-950 sm:text-3xl">
                      Users
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                      Manage identity and access for {users.length} users across 42 companies.
                    </p>
                  </div>
                  
                  {/* Actions buttons */}
                  <div className="flex items-center gap-3">
                    <Button variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-semibold flex items-center gap-1.5 cursor-pointer">
                      <Download size={14} />
                      Export CSV
                    </Button>
                    <Button 
                      className="bg-blue-600 text-white hover:bg-blue-700 font-semibold flex items-center gap-1.5 cursor-pointer"
                      onClick={() => setIsUserDialogOpen(true)}
                    >
                      <PlusCircle size={16} />
                      Provision User
                    </Button>
                  </div>
                </div>

                {/* Filter and Search Bar Row */}
                <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  {/* Left Filters */}
                  <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                    {/* Company Dropdown Filter */}
                    <select
                      value={userCompanyFilter}
                      onChange={(e) => setUserCompanyFilter(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none hover:bg-slate-50 cursor-pointer"
                    >
                      <option>All Companies</option>
                      <option>Stripe Inc.</option>
                      <option>Vercel Corp.</option>
                      <option>Acme Dynamics</option>
                      <option>TechFlow Solutions</option>
                      <option>Nexus Media</option>
                      <option>Quantum Financial</option>
                    </select>

                    {/* Status Dropdown Filter */}
                    <select
                      value={userStatusFilter}
                      onChange={(e) => setUserStatusFilter(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none hover:bg-slate-50 cursor-pointer"
                    >
                      <option>Any Status</option>
                      <option>Active</option>
                      <option>Inactive</option>
                      <option>Suspended</option>
                    </select>

                    {/* Clear all filters */}
                    {(userCompanyFilter !== 'All Companies' || userStatusFilter !== 'Any Status' || userSearchQuery || globalSearch) && (
                      <button
                        type="button"
                        onClick={() => {
                          setUserCompanyFilter('All Companies')
                          setUserStatusFilter('Any Status')
                          setUserSearchQuery('')
                          setGlobalSearch('')
                        }}
                        className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        Clear all filters
                      </button>
                    )}
                  </div>

                  {/* Bulk Actions for selection */}
                  {selectedUserIds.length > 0 && (
                    <div className="flex items-center gap-4 pl-4 border-l border-slate-200 text-xs">
                      <span className="font-semibold text-slate-500">Bulk Actions:</span>
                      <button
                        type="button"
                        onClick={handleBulkDisable}
                        className="font-bold text-rose-600 hover:text-rose-700 cursor-pointer"
                      >
                        Disable Access
                      </button>
                      <button
                        type="button"
                        onClick={handleBulkResendInvites}
                        className="font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
                      >
                        Resend Invites
                      </button>
                    </div>
                  )}
                </div>

                {/* Users Data Table */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm text-slate-600">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-400">
                        <tr>
                          <th className="px-6 py-4 w-12">
                            <input
                              type="checkbox"
                              checked={filteredUsers.length > 0 && selectedUserIds.length === filteredUsers.length}
                              onChange={handleUserSelectAll}
                              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                            />
                          </th>
                          <th className="px-6 py-4">User</th>
                          <th className="px-6 py-4">Tenant Company</th>
                          <th className="px-6 py-4">Platform Role</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Last Login</th>
                          <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredUsers.length > 0 ? (
                          filteredUsers.map((user) => {
                            const isSelected = selectedUserIds.includes(user.id)
                            return (
                              <tr 
                                key={user.id} 
                                className={`hover:bg-slate-50/50 transition-colors ${
                                  isSelected ? 'bg-blue-50/20' : ''
                                }`}
                              >
                                <td className="px-6 py-4">
                                  <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => handleUserSelect(user.id)}
                                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                                  />
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    {user.avatar ? (
                                      <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="h-9 w-9 rounded-full object-cover border border-slate-100"
                                      />
                                    ) : (
                                      <div className={`flex h-9 w-9 items-center justify-center rounded-full font-bold text-xs ${user.color}`}>
                                        {user.initials}
                                      </div>
                                    )}
                                    <div>
                                      <p className="font-semibold text-slate-900 leading-tight">{user.name}</p>
                                      <p className="text-xs text-slate-400 mt-0.5">{user.email}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-2">
                                    <span className={`flex h-6 w-6 items-center justify-center rounded font-extrabold text-[9px] shadow-xs px-1 ${user.logoColor}`}>
                                      {user.logo}
                                    </span>
                                    <span className="font-medium text-slate-800">{user.company}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <span className={`inline-flex rounded px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
                                    user.role === 'ORG ADMIN' 
                                      ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' 
                                      : user.role === 'DEVELOPER' 
                                        ? 'bg-slate-100 text-slate-700 border border-slate-200' 
                                        : user.role === 'BILLING MGR' 
                                          ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                                          : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
                                  }`}>
                                    {user.role}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                                    user.status === 'Active' 
                                      ? 'text-emerald-600' 
                                      : user.status === 'Inactive' 
                                        ? 'text-slate-400' 
                                        : 'text-rose-600'
                                  }`}>
                                    <span className={`h-1.5 w-1.5 rounded-full ${
                                      user.status === 'Active' 
                                        ? 'bg-emerald-500' 
                                        : user.status === 'Inactive' 
                                          ? 'bg-slate-300' 
                                          : 'bg-rose-500'
                                    }`} />
                                    {user.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 text-xs font-semibold text-slate-500">{user.lastLogin}</td>
                                <td className="px-6 py-4 text-center">
                                  <button type="button" className="text-slate-400 hover:text-slate-600">
                                    <MoreHorizontal size={18} />
                                  </button>
                                </td>
                              </tr>
                            )
                          })
                        ) : (
                          <tr>
                            <td colSpan="7" className="px-6 py-12 text-center text-slate-400 font-medium">
                              No users match the search criteria.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex flex-col gap-4 items-center justify-between border-t border-slate-200 bg-white px-6 py-4 sm:flex-row">
                    <p className="text-xs font-semibold text-slate-500">
                      Showing 1-{filteredUsers.length} of {filteredUsers.length} users
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button type="button" className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:bg-slate-50 cursor-pointer">
                        <ChevronLeft size={16} />
                      </button>
                      <button type="button" className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow-xs cursor-pointer">
                        1
                      </button>
                      <button type="button" className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500 hover:bg-slate-50 cursor-pointer">
                        2
                      </button>
                      <button type="button" className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500 hover:bg-slate-50 cursor-pointer">
                        3
                      </button>
                      <span className="px-1 text-slate-400">...</span>
                      <button type="button" className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-500 hover:bg-slate-50 cursor-pointer">
                        25
                      </button>
                      <button type="button" className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:bg-slate-50 cursor-pointer">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ADD NEW COMPANY POPUP DIALOG */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto bg-white p-0 rounded-2xl border border-slate-200 shadow-2xl">
          <form onSubmit={handleSubmitCompany}>
            <DialogHeader className="px-6 py-5 border-b border-slate-100">
              <DialogTitle className="font-['Space_Grotesk'] text-xl font-bold text-slate-950">Add New Company</DialogTitle>
              <DialogDescription className="text-xs text-slate-500 mt-1">
                Register a new tenant in the AdminCore platform. All fields marked with an asterisk are required.
              </DialogDescription>
            </DialogHeader>

            <div className="px-6 py-5 space-y-6 bg-slate-50/50">
              {/* SECTION 1: Basic Information */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                    <Building size={14} />
                  </span>
                  <h4 className="text-sm font-bold text-slate-950">Basic Information</h4>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-slate-400">
                    <ImageIcon size={28} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Company Logo</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">
                      Recommended size: 256×256px. Max 2MB. (PNG, JPG)
                    </p>
                    <button
                      type="button"
                      className="mt-2 rounded border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Upload Image
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Company Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Acme Corp"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Registration Number</label>
                    <input
                      type="text"
                      placeholder="e.g. AB-123456789"
                      value={formData.registrationNumber}
                      onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Industry</label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option>Software</option>
                      <option>Supply Chain</option>
                      <option>Marketing</option>
                      <option>Healthcare</option>
                      <option>Finance</option>
                      <option>Manufacturing</option>
                      <option>Retail</option>
                      <option>Aerospace</option>
                      <option>Education</option>
                      <option>Real Estate</option>
                      <option>Energy</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Website URL</label>
                    <div className="flex rounded-lg overflow-hidden border border-slate-200 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                      <span className="bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500 border-r border-slate-200">
                        https://
                      </span>
                      <input
                        type="text"
                        placeholder="www.example.com"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        className="w-full bg-white px-3 py-2 text-xs text-slate-950 outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: Contact Details */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                    <Mail size={14} />
                  </span>
                  <h4 className="text-sm font-bold text-slate-950">Contact Details</h4>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Primary Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="admin@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Primary Phone</label>
                    <input
                      type="text"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Billing Address</label>
                    <input
                      type="text"
                      placeholder="Street Address, City, State, Zip"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Country *</label>
                    <select
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Germany</option>
                      <option>India</option>
                      <option>Singapore</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Timezone</label>
                    <select
                      value={formData.timezone}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option>UTC (Universal Coordinated Time)</option>
                      <option>EST (Eastern Standard Time)</option>
                      <option>PST (Pacific Standard Time)</option>
                      <option>GMT (Greenwich Mean Time)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION 3: Subscription & Status */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-5">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                    <Lock size={14} />
                  </span>
                  <h4 className="text-sm font-bold text-slate-950">Subscription & Status</h4>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Subscription Plan *</label>
                    <select
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
                    >
                      <option>Enterprise</option>
                      <option>Pro</option>
                      <option>Starter</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Trial Period (Days)</label>
                    <input
                      type="number"
                      placeholder="14"
                      value={formData.trialPeriod}
                      onChange={(e) => setFormData({ ...formData, trialPeriod: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Employees Count</label>
                    <input
                      type="number"
                      placeholder="150"
                      value={formData.employees}
                      onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-xs font-semibold text-slate-700">Initial Account Status</label>
                    <div className="flex flex-wrap items-center gap-6 mt-1 text-xs">
                      <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-800">
                        <input
                          type="radio"
                          name="initialStatus"
                          value="Active"
                          checked={formData.status === 'Active'}
                          onChange={() => setFormData({ ...formData, status: 'Active' })}
                          className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <span>Active</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-800">
                        <input
                          type="radio"
                          name="initialStatus"
                          value="Trial"
                          checked={formData.status === 'Trial'}
                          onChange={() => setFormData({ ...formData, status: 'Trial' })}
                          className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <span>Pending Verification / Trial</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-800">
                        <input
                          type="radio"
                          name="initialStatus"
                          value="Suspended"
                          checked={formData.status === 'Suspended'}
                          onChange={() => setFormData({ ...formData, status: 'Suspended' })}
                          className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                        <span>Suspended</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-white">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsDialogOpen(false)
                  setFormData(initialForm)
                }}
                className="border-slate-200 text-slate-700 font-semibold cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
              >
                Save Company
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* PROVISION USER POPUP DIALOG */}
      <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
        <DialogContent className="sm:max-w-md bg-white p-0 rounded-2xl border border-slate-200 shadow-2xl">
          <form onSubmit={handleSubmitUser}>
            <DialogHeader className="px-6 py-5 border-b border-slate-100">
              <DialogTitle className="font-['Space_Grotesk'] text-xl font-bold text-slate-950">Provision User</DialogTitle>
              <DialogDescription className="text-xs text-slate-500 mt-1">
                Assign platform roles and select a tenant company to provision a new user.
              </DialogDescription>
            </DialogHeader>

            <div className="px-6 py-5 space-y-4 bg-slate-50/50">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Rivera"
                  value={userFormData.name}
                  onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. alex.r@stripe-global.com"
                  value={userFormData.email}
                  onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Tenant Company *</label>
                <select
                  value={userFormData.company}
                  onChange={(e) => setUserFormData({ ...userFormData, company: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
                >
                  <option>Stripe Inc.</option>
                  <option>Vercel Corp.</option>
                  <option>Acme Dynamics</option>
                  <option>TechFlow Solutions</option>
                  <option>Nexus Media</option>
                  <option>Quantum Financial</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Platform Role *</label>
                <select
                  value={userFormData.role}
                  onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
                >
                  <option>ORG ADMIN</option>
                  <option>DEVELOPER</option>
                  <option>BILLING MGR</option>
                  <option>AUDITOR</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700">Account Status *</label>
                <select
                  value={userFormData.status}
                  onChange={(e) => setUserFormData({ ...userFormData, status: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-950 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Suspended</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-white">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsUserDialogOpen(false)
                  setUserFormData(initialUserForm)
                }}
                className="border-slate-200 text-slate-700 font-semibold cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
              >
                Provision User
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Dashboard
