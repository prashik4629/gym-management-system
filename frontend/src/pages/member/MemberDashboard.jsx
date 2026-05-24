import { useEffect, useState } from 'react'
import MemberLayout from '../../layouts/MemberLayout'
import API from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import { Calendar, CreditCard, Flame, Clock, TrendingUp, CheckCircle } from 'lucide-react'
import { format, differenceInDays } from 'date-fns'

const StatCard = ({ icon: Icon, label, value, sub, color }) => (
  <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5">
    <div className="flex items-center justify-between mb-4">
      <span className="text-gray-400 text-sm">{label}</span>
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon size={16} className="text-white" />
      </div>
    </div>
    <p className="text-white text-2xl font-bold">{value}</p>
    {sub && <p className="text-gray-500 text-xs mt-1">{sub}</p>}
  </div>
)

const MemberDashboard = () => {
  const { user } = useAuth()
  const [membership, setMembership] = useState(null)
  const [attendance, setAttendance] = useState([])
  const [stats, setStats] = useState(null)
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [markingAttendance, setMarkingAttendance] = useState(false)
  const [attendanceMsg, setAttendanceMsg] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [memRes, attRes, statsRes, payRes] = await Promise.all([
          API.get('/memberships/my'),
          API.get('/attendance/my'),
          API.get('/attendance/stats'),
          API.get('/payments/my'),
        ])
        setMembership(memRes.data.membership)
        setAttendance(attRes.data.attendance)
        setStats(statsRes.data.stats)
        setPayments(payRes.data.payments)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const handleMarkAttendance = async () => {
    setMarkingAttendance(true)
    setAttendanceMsg('')
    try {
      await API.post('/attendance/mark')
      setAttendanceMsg('✅ Attendance marked for today!')
      const res = await API.get('/attendance/stats')
      setStats(res.data.stats)
      const attRes = await API.get('/attendance/my')
      setAttendance(attRes.data.attendance)
    } catch (err) {
      setAttendanceMsg(err.response?.data?.message || 'Error marking attendance')
    } finally {
      setMarkingAttendance(false)
    }
  }

  const daysRemaining = membership
    ? differenceInDays(new Date(membership.endDate), new Date())
    : null

  if (loading) return (
    <MemberLayout>
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading...</div>
      </div>
    </MemberLayout>
  )

  return (
    <MemberLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-400 text-sm mt-1">{format(new Date(), 'EEEE, MMMM do yyyy')}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={CreditCard} label="Membership" color="bg-[#ff4d00]"
          value={membership?.plan?.name || 'No Plan'}
          sub={membership ? `${membership.status}` : 'Not subscribed'} />
        <StatCard icon={Clock} label="Days Remaining" color="bg-purple-600"
          value={daysRemaining !== null ? `${daysRemaining}d` : 'N/A'}
          sub={membership ? `Expires ${format(new Date(membership.endDate), 'MMM dd, yyyy')}` : '-'} />
        <StatCard icon={Flame} label="This Month" color="bg-orange-500"
          value={stats?.thisMonth ?? 0}
          sub="Attendance days" />
        <StatCard icon={TrendingUp} label="Total Visits" color="bg-green-600"
          value={stats?.total ?? 0}
          sub="All time" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Membership Card */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Membership Details</h2>
          {membership ? (
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">Plan</span>
                <span className="text-white text-sm font-medium">{membership.plan?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">Price</span>
                <span className="text-white text-sm font-medium">₹{membership.plan?.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">Start Date</span>
                <span className="text-white text-sm">{format(new Date(membership.startDate), 'MMM dd, yyyy')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">End Date</span>
                <span className="text-white text-sm">{format(new Date(membership.endDate), 'MMM dd, yyyy')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400 text-sm">Status</span>
                <span className={`text-xs px-2 py-1 rounded-full font-medium
                  ${membership.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {membership.status}
                </span>
              </div>

              {/* Progress bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Progress</span>
                  <span>{daysRemaining}d left</span>
                </div>
                <div className="w-full bg-[#222222] rounded-full h-2">
                  <div className="bg-[#ff4d00] h-2 rounded-full transition-all"
                    style={{ width: `${Math.max(0, Math.min(100, (daysRemaining / membership.plan?.durationInDays) * 100))}%` }} />
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-sm">No active membership. Contact admin.</p>
          )}
        </div>

        {/* Attendance */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Today's Attendance</h2>
          <div className="flex flex-col items-center justify-center py-4">
            <div className="w-20 h-20 rounded-full border-4 border-[#ff4d00] flex items-center justify-center mb-4">
              <Calendar size={32} className="text-[#ff4d00]" />
            </div>
            <p className="text-gray-400 text-sm mb-4 text-center">
              {format(new Date(), 'EEEE, MMM do')}
            </p>
            {attendanceMsg && (
              <p className={`text-sm mb-3 text-center ${attendanceMsg.includes('✅') ? 'text-green-400' : 'text-red-400'}`}>
                {attendanceMsg}
              </p>
            )}
            <button onClick={handleMarkAttendance} disabled={markingAttendance}
              className="bg-[#ff4d00] hover:bg-[#e64400] text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50">
              {markingAttendance ? 'Marking...' : 'Mark Attendance'}
            </button>
          </div>
        </div>

        {/* Recent Attendance */}
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
          <h2 className="text-white font-semibold mb-4">Recent Visits</h2>
          {attendance.length === 0 ? (
            <p className="text-gray-500 text-sm">No attendance records yet.</p>
          ) : (
            <div className="space-y-2">
              {attendance.slice(0, 7).map((a) => (
                <div key={a._id} className="flex items-center gap-3 py-2 border-b border-[#1a1a1a]">
                  <CheckCircle size={14} className="text-green-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">
                    {format(new Date(a.date), 'EEE, MMM dd yyyy')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Payment History */}
      <div className="mt-6 bg-[#111111] border border-[#222222] rounded-2xl p-6">
        <h2 className="text-white font-semibold mb-4">Payment History</h2>
        {payments.length === 0 ? (
          <p className="text-gray-500 text-sm">No payment records found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 border-b border-[#222222]">
                  <th className="text-left pb-3 font-medium">Invoice</th>
                  <th className="text-left pb-3 font-medium">Amount</th>
                  <th className="text-left pb-3 font-medium">Method</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                  <th className="text-left pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1a1a]">
                {payments.map((p) => (
                  <tr key={p._id}>
                    <td className="py-3 text-gray-300">{p.invoiceNumber}</td>
                    <td className="py-3 text-white font-medium">₹{p.amount}</td>
                    <td className="py-3 text-gray-400 capitalize">{p.method}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium
                        ${p.status === 'paid' ? 'bg-green-500/20 text-green-400' :
                          p.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 text-gray-400">
                      {format(new Date(p.createdAt), 'MMM dd, yyyy')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </MemberLayout>
  )
}

export default MemberDashboard