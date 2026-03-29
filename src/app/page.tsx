'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Utensils,
  Zap,
  ShieldCheck,
  HeartPulse,
  ArrowRight,
  Star,
  ChevronDown,
  CheckCircle2,
  Clock,
  ShoppingBag,
  Quote
} from 'lucide-react';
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

const testimonials = [
  {
    name: "Aman Sharma",
    role: "Fitness Enthusiast",
    content: "FeastBox has completely changed my meal prep game. The Healthy Plan is perfectly balanced and tastes like a 5-star restaurant!",
    avatar: "AS"
  },
  {
    name: "Priya Patel",
    role: "Corporate Professional",
    content: "I love the variety in the Weekly Menu. It's so convenient to have fresh, home-style meals delivered right to my office.",
    avatar: "PP"
  },
  {
    name: "Rohan Gupta",
    role: "Busy Parent",
    content: "The Choice Plan is a lifesaver for our family. High quality, zero hassle, and always on time!",
    avatar: "RG"
  }
];

const faqs = [
  {
    question: "How do I choose my meals?",
    answer: "You can browse our Weekly Menu and select your dietary preferences during the booking process. We offer Veg, Non-Veg, and Flexitarian options."
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Absolutely! There are no long-term contracts. You can pause or cancel your plan through your dashboard at any time."
  },
  {
    question: "Where do you deliver?",
    answer: "We currently deliver across all major localities in Bangalore, Mumbai, and Delhi. We're expanding fast to other cities!"
  }
];

const LandingPage = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col bg-background">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
        style={{ scaleX: 0 }} // This would normally use useScroll, simplified for now
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-full h-full"
          >
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
            </svg>
          </motion.div>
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
                className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-black mb-10 tracking-widest border border-primary/20"
              >
                <Star size={16} fill="currentColor" />
                <span>#1 MEAL SUBSCRIPTION IN INDIA</span>
              </motion.div>
              <h1 className="text-4xl lg:text-6xl font-black text-foreground leading-tight mb-8 tracking-tight">
                Eat <span className="text-primary italic">Better.</span> <br />
                Live <span className="text-accent underline decoration-primary/30">Lighter.</span>
              </h1>
              <p className="text-xl text-foreground/70 mb-12 max-w-lg leading-relaxed font-medium">
                Premium, chef-crafted meal plans tailored to your health goals, delivered fresh every single day.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link href="/book">
                  <motion.button
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-[25px] font-black text-xl shadow-2xl shadow-primary/30 flex items-center justify-center space-x-3"
                  >
                    <span>Start Your Feast</span>
                    <ArrowRight size={22} />
                  </motion.button>
                </Link>
                <Link href="/menu">
                  <motion.button
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-white border-4 border-muted text-foreground px-10 py-5 rounded-[25px] font-black text-xl hover:border-primary transition-all"
                  >
                    Explore Menu
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, type: 'spring', bounce: 0.4 }}
              className="relative aspect-square max-w-xl mx-auto lg:max-w-none group"
            >
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[120px] animate-pulse group-hover:bg-primary/30 transition-colors" />
              <div className="relative z-10 w-full h-full bg-muted rounded-3xl transform rotate-2 overflow-hidden shadow-xl border-4 border-white group-hover:rotate-0 transition-transform duration-700">
                <div className="w-full h-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white text-3xl font-black italic p-12 text-center">
                  "Healthy is the New Delicious"
                </div>
              </div>

              {/* Floating Badge 1 */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-12 -right-6 bg-white p-7 rounded-[35px] shadow-2xl z-20 border border-muted"
              >
                <div className="flex items-center space-x-5">
                  <div className="bg-green-100 p-3 rounded-2xl text-green-600">
                    <ShieldCheck size={30} />
                  </div>
                  <div>
                    <p className="text-[10px] text-foreground/30 font-black uppercase tracking-widest leading-none mb-1">Quality Guaranteed</p>
                    <p className="text-xl font-black">100% Organic</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW: Secret Sauce (How it Works) Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-black uppercase tracking-[0.3em] text-sm mb-6"
            >
              The Secret Sauce
            </motion.p>
            <h2 className="text-3xl lg:text-5xl font-black tracking-tight">How it Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { step: "01", title: "Select Plan", text: "Choose a plan that fits your caloric needs.", icon: ShoppingBag, color: "bg-blue-100 text-blue-600" },
              { step: "02", title: "Chef Cooks", text: "Our masters prepare fresh meals every morning.", icon: Utensils, color: "bg-orange-100 text-orange-600" },
              { step: "03", title: "Swift Delivery", text: "Hot meals hit your doorstep in record time.", icon: Zap, color: "bg-primary/10 text-primary" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className={`w-24 h-24 ${item.color} rounded-[30px] flex items-center justify-center mb-10 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                  <item.icon size={40} />
                </div>
                <span className="text-6xl font-black text-foreground/5 mb-4 leading-none">{item.step}</span>
                <h3 className="text-2xl font-black mb-4">{item.title}</h3>
                <p className="text-foreground/50 font-medium">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-6"
            >
              Why Choose FeastBox
            </motion.p>
            <h2 className="text-3xl lg:text-5xl font-black tracking-tight">
              Excellence in <span className="text-primary italic underline decoration-primary/20 decoration-4">Every Bite</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -15, rotate: 1 }}
                className="bg-white p-8 rounded-3xl border-2 border-muted hover:border-primary/20 transition-all duration-500 shadow-sm hover:shadow-xl"
              >
                <div className={`w-20 h-20 ${feature.color} rounded-[25px] flex items-center justify-center mb-8`}>
                  <feature.icon size={36} />
                </div>
                <h3 className="text-2xl font-black mb-6 leading-tight">{feature.title}</h3>
                <p className="text-foreground/50 text-base leading-relaxed font-medium">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: Testimonials Carousel (Premium Grid) */}
      <section className="py-16 bg-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div>
              <p className="text-primary font-black uppercase tracking-[0.3em] text-sm mb-6">Social Proof</p>
              <h2 className="text-3xl lg:text-5xl font-black tracking-tight">Our Happy <br />Foodies</h2>
            </div>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={24} fill="#FF6B35" stroke="#FF6B35" />)}
              <span className="ml-4 font-black text-xl">4.9/5 Rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl border-2 border-muted relative group shadow-sm hover:shadow-xl transition-all"
              >
                <Quote className="absolute top-8 right-8 text-muted group-hover:text-primary/10 transition-colors" size={60} />
                <div className="flex items-center space-x-4 mb-10">
                  <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-xl">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="text-xl font-black">{t.name}</h4>
                    <p className="text-foreground/40 text-sm font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
                <p className="text-lg font-bold italic leading-relaxed text-foreground/80">
                  "{t.content}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-6">Kitchen Behind the Scenes</p>
            <h2 className="text-3xl lg:text-5xl font-black tracking-tight mb-8">See How We <span className="text-primary italic">Cook</span></h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="relative aspect-video max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-muted"
          >
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Generic placeholder, user can swap
              title="FeastBox Kitchen"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* NEW: Interactive FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-5xl font-black tracking-tight text-center">Common Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b-4 border-muted pb-6">
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center py-6 text-left group"
                >
                  <span className={`text-2xl font-black transition-colors ${activeFaq === idx ? 'text-primary' : 'group-hover:text-primary'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown className={`transition-transform duration-500 ${activeFaq === idx ? 'rotate-180 text-primary' : 'text-foreground/20'}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-lg text-foreground/50 font-medium pb-6 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Creative CTA Section */}
      <section className="relative w-full overflow-hidden bg-primary py-24">
        {/* Background Decorative Element */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-1/2 -right-1/4"
          >
            <Utensils size={800} strokeWidth={1} className="text-white" />
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center text-center text-white">
          <h2 className="text-5xl lg:text-7xl font-black mb-10 leading-none tracking-tight">
            Hungry? <br />
            <span className="italic text-secondary underline decoration-white-20 underline-offset-8">Join the Club.</span>
          </h2>
          <p className="text-2xl text-white/80 mb-16 font-bold max-w-2xl">
            Subscribe today and get <span className="text-white border-b-4 border-secondary/50">20% off</span> your first month!
          </p>
          <Link href="/book">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 30px 60px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary px-16 py-7 rounded-2xl font-black text-2xl shadow-3xl transform transition-transform"
            >
              Get Started Free
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
