import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: 0,
    period: "month",
    description: "Perfect for getting started",
    features: [
      { text: "5 AI generations per day", included: true },
      { text: "Basic script writing", included: true },
      { text: "Social media captions", included: true },
      { text: "Basic image generation", included: true },
      { text: "Advanced AI features", included: false },
      { text: "Priority support", included: false }
    ],
    buttonText: "Get Started Free",
    popular: false
  },
  {
    name: "Pro",
    price: 29,
    period: "month",
    description: "For content creators and marketers",
    features: [
      { text: "Unlimited AI generations", included: true },
      { text: "Advanced script writing", included: true },
      { text: "YouTube SEO optimization", included: true },
      { text: "Premium image generation", included: true },
      { text: "Content calendar", included: true },
      { text: "Priority support", included: true }
    ],
    buttonText: "Upgrade to Pro",
    popular: true
  },
  {
    name: "Enterprise",
    price: 99,
    period: "month",
    description: "For teams and agencies",
    features: [
      { text: "Everything in Pro", included: true },
      { text: "Team collaboration", included: true },
      { text: "White-label options", included: true },
      { text: "API access", included: true },
      { text: "Custom integrations", included: true },
      { text: "Dedicated support", included: true }
    ],
    buttonText: "Contact Sales",
    popular: false
  }
];

export default function Pricing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="pricing" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Choose Your <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">Perfect Plan</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Start free and scale as you grow. All plans include our core AI features.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative bg-gradient-to-br from-slate-800/50 to-slate-700/30 p-8 rounded-2xl backdrop-blur-sm border ${
                plan.popular 
                  ? 'border-primary-500/50 transform scale-105 from-primary-500/10 to-secondary-500/10' 
                  : 'border-slate-700/50'
              }`}
              data-testid={`pricing-plan-${plan.name.toLowerCase()}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold mb-4">
                  ${plan.price}
                  <span className="text-lg text-gray-400">/{plan.period}</span>
                </div>
                <p className="text-gray-300">{plan.description}</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-gray-500 mr-3 flex-shrink-0" />
                    )}
                    <span className={feature.included ? '' : 'text-gray-500'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button 
                data-testid={`button-${plan.name.toLowerCase()}-plan`}
                className={`w-full px-6 py-3 rounded-xl font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:from-primary-600 hover:to-secondary-600 transform hover:scale-105'
                    : 'border border-gray-600 text-white hover:bg-white/10'
                }`}
              >
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
