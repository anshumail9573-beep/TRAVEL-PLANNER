export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-900 text-white">
      {/* Navigation */}
      <nav className="px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold">✈️ Travel Planner</h1>
        <div className="space-x-4">
          <a href="/login" className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100">
            Login
          </a>
          <a href="/register" className="px-6 py-2 bg-blue-700 rounded-lg font-semibold hover:bg-blue-800">
            Sign Up
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-6xl font-bold mb-6">Plan Your Perfect Journey</h2>
        <p className="text-2xl mb-12 text-blue-100">
          AI-powered travel planning with itinerary generation, budget tracking, and collaborative planning
        </p>
        <a href="/register" className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100">
          Get Started Free
        </a>
      </div>

      {/* Features */}
      <div className="bg-white text-gray-900 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16">Amazing Features</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '📍', title: 'Smart Destinations', desc: 'Explore millions of destinations with detailed info' },
              { icon: '🤖', title: 'AI Itinerary', desc: 'Generate personalized itineraries in seconds' },
              { icon: '💰', title: 'Budget Tracker', desc: 'Track expenses and manage your travel budget' },
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
