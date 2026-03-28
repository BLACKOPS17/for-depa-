'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Utensils, Zap, ShieldCheck, HeartPulse, ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    title: 'Fresh Ingredients',
    description: 'We use only locally sourced, farm-fresh ingredients to prepare every meal.',
    icon: Utensils,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Expert Nutritionists',
    description: 'Every plan is balanced by our certified nutritionists for your health goals.',
    icon: HeartPulse,
    color: 'bg-red-100 text-red-600',
  },
  {
    title: 'Hygienic Preparation',
    description: 'Our kitchens follow strict WHO safety and hygiene protocols.',
    icon: ShieldCheck,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Fast & Reliable',
    description: 'Hot meals delivered to your doorstep within 30 minutes of preparation.',
    icon: Zap,
    color: 'bg-blue-100 text-blue-600',
  },
];

const LandingPage = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20">
        <div className="absolute inset-0 z-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-6"
              >
                <Star size={16} fill="currentColor" />
                <span>Top Rated Meal Service in Town</span>
              </motion.div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-foreground leading-tight mb-6">
                Fresh <span className="text-primary italic">Flavorful</span> <br />
                Home-Style Meals
              </h1>
              <p className="text-lg text-foreground/70 mb-8 max-w-lg leading-relaxed">
                Take the stress out of meal prepping. Delicious, chef-crafted meals balanced for your lifestyle, delivered fresh every day.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link href="/book">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 flex items-center justify-center space-x-2"
                  >
                    <span>Start Your Plan</span>
                    <ArrowRight size={20} />
                  </motion.button>
                </Link>
                <Link href="/menu">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-white border-2 border-primary/20 text-foreground px-8 py-4 rounded-2xl font-bold text-lg hover:border-primary transition-colors"
                  >
                    View Menu
                  </motion.button>
                </Link>
              </div>
              
              <div className="mt-12 flex items-center space-x-6 text-sm text-foreground/50 font-medium">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden flex items-center justify-center text-xs font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <p>Trusted by <span className="text-foreground font-bold italic">5000+</span> happy foodies</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: 'spring' }}
              className="relative aspect-square max-w-lg mx-auto lg:max-w-none"
            >
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
              <div className="relative z-10 w-full h-full bg-muted rounded-[60px] transform rotate-3 overflow-hidden shadow-2xl border-4 border-white">
                {/* Replace with real image in next step */}
                <div className="w-full h-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white text-4xl font-bold">
                   FeastBox Magic
                </div>
              </div>
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-10 -right-10 bg-white p-6 rounded-3xl shadow-2xl z-20 border border-muted"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-2 rounded-xl text-green-600">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Quality</p>
                    <p className="text-lg font-bold">100% Organic</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, 20, 0],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl z-20 border border-muted"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/20 p-2 rounded-xl text-primary">
                    <Utensils size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">Service</p>
                    <p className="text-lg font-bold">On-Time Always</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold uppercase tracking-widest text-sm mb-4"
            >
              Why Choose Us
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-extrabold text-foreground"
            >
              Excellence in Every Bite
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-background p-8 rounded-[40px] border border-muted transition-all duration-300"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-foreground/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary rounded-[60px] p-12 lg:p-20 text-center text-white relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-8 transform rotate-12 opacity-10">
                <Utensils size={300} strokeWidth={1} />
             </div>
             <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl lg:text-6xl font-black mb-8">Ready to transform your dining experience?</h2>
                <p className="text-xl text-white/80 mb-12">
                  Join thousands of satisfied customers who have simplified their lives with FeastBox.
                </p>
                <Link href="/book">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-primary px-12 py-5 rounded-3xl font-black text-xl shadow-2xl"
                  >
                    Subscribe Now
                  </motion.button>
                </Link>
             </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
