import { useState } from 'react'
import { PRICING_PLANS } from './constants'
import { PricingCard, SparkleIcon } from './components'

function App() {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('pro')

  return (
    <div className="min-h-screen w-full bg-slate-950 relative overflow-x-hidden selection:bg-blue-500/30">
      {/* Ambient Background Effects */}
      {/* Top Left Blue Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      {/* Bottom Right Purple Glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-20 lg:py-24 flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-sm font-medium shadow-xl backdrop-blur-md">
            <SparkleIcon className="w-4 h-4 text-blue-400" />
            <span>Pricing</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
            Simple, Transparent Pricing
          </h1>

          <p className="text-slate-400 text-lg">
            Choose the perfect plan for your needs. All plans include a 14-day
            free trial.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full max-w-6xl mx-auto px-4 md:px-0">
          {PRICING_PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isSelected={selectedPlanId === plan.id}
              onSelect={setSelectedPlanId}
            />
          ))}
        </div>
      </main>

      {/* Decorative Grid Footer */}
      <div className="fixed bottom-0 w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent opacity-20" />
    </div>
  )
}

export default App
