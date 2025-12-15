import { PricingPlan } from './types'

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    description: 'Perfect for individuals and small teams getting started',
    isPopular: false,
    features: [
      'Up to 5 team members',
      '10GB cloud storage',
      'Basic analytics dashboard',
      'Email support',
      'API access',
      'Mobile app access',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99,
    description: 'Best for growing teams that need more power and flexibility',
    isPopular: true,
    features: [
      'Everything in Starter',
      'Unlimited team members',
      '100GB cloud storage',
      'Advanced analytics',
      'Priority support',
      'Custom integrations',
      'SSO authentication',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    price: 299,
    description: 'For enterprises requiring advanced security and control',
    isPopular: false,
    features: [
      'Everything in Pro',
      'Unlimited storage',
      'Dedicated account manager',
      '24/7 phone support',
      'Custom contracts',
      'On-premise deployment',
    ],
  },
]
