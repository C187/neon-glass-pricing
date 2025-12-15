import { PricingPlan } from '../types'
import { CheckIcon } from './CheckIcon'

interface PricingCardProps {
  plan: PricingPlan
  isSelected: boolean
  onSelect: (id: string) => void
}

export function PricingCard({ plan, isSelected, onSelect }: PricingCardProps) {
  const { name, price, description, isPopular, features } = plan

  return (
    <div
      className={`
        relative 
        flex flex-col 
        p-8 
        rounded-3xl 
        border 
        transition-all 
        duration-500 
        ease-out 
        cursor-pointer
        group
        hover:scale-105
        hover:z-10
        backdrop-blur-sm
        ${
          isSelected
            ? 'border-blue-500/80 bg-blue-900/10 shadow-[0_0_50px_-12px_rgba(59,130,246,0.5)]'
            : isPopular
              ? 'border-slate-700 bg-slate-900/40'
              : 'border-slate-800 bg-slate-900/20'
        }
      `}
      onClick={() => onSelect(plan.id)}
    >
      {/* Background glow for selected state */}
      {isSelected && (
        <div className="absolute inset-0 rounded-3xl bg-blue-500/5 transition-opacity duration-500 pointer-events-none" />
      )}

      {/* Grid Pattern Effect (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute top-8 right-8">
          <span className="px-3 py-1 text-xs font-medium text-blue-200 bg-blue-500/20 border border-blue-500/30 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.3)]">
            Popular
          </span>
        </div>
      )}

      {/* Header Section */}
      <div className="mb-8 relative z-10">
        <h3 className="text-2xl font-medium text-slate-200 mb-4">{name}</h3>
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-5xl font-bold text-white tracking-tight">
            ${price}
          </span>
          <span className="text-slate-400 text-sm">/month</span>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed max-w-[90%]">
          {description}
        </p>
      </div>

      {/* CTA Button with Animation */}
      <button
        className={`
          w-full 
          py-3.5 
          rounded-full 
          font-semibold 
          text-sm 
          transition-all 
          duration-300
          relative
          overflow-hidden
          ${
            isSelected
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
              : 'bg-white text-slate-950 hover:bg-slate-100'
          }
        `}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          Get Started
        </span>

        {/* Shimmer effect overlay for the button */}
        {isSelected && (
          <div className="absolute inset-0 -translate-x-full group-hover:animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
        )}
      </button>

      {/* Separator */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent my-8 opacity-50" />

      {/* Features List */}
      <div className="flex-1 relative z-10">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-6">
          Features
        </p>
        <ul className="space-y-4">
          {features.map((feature, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm text-slate-300 group/item"
            >
              <div
                className={`mt-0.5 rounded-full p-0.5 transition-colors ${
                  isSelected
                    ? 'text-blue-400'
                    : 'text-slate-500 group-hover:text-blue-400'
                }`}
              >
                <CheckIcon className="w-4 h-4" />
              </div>
              <span className="group-hover/item:text-white transition-colors duration-200">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Blue Glow on Hover (Bottom) */}
      <div
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-blue-600/20 blur-[60px] rounded-full pointer-events-none transition-opacity duration-500 ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
        }`}
      />
    </div>
  )
}
