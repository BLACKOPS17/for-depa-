'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, Zap, HeartPulse, User, Users, Star } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Basic Plan',
    price: { weekly: 500, monthly: 2000 },
    description: 'Perfect for starters and students.',
    features: [
      '1 Meal per day',
      'Standard Menu',
      'Free Delivery',
      'Standard Support',
      'Weekly Billing',
    ],
    icon: User,
    color: 'border-muted bg-white',
    accent: 'background',
    btnColor: 'bg-muted text-foreground hover:bg-foreground hover:text-white',
  },
  {
    name: 'Healthy Plan',
    price: { weekly: 800, monthly: 3000 },
    description: 'Balanced meals for fitness enthusiasts.',
    features: [
      '2 Meals per day',
      'Nutritional Info included',
      'Custom Dietary Options',
      'Priority Delivery',
      'Weekly/Monthly Billing',
    ],
    icon: HeartPulse,
    color: 'border-primary bg-primary/5',
    accent: 'primary',
    btnColor: 'bg-primary text-white shadow-lg shadow-primary/20',
    popular: true,
  },
  {
    name: 'Choice Plan',
    price: { weekly: 1100, monthly: 4000 },
    description: 'Ultimate flexibility and premium meals.',
    features: [
      '3 Meals per day',
      'Full Menu Access',
      'Zero Delivery Fee',
      '24/7 VIP Support',
      'Monthly Billing Perks',
    ],
    icon: Users,
    color: 'border-accent bg-accent/5',
    accent: 'accent',
    btnColor: 'bg-accent text-white shadow-lg shadow-accent/20',
  },
];

const PlansPage = () => {
  const [isMonthly, setIsMonthly] = useState(true);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary font-bold tracking-widest uppercase text-sm mb-4"
        >
          Pricing Plans
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl lg:text-5xl font-black mb-6"
        >
          Choose Your <span className="text-primary">Perfect</span> Plan
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-foreground/60 max-w-2xl mx-auto italic"
        >
          No hidden fees. Change or cancel your plan anytime.
        </motion.p>
      </div>

      {/* Toggle */}
      <div className="flex justify-center items-center space-x-4 mb-16">
        <span className={`text-sm font-bold ${!isMonthly ? 'text-primary' : 'text-foreground/40'}`}>Weekly</span>
        <button
          onClick={() => setIsMonthly(!isMonthly)}
          className="w-16 h-8 bg-muted rounded-full relative p-1 transition-all"
        >
          <motion.div
            animate={{ x: isMonthly ? 32 : 0 }}
            className="w-6 h-6 bg-primary rounded-full shadow-md"
          />
        </button>
        <span className={`text-sm font-bold ${isMonthly ? 'text-primary' : 'text-foreground/40'}`}>
          Monthly <span className="text-[10px] bg-primary/10 px-2 py-0.5 rounded ml-1 uppercase">Save 20%</span>
        </span>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative rounded-3xl p-8 border-2 transition-all duration-500 hover:scale-105 ${plan.color}`}
          >
            {plan.popular && (
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-primary text-white px-6 py-2 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-xl">
                Most Popular
              </div>
            )}
            
            <div className="mb-8">
              <div className={`w-16 h-16 rounded-3xl mb-6 flex items-center justify-center bg-${plan.accent}/20 text-${plan.accent}`}>
                 <plan.icon size={32} />
              </div>
              <h3 className="text-2xl font-black mb-3">{plan.name}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{plan.description}</p>
            </div>

            <div className="mb-10 flex items-baseline space-x-1">
              <span className="text-3xl lg:text-4xl font-black">Rs.{isMonthly ? plan.price.monthly : plan.price.weekly}</span>
              <span className="text-foreground/40 text-sm font-bold">/{isMonthly ? 'mo' : 'wk'}</span>
            </div>

            <ul className="space-y-4 mb-10">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center space-x-3 text-sm">
                  <div className="bg-green-100 p-1 rounded-full text-green-600">
                    <Check size={14} strokeWidth={4} />
                  </div>
                  <span className="text-foreground/70 font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/book">
               <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-5 rounded-[25px] font-black text-lg transition-all ${plan.btnColor}`}
              >
                Choose {plan.name}
              </motion.button>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
         <div className="inline-flex items-center space-x-8 bg-muted/30 px-8 py-5 rounded-3xl border-2 border-dashed border-foreground/10">
            <div className="flex -space-x-3">
               {[1,2,3].map(i => <div key={i} className="w-10 h-10 bg-muted rounded-full border-4 border-background flex items-center justify-center text-xs font-black">U{i}</div>)}
            </div>
            <p className="text-foreground/60 text-sm italic font-medium">
               "FeastBox changed my life! I lost 5kg in 2 months while eating delicious food every day."
               <br />
               <span className="text-foreground font-black not-italic text-xs">— Sarah T., Active Member</span>
            </p>
         </div>
      </div>
    </div>
  );
};

export default PlansPage;
