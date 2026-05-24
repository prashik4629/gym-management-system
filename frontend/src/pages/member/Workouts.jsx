import { useEffect, useState } from 'react'
import MemberLayout from '../../layouts/MemberLayout'
import API from '../../services/api'
import { Dumbbell, Filter } from 'lucide-react'

const Workouts = () => {
  const [workouts, setWorkouts] = useState([])
  const [loading, setLoading] = useState(true)
  const [level, setLevel] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    fetchWorkouts()
  }, [level, category])

  const fetchWorkouts = async () => {
    try {
      const params = {}
      if (level) params.level = level
      if (category) params.category = category
      const { data } = await API.get('/workouts', { params })
      setWorkouts(data.workouts)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  return (
    <MemberLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Workout Plans</h1>
        <p className="text-gray-400 text-sm mt-1">Browse your assigned workout schedules</p>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <select value={level} onChange={e => setLevel(e.target.value)}
          className="bg-[#111111] border border-[#222222] text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
          <option value="">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        <select value={category} onChange={e => setCategory(e.target.value)}
          className="bg-[#111111] border border-[#222222] text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#ff4d00]">
          <option value="">All Categories</option>
          <option value="strength">Strength</option>
          <option value="cardio">Cardio</option>
          <option value="flexibility">Flexibility</option>
          <option value="hiit">HIIT</option>
          <option value="yoga">Yoga</option>
        </select>
        {(level || category) && (
          <button onClick={() => { setLevel(''); setCategory('') }}
            className="text-sm text-gray-400 hover:text-white px-3 py-2 border border-[#222222] rounded-lg">
            Clear filters
          </button>
        )}
      </div>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : workouts.length === 0 ? (
        <div className="bg-[#111111] border border-[#222222] rounded-2xl p-12 text-center">
          <Dumbbell size={40} className="text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400">No workouts found. Check back later!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {workouts.map(w => (
            <div key={w._id} className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-semibold text-lg">{w.title}</h3>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium
                    ${w.level === 'beginner' ? 'bg-green-500/20 text-green-400' :
                      w.level === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'}`}>
                    {w.level}
                  </span>
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-[#ff4d00]/20 text-[#ff4d00] capitalize">
                    {w.category}
                  </span>
                </div>
              </div>

              {/* Exercises */}
              <div className="space-y-3 mt-4">
                {w.exercises?.map((ex, i) => (
                  <div key={i} className="bg-[#1a1a1a] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm font-medium">{ex.name}</span>
                      <span className="text-[#ff4d00] text-xs font-medium">{ex.sets} sets × {ex.reps}</span>
                    </div>
                    {ex.targetMuscle && (
                      <span className="text-gray-500 text-xs">Target: {ex.targetMuscle}</span>
                    )}
                    {ex.description && (
                      <p className="text-gray-400 text-xs mt-1">{ex.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </MemberLayout>
  )
}

export default Workouts