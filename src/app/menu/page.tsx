'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Leaf, Flame, Info, Filter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const meals = [
  {
    id: 1,
    name: 'Idli Sambar',
    category: 'Breakfast',
    type: 'Veg',
    description: 'Freshly steamed rice cakes served with aromatic lentil stew.',
    calories: '250 kcal',
    protein: '8g',
    price: 'Rs. 100',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&q=80',
  },
  {
    id: 2,
    name: 'Chicken Curry & Rice',
    category: 'Lunch',
    type: 'Non-Veg',
    description: 'Tender chicken pieces in a rich, spicy gravy with basmati rice.',
    calories: '650 kcal',
    protein: '35g',
    price: 'Rs. 250',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80',
  },
  {
    id: 3,
    name: 'Paneer Butter Masala',
    category: 'Dinner',
    type: 'Veg',
    description: 'Cottage cheese cubes in a creamy tomato-based sauce with butter naan.',
    calories: '550 kcal',
    protein: '18g',
    price: 'Rs. 220',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80',
  },
  {
    id: 4,
    name: 'Quinoa Salad Bowl',
    category: 'Lunch',
    type: 'Veg',
    description: 'Nutritious quinoa with roasted veggies and lemon vinaigrette.',
    calories: '320 kcal',
    protein: '12g',
    price: 'Rs. 180',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
  },
  {
    id: 5,
    name: 'Grilled Fish with Asparagus',
    category: 'Dinner',
    type: 'Non-Veg',
    description: 'Seared sea bass fillet with steamed asparagus and lemon butter.',
    calories: '450 kcal',
    protein: '40g',
    price: 'Rs. 350',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80',
  },
  {
    id: 6,
    name: 'Masala Dosa',
    category: 'Breakfast',
    type: 'Veg',
    description: 'Crispy fermented crepe with potato filling and coconut chutney.',
    calories: '380 kcal',
    protein: '6g',
    price: 'Rs. 120',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80',
  },
];

const categories = ['All', 'Breakfast', 'Lunch', 'Dinner'];
const types = ['All', 'Veg', 'Non-Veg'];

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeType, setActiveType] = useState('All');

  const filteredMeals = meals.filter(meal => {
    const categoryMatch = activeCategory === 'All' || meal.category === activeCategory;
    const typeMatch = activeType === 'All' || meal.type === activeType;
    return categoryMatch && typeMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">Our Weekly Menu</h1>
        <p className="text-foreground/60 max-w-2xl mx-auto italic">
          Curated by our top chefs, every dish is prepared with passion and the finest ingredients.
        </p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-6 md:space-y-0">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-2xl font-bold transition-all ${
                activeCategory === cat 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'bg-white text-foreground/70 hover:bg-muted'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2 bg-white p-1.5 rounded-2xl border border-muted shadow-sm">
          <Filter size={18} className="ml-3 text-foreground/40" />
          {types.map(type => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeType === type 
                  ? 'bg-accent text-white' 
                  : 'text-foreground/60 hover:text-foreground'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Meals Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredMeals.map((meal) => (
            <motion.div
              layout
              key={meal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-[40px] overflow-hidden border border-muted group hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={meal.image}
                  alt={meal.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 flex space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${
                    meal.type === 'Veg' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                  }`}>
                    {meal.type}
                  </span>
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-foreground">
                    {meal.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-extrabold group-hover:text-primary transition-colors">{meal.name}</h3>
                  <span className="text-xl font-black text-primary">{meal.price}</span>
                </div>
                <p className="text-foreground/60 text-sm mb-6 line-clamp-2 italic leading-relaxed">
                  "{meal.description}"
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-muted">
                  <div className="flex space-x-4 text-xs font-bold text-foreground/40 uppercase">
                    <div className="flex items-center space-x-1">
                      <Flame size={14} className="text-orange-500" />
                      <span>{meal.calories}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Info size={14} className="text-blue-500" />
                      <span>{meal.protein} Protein</span>
                    </div>
                  </div>
                  <Link href="/book">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="bg-muted p-2.5 rounded-2xl text-foreground hover:bg-primary hover:text-white transition-all shadow-sm"
                    >
                      <Utensils size={20} />
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredMeals.length === 0 && (
        <div className="text-center py-20 bg-muted rounded-[40px] border-2 border-dashed border-foreground/10">
          <Utensils size={64} className="mx-auto text-foreground/20 mb-4" />
          <p className="text-2xl font-bold text-foreground/40">No meals found for this selection.</p>
        </div>
      )}
    </div>
  );
};

export default MenuPage;
