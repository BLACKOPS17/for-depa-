'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, CheckCircle2 } from 'lucide-react';

const mockActivities = [
  { name: 'Sarah from Delhi', plan: 'Healthy Plan', time: '2 mins ago' },
  { name: 'Rahul from Mumbai', plan: 'Choice Plan', time: '5 mins ago' },
  { name: 'Ananya from Bangalore', plan: 'Basic Plan', time: '10 mins ago' },
  { name: 'Vikram from Chennai', plan: 'Healthy Plan', time: '12 mins ago' },
];

const LiveActivity = () => {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showInterval = setInterval(() => {
      setIsVisible(true);
      setTimeout(() => {
        setIsVisible(false);
        setIndex((prev) => (prev + 1) % mockActivities.length);
      }, 5000);
    }, 15000);

    return () => clearInterval(showInterval);
  }, []);

  return (
    <div className="fixed bottom-8 left-8 z-[100] pointer-events-none">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.9, transition: { duration: 0.2 } }}
            className="bg-white/80 backdrop-blur-xl border border-muted p-4 rounded-3xl shadow-2xl flex items-center space-x-4 max-w-[300px]"
          >
            <div className="bg-primary/20 p-2 rounded-2xl text-primary">
              <ShoppingCart size={20} />
            </div>
            <div>
              <p className="text-xs font-black text-foreground/40 uppercase tracking-widest leading-none mb-1">Recent Booking</p>
              <p className="text-sm font-bold text-foreground leading-tight">
                {mockActivities[index].name} <span className="text-foreground/50 font-medium italic">booked</span> <span className="text-primary">{mockActivities[index].plan}</span>
              </p>
              <p className="text-[10px] text-foreground/40 font-medium mt-1 uppercase">{mockActivities[index].time}</p>
            </div>
            <div className="text-green-500">
               <CheckCircle2 size={16} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveActivity;
