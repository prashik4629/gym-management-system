import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Dumbbell, Menu, X, Check, ChevronDown, ChevronUp, Mail, Phone, MapPin } from 'lucide-react'


const Landing = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const [bmi, setBmi] = useState(null)
  const [bmiForm, setBmiForm] = useState({ height: '', weight: '' })
  const [contact, setContact] = useState({ name: '', email: '', message: '' })
  const [contactSent, setContactSent] = useState(false)

  const plans = [
    { name: 'Basic', price: 999, duration: '1 Month', features: ['Gym Access', 'Locker Room', 'Basic Equipment', 'Fitness Assessment'], popular: false },
    { name: 'Pro', price: 1999, duration: '1 Month', features: ['Everything in Basic', '2 Trainer Sessions', 'Diet Consultation', 'Group Classes', 'Supplements Discount'], popular: true },
    { name: 'Elite', price: 3499, duration: '1 Month', features: ['Everything in Pro', 'Unlimited Trainer Sessions', 'Custom Diet Plan', 'Priority Booking', 'Guest Passes'], popular: false },
  ]

  const faqs = [
    { q: 'What are the gym timings?', a: 'We are open Monday to Saturday from 5:00 AM to 11:00 PM and Sunday from 6:00 AM to 9:00 PM.' },
    { q: 'Can I freeze my membership?', a: 'Yes, you can freeze your membership for up to 30 days per year. Contact admin to freeze.' },
    { q: 'Do you offer personal training?', a: 'Yes, we have certified personal trainers available. Pro and Elite plans include trainer sessions.' },
    { q: 'Is there a joining fee?', a: 'No joining fee for new members. Just pay the membership fee and get started.' },
    { q: 'Can I cancel my membership anytime?', a: 'Yes, you can cancel anytime. Refunds are processed on a pro-rata basis.' },
  ]

  const features = [
    { icon: '🏋️', title: 'Modern Equipment', desc: 'State of the art fitness equipment updated regularly' },
    { icon: '👨‍🏫', title: 'Expert Trainers', desc: 'Certified trainers to guide your fitness journey' },
    { icon: '🥗', title: 'Diet Consultation', desc: 'Personalized nutrition plans for your goals' },
    { icon: '📱', title: 'Digital Tracking', desc: 'Track attendance, workouts and progress online' },
    { icon: '🚿', title: 'Premium Facilities', desc: 'Clean locker rooms, showers and rest areas' },
    { icon: '🕐', title: 'Flexible Timings', desc: 'Open early morning to late night for your convenience' },
  ]

  const calculateBMI = () => {
    const h = parseFloat(bmiForm.height) / 100
    const w = parseFloat(bmiForm.weight)
    if (!h || !w) return
    const result = (w / (h * h)).toFixed(1)
    setBmi(result)
  }

  const getBmiCategory = (bmi) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-400' }
    if (bmi < 25) return { label: 'Normal', color: 'text-green-400' }
    if (bmi < 30) return { label: 'Overweight', color: 'text-yellow-400' }
    return { label: 'Obese', color: 'text-red-400' }
  }

  const handleContact = (e) => {
    e.preventDefault()
    setContactSent(true)
    setContact({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/90 backdrop-blur border-b border-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#ff4d00] p-2 rounded-lg"><Dumbbell size={20} className="text-white" /></div>
            <span className="text-white font-bold text-xl">GymPro</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Plans', 'BMI', 'FAQ', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-white text-sm transition-colors">{item}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-gray-400 hover:text-white text-sm transition-colors">Login</Link>
            <Link to="/register" className="bg-[#ff4d00] hover:bg-[#e64400] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">Join Now</Link>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-400">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#111111] border-t border-[#222222] px-6 py-4 space-y-3">
            {['Features', 'Plans', 'BMI', 'FAQ', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                className="block text-gray-400 hover:text-white text-sm">{item}</a>
            ))}
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="text-gray-400 text-sm">Login</Link>
              <Link to="/register" className="bg-[#ff4d00] text-white px-4 py-2 rounded-lg text-sm font-medium">Join Now</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#ff4d00]/10 border border-[#ff4d00]/20 text-[#ff4d00] px-4 py-2 rounded-full text-sm mb-6">
            <Dumbbell size={14} /> Premium Fitness Center
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Transform Your
            <span className="text-[#ff4d00]"> Body</span>
            <br />Transform Your Life
          </h1>
          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Join GymPro and get access to world-class equipment, expert trainers, and a community that pushes you to be your best.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-[#ff4d00] hover:bg-[#e64400] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors">
              Start Your Journey
            </Link>
            <a href="#plans" className="border border-[#333333] hover:border-[#ff4d00] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors">
              View Plans
            </a>
          </div>
          <div className="flex items-center justify-center gap-8 mt-16 text-center">
            {[['500+', 'Members'], ['20+', 'Trainers'], ['50+', 'Equipment'], ['5★', 'Rating']].map(([num, label]) => (
              <div key={label}>
                <p className="text-3xl font-bold text-[#ff4d00]">{num}</p>
                <p className="text-gray-400 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose <span className="text-[#ff4d00]">GymPro?</span></h2>
            <p className="text-gray-400">Everything you need to achieve your fitness goals</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-[#111111] border border-[#222222] rounded-2xl p-6 hover:border-[#ff4d00]/30 transition-colors">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-20 px-6 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Membership <span className="text-[#ff4d00]">Plans</span></h2>
            <p className="text-gray-400">Choose the plan that fits your goals and budget</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <div key={i} className={`relative bg-[#111111] rounded-2xl p-8 border transition-colors
                ${plan.popular ? 'border-[#ff4d00]' : 'border-[#222222] hover:border-[#ff4d00]/30'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff4d00] text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <h3 className="text-white font-bold text-xl mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-[#ff4d00]">₹{plan.price}</span>
                  <span className="text-gray-400 text-sm">/{plan.duration}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300 text-sm">
                      <Check size={16} className="text-[#ff4d00] flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/register"
                  className={`block text-center py-3 rounded-xl font-semibold transition-colors
                    ${plan.popular ? 'bg-[#ff4d00] hover:bg-[#e64400] text-white' : 'border border-[#333333] hover:border-[#ff4d00] text-white'}`}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BMI Calculator */}
      <section id="bmi" className="py-20 px-6">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-4">BMI <span className="text-[#ff4d00]">Calculator</span></h2>
            <p className="text-gray-400">Check your Body Mass Index</p>
          </div>
          <div className="bg-[#111111] border border-[#222222] rounded-2xl p-8">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Height (cm)</label>
                <input type="number" placeholder="175" value={bmiForm.height}
                  onChange={e => setBmiForm({...bmiForm, height: e.target.value})}
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#ff4d00]" />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Weight (kg)</label>
                <input type="number" placeholder="70" value={bmiForm.weight}
                  onChange={e => setBmiForm({...bmiForm, weight: e.target.value})}
                  className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#ff4d00]" />
              </div>
            </div>
            <button onClick={calculateBMI}
              className="w-full bg-[#ff4d00] hover:bg-[#e64400] text-white py-3 rounded-xl font-semibold transition-colors mb-6">
              Calculate BMI
            </button>
            {bmi && (
              <div className="text-center p-6 bg-[#1a1a1a] rounded-xl">
                <p className="text-gray-400 text-sm mb-2">Your BMI</p>
                <p className="text-5xl font-bold text-white mb-2">{bmi}</p>
                <p className={`text-lg font-semibold ${getBmiCategory(bmi).color}`}>{getBmiCategory(bmi).label}</p>
                <div className="mt-4 grid grid-cols-4 gap-2 text-xs">
                  {[['< 18.5', 'Underweight', 'text-blue-400'], ['18.5-24.9', 'Normal', 'text-green-400'], ['25-29.9', 'Overweight', 'text-yellow-400'], ['> 30', 'Obese', 'text-red-400']].map(([range, label, color]) => (
                    <div key={label} className="text-center">
                      <p className={`font-medium ${color}`}>{range}</p>
                      <p className="text-gray-500">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 bg-[#050505]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked <span className="text-[#ff4d00]">Questions</span></h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#111111] border border-[#222222] rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="text-white font-medium">{faq.q}</span>
                  {openFaq === i ? <ChevronUp size={18} className="text-[#ff4d00]" /> : <ChevronDown size={18} className="text-gray-400" />}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-gray-400 text-sm">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Get In <span className="text-[#ff4d00]">Touch</span></h2>
            <p className="text-gray-400">Have questions? We'd love to hear from you</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              {[
                { icon: MapPin, label: 'Address', value: '123 Fitness Street, Mumbai, Maharashtra 400001' },
                { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
                { icon: Mail, label: 'Email', value: 'info@gympro.com' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="bg-[#ff4d00]/10 p-3 rounded-lg">
                    <Icon size={20} className="text-[#ff4d00]" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{label}</p>
                    <p className="text-white">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#111111] border border-[#222222] rounded-2xl p-6">
              {contactSent ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">✅</div>
                  <p className="text-white font-semibold text-lg">Message Sent!</p>
                  <p className="text-gray-400 text-sm mt-2">We'll get back to you soon.</p>
                  <button onClick={() => setContactSent(false)} className="mt-4 text-[#ff4d00] text-sm hover:underline">Send another</button>
                </div>
              ) : (
                <form onSubmit={handleContact} className="space-y-4">
                  <input placeholder="Your Name" value={contact.name}
                    onChange={e => setContact({...contact, name: e.target.value})} required
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#ff4d00]" />
                  <input placeholder="Your Email" type="email" value={contact.email}
                    onChange={e => setContact({...contact, email: e.target.value})} required
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#ff4d00]" />
                  <textarea placeholder="Your Message" rows={4} value={contact.message}
                    onChange={e => setContact({...contact, message: e.target.value})} required
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#ff4d00] resize-none" />
                  <button type="submit"
                    className="w-full bg-[#ff4d00] hover:bg-[#e64400] text-white py-3 rounded-xl font-semibold transition-colors">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
<footer className="bg-[#050505] border-t border-[#1a1a1a] py-10 px-6">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
    <div className="flex items-center gap-2">
      <div className="bg-[#ff4d00] p-2 rounded-lg"><Dumbbell size={16} className="text-white" /></div>
      <span className="text-white font-bold">GymPro</span>
    </div>
    <p className="text-gray-500 text-sm">© 2026 GymPro. All rights reserved.</p>
    <div className="flex items-center gap-4">
  <span className="text-gray-500 text-sm">Follow us on social media</span>
</div>
  </div>
</footer>
    </div>
  )
}

export default Landing