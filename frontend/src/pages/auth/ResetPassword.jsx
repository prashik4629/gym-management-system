import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import API from '../../services/api'
import { Dumbbell, Lock } from 'lucide-react'

const ResetPassword = () => {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { token } = useParams()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await API.put(`/auth/reset-password/${token}`, { password })
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.message || 'Reset failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="bg-[#ff4d00] p-3 rounded-xl">
            <Dumbbell className="text-white" size={28} />
          </div>
          <span className="text-2xl font-bold text-white">GymPro</span>
        </div>

        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-1">Reset password</h2>
          <p className="text-gray-400 text-sm mb-6">Enter your new password</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">New Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" required
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-4 py-3 pl-10 text-sm focus:outline-none focus:border-[#ff4d00] transition-colors" />
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-[#ff4d00] hover:bg-[#e64400] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword