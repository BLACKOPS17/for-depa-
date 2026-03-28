'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, User, Phone, Calendar, Utensils, Zap, ShoppingCart, ArrowRight, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const steps = [
  { id: 1, name: 'Personal Info', icon: User },
  { id: 2, name: 'Select Plan', icon: ShoppingCart },
  { id: 3, name: 'Preferences', icon: Utensils },
  { id: 4, name: 'Confirmation', icon: Check },
];

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    plan: '',
    pref: '',
  });
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const nextStep = () => {
    if (step === 1 && (!formData.name || !formData.phone)) {
      setMessage('Name and Phone are required!');
      return;
    }
    if (step === 1 && formData.phone.length !== 10) {
      setMessage('Enter a valid 10-digit phone number!');
      return;
    }
    if (step === 2 && !formData.plan) {
      setMessage('Please select a plan!');
      return;
    }
    if (step === 3 && (!formData.date || !formData.pref)) {
      setMessage('Date and Preference are required!');
      return;
    }
    
    setMessage('');
    setStep(prev => prev + 1);
  };

  const prevStep = () => setStep(prev => prev - 1);

  const bookNow = () => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
      
      const duplicate = bookings.find((b: any) => b.phone === formData.phone && b.plan === formData.plan);
      
      if (duplicate) {
        setMessage(`This number already booked the ${formData.plan} plan!`);
        setIsSubmitting(false);
        setStep(2); // Go back to plan selection
        return;
      }

      const newBooking = {
        ...formData,
        id: Date.now(),
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };

      bookings.push(newBooking);
      localStorage.setItem('bookings', JSON.stringify(bookings));
      
      setStep(4);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-6xl font-black mb-4">Book Your <span className="text-primary italic">Feast</span></h1>
        <p className="text-foreground/50">Follow the simple steps to start your health journey today.</p>
      </div>

      {/* Progress Bar */}
      <div className="flex justify-between items-center mb-16 max-w-2xl mx-auto px-4">
        {steps.map((s, i) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center relative z-10">
              <div 
                className={`w-14 h-14 rounded-[18px] flex items-center justify-center transition-all border-4 ${
                  step >= s.id ? 'bg-primary border-primary text-white' : 'bg-white border-muted text-foreground/30'
                }`}
              >
                <s.icon size={24} />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-[0.2em] mt-3 ${
                step >= s.id ? 'text-primary' : 'text-foreground/30'
              }`}>
                {s.name}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-grow h-1 mx-4 bg-muted mb-6">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: step > s.id ? '100%' : '0%' }}
                  className="h-full bg-primary"
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="bg-white rounded-[50px] p-10 lg:p-16 border-4 border-muted shadow-2xl relative overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-12 -mt-12 blur-3xl" />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10"
          >
            {step === 1 && (
              <div className="space-y-8">
                <div className="text-center md:text-left mb-10">
                   <h2 className="text-3xl font-black mb-2">Welcome! Let's get to know you.</h2>
                   <p className="text-foreground/50 font-medium italic">"Tell us who you are so we can serve you better."</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-foreground/40 ml-4 tracking-[0.2em]">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-muted/30 border-2 border-muted p-5 rounded-[25px] focus:border-primary outline-none transition-all font-bold text-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-foreground/40 ml-4 tracking-[0.2em]">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="10 digit number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-muted/30 border-2 border-muted p-5 rounded-[25px] focus:border-primary outline-none transition-all font-bold text-lg"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-10">
                <div className="text-center md:text-left mb-10">
                   <h2 className="text-3xl font-black mb-2">Pick Your Fuel Plan.</h2>
                   <p className="text-foreground/50 font-medium">Select the plan that fits your lifestyle.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {['Basic', 'Healthy', 'Choice'].map(p => (
                    <button
                      key={p}
                      onClick={() => setFormData(prev => ({ ...prev, plan: p }))}
                      className={`p-8 rounded-[35px] border-4 transition-all flex flex-col items-center space-y-4 ${
                        formData.plan === p ? 'bg-primary/5 border-primary shadow-xl scale-105' : 'bg-muted/10 border-muted hover:border-foreground/20'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${formData.plan === p ? 'bg-primary text-white' : 'bg-muted text-foreground/30'}`}>
                         <ShoppingCart size={20} />
                      </div>
                      <span className="font-black text-xl">{p}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div className="text-center md:text-left mb-10">
                   <h2 className="text-3xl font-black mb-2">Final Touches.</h2>
                   <p className="text-foreground/50 font-medium">When do you want to start and what's your flavor?</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-foreground/40 ml-4 tracking-[0.2em]">Start Date</label>
                    <input
                      type="date"
                      id="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-muted/30 border-2 border-muted p-5 rounded-[25px] focus:border-primary outline-none transition-all font-bold text-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-foreground/40 ml-4 tracking-[0.2em]">Dietary Preference</label>
                    <select
                      id="pref"
                      value={formData.pref}
                      onChange={handleInputChange}
                      className="w-full bg-muted/30 border-2 border-muted p-5 rounded-[25px] focus:border-primary outline-none transition-all font-bold text-lg appearance-none"
                    >
                      <option value="">Select Preference</option>
                      <option value="Veg">Pure Vegetarian</option>
                      <option value="Non-Veg">Non-Vegetarian</option>
                      <option value="Both">Both (Flexitarian)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="text-center py-10">
                 <motion.div
                   initial={{ scale: 0 }}
                   animate={{ scale: 1 }}
                   className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-green-500"
                 >
                   <Check size={48} strokeWidth={4} />
                 </motion.div>
                 <h2 className="text-4xl font-black mb-4">You're All Set!</h2>
                 <p className="text-foreground/60 text-lg mb-10 max-w-sm mx-auto">
                   Congratulations <span className="text-foreground font-black italic">{formData.name}</span>! Your {formData.plan} plan is confirmed for {new Date(formData.date).toLocaleDateString()}.
                 </p>
                 <Link href="/admin">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-accent text-white px-10 py-5 rounded-3xl font-black text-xl shadow-xl shadow-accent/20"
                    >
                      Go to Dashboard
                    </motion.button>
                 </Link>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {step < 4 && (
          <div className="mt-16 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 relative z-10">
            {message && (
              <p className="text-red-500 font-black italic text-sm absolute -top-10 left-0 animate-bounce">{message}</p>
            )}
            
            <button
              onClick={prevStep}
              disabled={step === 1}
              className={`flex items-center space-x-2 font-black uppercase tracking-widest text-sm px-6 py-4 rounded-2xl transition-all ${
                step === 1 ? 'opacity-0 cursor-default' : 'text-foreground/40 hover:text-foreground hover:bg-muted'
              }`}
            >
              <ArrowLeft size={18} />
              <span>Previous</span>
            </button>

            {step === 3 ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={bookNow}
                disabled={isSubmitting}
                className="w-full md:w-auto bg-primary text-white px-12 py-5 rounded-[25px] font-black text-xl shadow-xl shadow-primary/20 flex items-center justify-center space-x-3 transition-colors"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Confirm Booking</span>
                    <Zap size={20} />
                  </>
                )}
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextStep}
                className="w-full md:w-auto bg-foreground text-white px-12 py-5 rounded-[25px] font-black text-xl shadow-xl flex items-center justify-center space-x-3"
              >
                <span>Continue</span>
                <ArrowRight size={20} />
              </motion.button>
            )}
          </div>
        )}
      </div>

      <div className="mt-12 text-center text-foreground/20 text-xs font-bold tracking-[0.3em] uppercase">
         Secure 256-bit Encrypted Checkout
      </div>
    </div>
  );
};

export default BookingPage;
