import { useEffect, useState } from 'react'
import { Bell, CheckCircle, Loader2 } from 'lucide-react'
import API from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import MemberLayout from '../../layouts/MemberLayout'

const formatDate = (d) => {
  try {
    return new Date(d).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return d
  }
}

export default function NotificationsPage() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  const fetchNotifications = async () => {
    setLoading(true)
    setErrorMsg('')
    try {
      const res = await API.get('/notifications')
      setNotifications(res.data.notifications || [])
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to load notifications')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!user) return
    queueMicrotask(() => {
      fetchNotifications()
    })
  }, [user])


  const markAsRead = async (id) => {
    try {
      await API.put(`/notifications/${id}/read`)
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      )
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to mark as read')
    }
  }

  return (
    <MemberLayout>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Bell className="text-[#ff4d00]" size={24} />
          <h1 className="text-2xl font-semibold">Notifications</h1>
        </div>
        <p className="text-gray-400 text-sm">Your latest updates</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="animate-spin text-gray-500" />
        </div>
      ) : errorMsg ? (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl">
          {errorMsg}
        </div>
      ) : notifications.length === 0 ? (
        <div className="text-center py-16 text-gray-600">
          <Bell className="mx-auto mb-3 opacity-30" size={44} />
          <p>No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`p-4 rounded-xl border transition-colors ${
                n.isRead
                  ? 'bg-gray-900 border-gray-800'
                  : 'bg-[#111111] border-red-900/50'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-semibold truncate">{n.title}</h3>
                    {!n.isRead && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-red-600/20 text-red-300 border border-red-600/30">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">{n.message}</p>
                  <p className="text-gray-500 text-xs mt-2">{formatDate(n.createdAt)}</p>
                </div>

                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  {n.isRead ? (
                    <CheckCircle size={18} className="text-green-400" />
                  ) : (
                    <button
                      onClick={() => markAsRead(n._id)}
                      className="px-3 py-2 rounded-lg bg-[#ff4d00] hover:bg-[#e64400] text-white text-xs font-medium transition-colors"
                    >
                      Mark read
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </MemberLayout>
  )
}

