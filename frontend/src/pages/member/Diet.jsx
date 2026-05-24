import { useState } from 'react'
import MemberLayout from '../../layouts/MemberLayout'
import { Salad, Droplets, Plus, Minus } from 'lucide-react'

const dietPlans = {
  'fat-loss': {
    calories: 1800,
    protein: '150g',
    carbs: '150g',
    fats: '60g',
    meals: [
      { time: 'Breakfast (8:00 AM)', items: ['3 egg whites + 1 whole egg scrambled', 'Oats with skimmed milk (1 cup)', 'Green tea'] },
      { time: 'Mid Morning (11:00 AM)', items: ['Apple or pear', '10 almonds'] },
      { time: 'Lunch (1:00 PM)', items: ['Grilled chicken breast (150g)', 'Brown rice (1/2 cup)', 'Mixed vegetable salad', 'Buttermilk (1 glass)'] },
      { time: 'Pre Workout (4:00 PM)', items: ['Banana', 'Black coffee'] },
      { time: 'Post Workout (6:30 PM)', items: ['Whey protein shake', 'Sweet potato (small)'] },
      { time: 'Dinner (8:30 PM)', items: ['Fish or paneer (150g)', 'Steamed vegetables', 'Dal (1 bowl)'] },
    ]
  },
  'muscle-gain': {
    calories: 3000,
    protein: '200g',
    carbs: '350g',
    fats: '80g',
    meals: [
      { time: 'Breakfast (7:30 AM)', items: ['6 egg whites + 2 whole eggs', 'Oats (1.5 cups) with banana', 'Whole milk (1 glass)'] },
      { time: 'Mid Morning (10:30 AM)', items: ['Peanut butter sandwich (2 slices)', 'Protein shake'] },
      { time: 'Lunch (1:00 PM)', items: ['Chicken breast (200g)', 'White rice (1.5 cups)', 'Mixed dal', 'Salad with olive oil'] },
      { time: 'Pre Workout (4:00 PM)', items: ['2 bananas', 'Creatine + Pre-workout'] },
      { time: 'Post Workout (6:30 PM)', items: ['Whey protein (40g)', 'White rice (1 cup)', 'Boiled eggs (2)'] },
      { time: 'Dinner (9:00 PM)', items: ['Mutton/Chicken (200g)', 'Roti (3)', 'Sabzi + Dal', 'Curd (1 bowl)'] },
    ]
  },
  'maintenance': {
    calories: 2200,
    protein: '160g',
    carbs: '250g',
    fats: '70g',
    meals: [
      { time: 'Breakfast (8:00 AM)', items: ['4 egg whites + 1 whole egg', 'Multigrain toast (2 slices)', 'Orange juice or fruit'] },
      { time: 'Mid Morning (11:00 AM)', items: ['Mixed nuts (handful)', 'Greek yogurt'] },
      { time: 'Lunch (1:30 PM)', items: ['Chicken/Fish/Paneer (150g)', 'Rice or roti', 'Dal + sabzi', 'Salad'] },
      { time: 'Evening (5:00 PM)', items: ['Protein bar or shake', 'Tea/Coffee'] },
      { time: 'Post Workout (7:00 PM)', items: ['Protein shake', 'Fruit'] },
      { time: 'Dinner (8:30 PM)', items: ['Lean protein (150g)', 'Roti (2)', 'Vegetables + Dal'] },
    ]
  }
}

const Diet = () => {
  const [goal, setGoal] = useState('maintenance')
  const [water, setWater] = useState(0)

  const plan = dietPlans[goal]
  const waterGoal = 8

  return (
    <MemberLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Diet & Nutrition</h1>
        <p className="text-gray-400 text-sm mt-1">Personalized meal plan based on your goal</p>
      </div>

      {/* Goal Selector */}
      <div className="flex gap-3 mb-6 flex-wrap">
        {[
          { value: 'fat-loss', label: '🔥 Fat Loss' },
          { value: 'muscle-gain', label: '💪 Muscle Gain' },
          { value: 'maintenance', label: '⚖️ Maintenance' },
        ].map(g => (
          <button key={g.value} onClick={() => setGoal(g.value)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors
              ${goal === g.value ? 'bg-[#ff4d00] text-white' : 'bg-[#111111] text-gray-400 border border-[#222222] hover:text-white'}`}>
            {g.label}
          </button>
        ))}
      </div>

      {/* Macro Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Calories', value: plan.calories, unit: 'kcal', color: 'text-[#ff4d00]' },
          { label: 'Protein', value: plan.protein, unit: '', color: 'text-blue-400' },
          { label: 'Carbs', value: plan.carbs, unit: '', color: 'text-yellow-400' },
          { label: 'Fats', value: plan.fats, unit: '', color: 'text-green-400' },
        ].map(m => (
          <div key={m.label} className="bg-[#111111] border border-[#222222] rounded-2xl p-4 text-center">
            <p className="text-gray-400 text-xs mb-2">{m.label}</p>
            <p className={`text-xl font-bold ${m.color}`}>{m.value}</p>
            {m.unit && <p className="text-gray-500 text-xs">{m.unit}</p>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Meal Plan */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-white font-semibold mb-3">Daily Meal Schedule</h2>
          {plan.meals.map((meal, i) => (
            <div key={i} className="bg-[#111111] border border-[#222222] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-[#ff4d00]" />
                <span className="text-[#ff4d00] text-sm font-medium">{meal.time}</span>
              </div>
              <ul className="space-y-1">
                {meal.items.map((item, j) => (
                  <li key={j} className="text-gray-300 text-sm flex items-center gap-2">
                    <span className="text-gray-600">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Water Tracker */}
        <div>
          <h2 className="text-white font-semibold mb-3">Water Intake</h2>
          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6 text-center">
            <Droplets size={40} className="text-blue-400 mx-auto mb-3" />
            <p className="text-white text-3xl font-bold mb-1">{water}<span className="text-gray-400 text-lg"> / {waterGoal}</span></p>
            <p className="text-gray-400 text-sm mb-6">glasses today</p>

            {/* Progress */}
            <div className="w-full bg-[#222222] rounded-full h-3 mb-6">
              <div className="bg-blue-400 h-3 rounded-full transition-all"
                style={{ width: `${Math.min(100, (water / waterGoal) * 100)}%` }} />
            </div>

            <div className="flex items-center justify-center gap-4">
              <button onClick={() => setWater(Math.max(0, water - 1))}
                className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-white hover:border-[#ff4d00] transition-colors">
                <Minus size={16} />
              </button>
              <span className="text-white text-xl font-bold w-8 text-center">{water}</span>
              <button onClick={() => setWater(Math.min(waterGoal, water + 1))}
                className="w-10 h-10 rounded-full bg-[#ff4d00] flex items-center justify-center text-white hover:bg-[#e64400] transition-colors">
                <Plus size={16} />
              </button>
            </div>

            {water >= waterGoal && (
              <p className="text-green-400 text-sm mt-4">🎉 Daily goal achieved!</p>
            )}

            <div className="mt-6 grid grid-cols-4 gap-2">
              {Array.from({ length: waterGoal }).map((_, i) => (
                <div key={i} className={`h-8 rounded-lg transition-colors ${i < water ? 'bg-blue-400' : 'bg-[#1a1a1a]'}`} />
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-5 mt-4">
            <h3 className="text-white font-medium mb-3">💡 Nutrition Tips</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• Eat every 3-4 hours</li>
              <li>• Drink water before meals</li>
              <li>• Avoid processed foods</li>
              <li>• Sleep 7-8 hours daily</li>
              <li>• Track your calories</li>
            </ul>
          </div>
        </div>
      </div>
    </MemberLayout>
  )
}

export default Diet