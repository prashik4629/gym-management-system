import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import API from '../../services/api'
import { format } from 'date-fns'
import { Users, CreditCard, TrendingUp, Calendar, Search, Trash2, Plus, X, Dumbbell, LogOut, BarChart2, Pencil } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [memberships, setMemberships] = useState([])
  const [payments, setPayments] = useState([])
  const [plans, setPlans] = useState([])
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [showPlanForm, setShowPlanForm] = useState(false)
  const [planForm, setPlanForm] = useState({ name: '', price: '', durationInDays: '', description: '', features: '' })
  const [showMemForm, setShowMemForm] = useState(false)
  const [memForm, setMemForm] = useState({ user: '', plan: '', startDate: '', endDate: '', paymentStatus: 'paid' })
  const [editUser, setEditUser] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', phone: '', address: '', gender: '', isActive: true })
  const [editPlan, setEditPlan] = useState(null)
  const [editPlanForm, setEditPlanForm] = useState({ name: '', price: '', durationInDays: '', description: '', features: '' })
  const [editMem, setEditMem] = useState(null)
  const [editMemForm, setEditMemForm] = useState({ status: '', paymentStatus: '' })

  useEffect(() => { fetchAll() }, [])

  const fetchAll = async () => {
    try {
      const [uRes, mRes, pRes, plRes] = await Promise.all([
        API.get('/users'), API.get('/memberships'), API.get('/payments'), API.get('/plans'),
      ])
      setUsers(uRes.data.users || [])
      setMemberships(mRes.data.memberships || [])
      setPayments(pRes.data.payments || [])
      setPlans(plRes.data.plans || [])
    } catch (err) { console.error('Error:', err.response?.data || err.message) }
    finally { setLoading(false) }
  }

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return
    await API.delete(`/users/${id}`)
    setUsers(users.filter(u => u._id !== id))
  }

  const handleEditUser = (u) => {
    setEditUser(u._id)
    setEditForm({ name: u.name, phone: u.phone || '', address: u.address || '', gender: u.gender || '', isActive: u.isActive })
  }

  const handleUpdateUser = async (e) => {
    e.preventDefault()
    try { await API.put(`/users/${editUser}/admin`, editForm); setEditUser(null); fetchAll() }
    catch (err) { console.error(err) }
  }

  const handleDeletePlan = async (id) => {
    if (!window.confirm('Delete this plan?')) return
    try { await API.delete(`/plans/${id}`); fetchAll() }
    catch (err) { console.error(err) }
  }

  const handleCreatePlan = async (e) => {
    e.preventDefault()
    try {
      const features = planForm.features.split(',').map(f => f.trim()).filter(Boolean)
      await API.post('/plans', { ...planForm, features, price: Number(planForm.price), durationInDays: Number(planForm.durationInDays) })
      setShowPlanForm(false); setPlanForm({ name: '', price: '', durationInDays: '', description: '', features: '' }); fetchAll()
    } catch (err) { console.error(err) }
  }

  const handleEditPlan = (p) => {
    setEditPlan(p._id)
    setEditPlanForm({ name: p.name, price: p.price, durationInDays: p.durationInDays, description: p.description || '', features: p.features?.join(', ') || '' })
  }

  const handleUpdatePlan = async (e) => {
    e.preventDefault()
    try {
      const features = editPlanForm.features.split(',').map(f => f.trim()).filter(Boolean)
      await API.put(`/plans/${editPlan}`, { ...editPlanForm, features, price: Number(editPlanForm.price), durationInDays: Number(editPlanForm.durationInDays) })
      setEditPlan(null); fetchAll()
    } catch (err) { console.error(err) }
  }

  const handleEditMem = (m) => { setEditMem(m._id); setEditMemForm({ status: m.status, paymentStatus: m.paymentStatus }) }

  const handleUpdateMem = async (e) => {
    e.preventDefault()
    try { await API.put(`/memberships/${editMem}`, editMemForm); setEditMem(null); fetchAll() }
    catch (err) { console.error(err) }
  }
  const handleDeleteMem = async (id) => {
  if (!window.confirm('Delete this membership?')) return
  try {
    await API.delete(`/memberships/${id}`)
    fetchAll()
  } catch (err) { console.error(err) }
}

  const handleCreateMembership = async (e) => {
    e.preventDefault()
    try { await API.post('/memberships', memForm); setShowMemForm(false); setMemForm({ user: '', plan: '', startDate: '', endDate: '', paymentStatus: 'paid' }); fetchAll() }
    catch (err) { console.error(err) }
  }

  const handleLogout = () => { logout(); navigate('/login') }

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  )

  const totalRevenue = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
  const activeMembers = memberships.filter(m => m.status === 'active').length
  const expiredMembers = memberships.filter(m => m.status === 'expired').length

  const revenueByMonth = payments.reduce((acc, p) => {
    try { if (p.status === 'paid') { const month = format(new Date(p.createdAt), 'MMM'); acc[month] = (acc[month] || 0) + p.amount } } catch (e) {}
    return acc
  }, {})
  const chartData = Object.entries(revenueByMonth).map(([month, revenue]) => ({ month, revenue }))
  const tabs = ['overview', 'members', 'memberships', 'plans', 'payments']
  const fmt = (d) => { try { return format(new Date(d), 'MMM dd, yyyy') } catch { return '-' } }

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="bg-[#111111] border-b border-[#222222] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-[#ff4d00] p-2 rounded-lg"><Dumbbell size={18} className="text-white" /></div>
          <span className="text-white font-bold text-lg">GymPro Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm hidden sm:block">{user?.email}</span>
          <button onClick={handleLogout} className="flex items-center gap-2 text-gray-400 hover:text-red-400 text-sm transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <div className="p-6">
        <div className="flex gap-2 mb-6 flex-wrap">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${activeTab === tab ? 'bg-[#ff4d00] text-white' : 'bg-[#111111] text-gray-400 hover:text-white border border-[#222222]'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Total Members', value: users.length, icon: Users, color: 'bg-blue-600' },
                { label: 'Active Memberships', value: activeMembers, icon: TrendingUp, color: 'bg-green-600' },
                { label: 'Expired Memberships', value: expiredMembers, icon: Calendar, color: 'bg-red-600' },
                { label: 'Total Revenue', value: `₹${totalRevenue}`, icon: CreditCard, color: 'bg-[#ff4d00]' },
              ].map((s) => (
                <div key={s.label} className="bg-[#111111] border border-[#222222] rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-gray-400 text-sm">{s.label}</span>
                    <div className={`p-2 rounded-lg ${s.color}`}><s.icon size={16} className="text-white" /></div>
                  </div>
                  <p className="text-white text-2xl font-bold">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 mb-6">
              <h2 className="text-white font-semibold mb-4 flex items-center gap-2"><BarChart2 size={18} /> Revenue Overview</h2>
              {chartData.length === 0 ? <p className="text-gray-500 text-sm">No payment data yet.</p> : (
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                    <XAxis dataKey="month" stroke="#666" tick={{ fill: '#888', fontSize: 12 }} />
                    <YAxis stroke="#666" tick={{ fill: '#888', fontSize: 12 }} />
                    <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px', color: '#fff' }} />
                    <Bar dataKey="revenue" fill="#ff4d00" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
              <h2 className="text-white font-semibold mb-4">Recent Members</h2>
              <table className="w-full text-sm">
                <thead><tr className="text-gray-500 border-b border-[#222222]">
                  <th className="text-left pb-3 font-medium">Name</th>
                  <th className="text-left pb-3 font-medium">Email</th>
                  <th className="text-left pb-3 font-medium">Joined</th>
                </tr></thead>
                <tbody className="divide-y divide-[#1a1a1a]">
                  {users.slice(0, 5).map(u => (
                    <tr key={u._id}>
                      <td className="py-3 text-white">{u.name}</td>
                      <td className="py-3 text-gray-400">{u.email}</td>
                      <td className="py-3 text-gray-400">{fmt(u.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <h2 className="text-white font-semibold">All Members</h2>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search members..."
                  className="bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-4 py-2 pl-8 text-sm focus:outline-none focus:border-[#ff4d00]" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-gray-500 border-b border-[#222222]">
                  {['Name','Email','Phone','Joined','Status','Actions'].map(h => <th key={h} className="text-left pb-3 font-medium">{h}</th>)}
                </tr></thead>
                <tbody className="divide-y divide-[#1a1a1a]">
                  {filteredUsers.map(u => (
                    <tr key={u._id}>
                      <td className="py-3 text-white font-medium">{u.name}</td>
                      <td className="py-3 text-gray-400">{u.email}</td>
                      <td className="py-3 text-gray-400">{u.phone || '-'}</td>
                      <td className="py-3 text-gray-400">{fmt(u.createdAt)}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${u.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                          {u.isActive ? 'Active' : 'Suspended'}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <button onClick={() => handleEditUser(u)} className="text-blue-400 hover:text-blue-300"><Pencil size={15} /></button>
                          <button onClick={() => handleDeleteUser(u._id)} className="text-red-400 hover:text-red-300"><Trash2 size={15} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {editUser && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
                <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 w-full max-w-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold">Edit Member</h3>
                    <button onClick={() => setEditUser(null)}><X size={16} className="text-gray-400" /></button>
                  </div>
                  <form onSubmit={handleUpdateUser} className="space-y-3">
                    {[['Full Name','name','text'],['Phone','phone','text'],['Address','address','text']].map(([ph,key,type]) => (
                      <input key={key} placeholder={ph} type={type} value={editForm[key]} onChange={e => setEditForm({...editForm, [key]: e.target.value})}
                        className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                    ))}
                    <select value={editForm.gender} onChange={e => setEditForm({...editForm, gender: e.target.value})}
                      className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
                    </select>
                    <select value={editForm.isActive} onChange={e => setEditForm({...editForm, isActive: e.target.value === 'true'})}
                      className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
                      <option value="true">Active</option><option value="false">Suspended</option>
                    </select>
                    <button type="submit" className="w-full bg-[#ff4d00] text-white font-semibold py-2.5 rounded-lg text-sm">Update Member</button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'memberships' && (
          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">All Memberships</h2>
              <button onClick={() => setShowMemForm(true)} className="flex items-center gap-2 bg-[#ff4d00] text-white px-4 py-2 rounded-lg text-sm font-medium">
                <Plus size={15} /> Assign Membership
              </button>
            </div>
            {showMemForm && (
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-5 mb-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">Assign Membership</h3>
                  <button onClick={() => setShowMemForm(false)}><X size={16} className="text-gray-400" /></button>
                </div>
                <form onSubmit={handleCreateMembership} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select value={memForm.user} onChange={e => setMemForm({...memForm, user: e.target.value})} required
                    className="bg-[#111] border border-[#333] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
                    <option value="">Select Member</option>
                    {users.map(u => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
                  </select>
                  <select value={memForm.plan} onChange={e => setMemForm({...memForm, plan: e.target.value})} required
                    className="bg-[#111] border border-[#333] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
                    <option value="">Select Plan</option>
                    {plans.map(p => <option key={p._id} value={p._id}>{p.name} - ₹{p.price}</option>)}
                  </select>
                  <input type="date" value={memForm.startDate} onChange={e => setMemForm({...memForm, startDate: e.target.value})} required
                    className="bg-[#111] border border-[#333] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                  <input type="date" value={memForm.endDate} onChange={e => setMemForm({...memForm, endDate: e.target.value})} required
                    className="bg-[#111] border border-[#333] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                  <select value={memForm.paymentStatus} onChange={e => setMemForm({...memForm, paymentStatus: e.target.value})}
                    className="bg-[#111] border border-[#333] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
                    <option value="paid">Paid</option><option value="pending">Pending</option>
                  </select>
                  <button type="submit" className="bg-[#ff4d00] text-white rounded-lg px-4 py-2 text-sm font-medium">Assign</button>
                </form>
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-gray-500 border-b border-[#222222]">
                  {['Member','Plan','Start','End','Status','Payment','Actions'].map(h => <th key={h} className="text-left pb-3 font-medium">{h}</th>)}
                </tr></thead>
                <tbody className="divide-y divide-[#1a1a1a]">
                  {memberships.map(m => (
                    <tr key={m._id}>
                      <td className="py-3 text-white">{m.user?.name}</td>
                      <td className="py-3 text-gray-400">{m.plan?.name}</td>
                      <td className="py-3 text-gray-400">{fmt(m.startDate)}</td>
                      <td className="py-3 text-gray-400">{fmt(m.endDate)}</td>
                      <td className="py-3"><span className={`px-2 py-1 rounded-full text-xs font-medium ${m.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{m.status}</span></td>
                      <td className="py-3"><span className={`px-2 py-1 rounded-full text-xs font-medium ${m.paymentStatus === 'paid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{m.paymentStatus}</span></td>
                      <td className="py-3">
  <div className="flex items-center gap-3">
    <button onClick={() => handleEditMem(m)} className="text-blue-400 hover:text-blue-300"><Pencil size={15} /></button>
    <button onClick={() => handleDeleteMem(m._id)} className="text-red-400 hover:text-red-300"><Trash2 size={15} /></button>
  </div>
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {editMem && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
                <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 w-full max-w-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold">Edit Membership</h3>
                    <button onClick={() => setEditMem(null)}><X size={16} className="text-gray-400" /></button>
                  </div>
                  <form onSubmit={handleUpdateMem} className="space-y-3">
                    <div>
                      <label className="text-gray-400 text-sm mb-1.5 block">Membership Status</label>
                      <select value={editMemForm.status} onChange={e => setEditMemForm({...editMemForm, status: e.target.value})}
                        className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
                        <option value="active">Active</option><option value="expired">Expired</option>
                        <option value="frozen">Frozen</option><option value="suspended">Suspended</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm mb-1.5 block">Payment Status</label>
                      <select value={editMemForm.paymentStatus} onChange={e => setEditMemForm({...editMemForm, paymentStatus: e.target.value})}
                        className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
                        <option value="paid">Paid</option><option value="pending">Pending</option><option value="overdue">Overdue</option>
                      </select>
                    </div>
                    <button type="submit" className="w-full bg-[#ff4d00] text-white font-semibold py-2.5 rounded-lg text-sm">Update Membership</button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'plans' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Membership Plans</h2>
              <button onClick={() => setShowPlanForm(!showPlanForm)} className="flex items-center gap-2 bg-[#ff4d00] text-white px-4 py-2 rounded-lg text-sm font-medium">
                <Plus size={15} /> Create Plan
              </button>
            </div>
            {showPlanForm && (
              <div className="bg-[#111111] border border-[#222222] rounded-xl p-5 mb-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">New Plan</h3>
                  <button onClick={() => setShowPlanForm(false)}><X size={16} className="text-gray-400" /></button>
                </div>
                <form onSubmit={handleCreatePlan} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input placeholder="Plan name" value={planForm.name} onChange={e => setPlanForm({...planForm, name: e.target.value})} required className="bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                  <input placeholder="Price (₹)" type="number" value={planForm.price} onChange={e => setPlanForm({...planForm, price: e.target.value})} required className="bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                  <input placeholder="Duration (days)" type="number" value={planForm.durationInDays} onChange={e => setPlanForm({...planForm, durationInDays: e.target.value})} required className="bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                  <input placeholder="Features (comma separated)" value={planForm.features} onChange={e => setPlanForm({...planForm, features: e.target.value})} className="bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                  <input placeholder="Description" value={planForm.description} onChange={e => setPlanForm({...planForm, description: e.target.value})} className="bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00] sm:col-span-2" />
                  <button type="submit" className="bg-[#ff4d00] text-white rounded-lg px-4 py-2 text-sm font-medium sm:col-span-2">Create Plan</button>
                </form>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {plans.map(p => (
                <div key={p._id} className="bg-[#111111] border border-[#222222] rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold text-lg">{p.name}</h3>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEditPlan(p)} className="text-blue-400 hover:text-blue-300"><Pencil size={15} /></button>
                      <button onClick={() => handleDeletePlan(p._id)} className="text-red-400 hover:text-red-300"><Trash2 size={15} /></button>
                    </div>
                  </div>
                  <p className="text-[#ff4d00] text-2xl font-bold mb-2">₹{p.price}</p>
                  <p className="text-gray-400 text-sm mb-3">{p.durationInDays} days</p>
                  {p.features?.map((f, i) => <p key={i} className="text-gray-400 text-sm">• {f}</p>)}
                </div>
              ))}
              {plans.length === 0 && <p className="text-gray-500 text-sm">No plans yet. Create one!</p>}
            </div>
            {editPlan && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4">
                <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 w-full max-w-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold">Edit Plan</h3>
                    <button onClick={() => setEditPlan(null)}><X size={16} className="text-gray-400" /></button>
                  </div>
                  <form onSubmit={handleUpdatePlan} className="space-y-3">
                    <input placeholder="Plan name" value={editPlanForm.name} onChange={e => setEditPlanForm({...editPlanForm, name: e.target.value})} required className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                    <input placeholder="Price (₹)" type="number" value={editPlanForm.price} onChange={e => setEditPlanForm({...editPlanForm, price: e.target.value})} required className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                    <input placeholder="Duration (days)" type="number" value={editPlanForm.durationInDays} onChange={e => setEditPlanForm({...editPlanForm, durationInDays: e.target.value})} required className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                    <input placeholder="Features (comma separated)" value={editPlanForm.features} onChange={e => setEditPlanForm({...editPlanForm, features: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                    <input placeholder="Description" value={editPlanForm.description} onChange={e => setEditPlanForm({...editPlanForm, description: e.target.value})} className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#ff4d00]" />
                    <button type="submit" className="w-full bg-[#ff4d00] text-white font-semibold py-2.5 rounded-lg text-sm">Update Plan</button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
            <h2 className="text-white font-semibold mb-4">All Payments</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-gray-500 border-b border-[#222222]">
                  {['Invoice','Member','Amount','Method','Status','Date'].map(h => <th key={h} className="text-left pb-3 font-medium">{h}</th>)}
                </tr></thead>
                <tbody className="divide-y divide-[#1a1a1a]">
                  {payments.map(p => (
                    <tr key={p._id}>
                      <td className="py-3 text-gray-300">{p.invoiceNumber}</td>
                      <td className="py-3 text-white">{p.user?.name}</td>
                      <td className="py-3 text-white font-medium">₹{p.amount}</td>
                      <td className="py-3 text-gray-400 capitalize">{p.method}</td>
                      <td className="py-3"><span className={`px-2 py-1 rounded-full text-xs font-medium ${p.status === 'paid' ? 'bg-green-500/20 text-green-400' : p.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>{p.status}</span></td>
                      <td className="py-3 text-gray-400">{fmt(p.createdAt)}</td>
                    </tr>
                  ))}
                  {payments.length === 0 && <tr><td colSpan={6} className="py-6 text-center text-gray-500">No payments yet</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard