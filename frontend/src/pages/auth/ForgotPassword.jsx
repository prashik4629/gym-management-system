import { useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../../services/api'
import { Dumbbell, Mail } from 'lucide-react'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')
    try {
      const { data } = await API.post('/auth/forgot-password', { email })
      setMessage(data.message)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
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
          <h2 className="text-2xl font-bold text-white mb-1">Forgot password</h2>
          <p className="text-gray-400 text-sm mb-6">Enter your email to receive a reset link</p>

          {message && (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-lg mb-4 text-sm">
              {message}
            </div>
          )}
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com" required
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-4 py-3 pl-10 text-sm focus:outline-none focus:border-[#ff4d00] transition-colors" />
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full bg-[#ff4d00] hover:bg-[#e64400] text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50">
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-6">
            <Link to="/login" className="text-[#ff4d00] hover:underline font-medium">Back to login</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword