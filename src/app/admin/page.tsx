'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  ShoppingCart, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MoreHorizontal, 
  Search,
  Filter,
  Download,
  Trash2,
  Settings,
  LayoutDashboard
} from 'lucide-react';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(list);
  }, []);

  const updateStatus = (id: number, status: string) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
  };

  const deleteBooking = (id: number) => {
    if (confirm('Are you sure you want to delete this booking?')) {
      const updated = bookings.filter(b => b.id !== id);
      setBookings(updated);
      localStorage.setItem('bookings', JSON.stringify(updated));
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.phone.includes(searchTerm);
    const matchesFilter = filterStatus === 'All' || b.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Revenue (Est.)', value: `Rs. ${bookings.reduce((acc, b) => acc + (b.plan === 'Basic' ? 2000 : b.plan === 'Healthy' ? 3000 : 4000), 0)}`, icon: BarChart3, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Pending', value: bookings.filter(b => b.status === 'Pending').length, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Active Users', value: Array.from(new Set(bookings.map(b => b.phone))).length, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen bg-muted/5">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-4 md:space-y-0">
        <div>
          <h1 className="text-4xl font-black tracking-tight flex items-center space-x-3">
             <LayoutDashboard className="text-primary" size={40} />
             <span>Admin <span className="text-primary italic">Panel</span></span>
          </h1>
          <p className="text-foreground/40 font-medium italic mt-2 ml-14">"Command center for your meal booking empire."</p>
        </div>
        <div className="flex space-x-3">
           <button className="bg-white px-6 py-3 rounded-2xl font-bold border border-muted shadow-sm hover:shadow-md transition-shadow flex items-center space-x-2">
              <Download size={18} />
              <span>Export CSV</span>
           </button>
           <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center space-x-2">
              <Settings size={18} />
              <span>Settings</span>
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[40px] border border-muted shadow-sm hover:shadow-xl transition-all group"
          >
            <div className={`w-14 h-14 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:rotate-12 transition-transform`}>
              <s.icon size={28} />
            </div>
            <p className="text-foreground/40 font-black uppercase text-xs tracking-widest mb-1">{s.label}</p>
            <h3 className="text-3xl font-black">{s.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Table Section */}
      <div className="bg-white rounded-[50px] border-4 border-muted overflow-hidden shadow-2xl p-4 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-foreground/30" size={20} />
            <input
              type="text"
              placeholder="Search by name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-muted/30 border-2 border-muted pl-14 pr-6 py-4 rounded-[25px] focus:border-primary outline-none font-bold"
            />
          </div>
          <div className="flex items-center space-x-3">
             <Filter size={18} className="text-foreground/30" />
             {['All', 'Confirmed', 'Pending', 'In-Transit', 'Delivered'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-5 py-2.5 rounded-2xl text-sm font-black transition-all ${
                    filterStatus === status ? 'bg-accent text-white' : 'hover:bg-muted text-foreground/50'
                  }`}
                >
                  {status}
                </button>
             ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-muted">
                <th className="px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-foreground/30">Customer</th>
                <th className="px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-foreground/30">Plan Info</th>
                <th className="px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-foreground/30">Date</th>
                <th className="px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-foreground/30">Status</th>
                <th className="px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-foreground/30 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-muted">
              <AnimatePresence>
                {filteredBookings.map((b) => (
                  <motion.tr
                    key={b.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hover:bg-muted/5 transition-colors group"
                  >
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center font-black text-primary">
                           {b.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-lg group-hover:text-primary transition-colors">{b.name}</p>
                          <p className="text-xs font-bold text-foreground/30">{b.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                       <p className="font-black text-foreground/70">{b.plan} Plan</p>
                       <span className="text-xs bg-muted px-2 py-0.5 rounded font-black uppercase text-foreground/40">{b.pref}</span>
                    </td>
                    <td className="px-6 py-6 font-bold text-foreground/50">
                       {new Date(b.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-6">
                      <select
                        value={b.status}
                        onChange={(e) => updateStatus(b.id, e.target.value)}
                        className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest outline-none border-2 transition-all appearance-none cursor-pointer ${
                          b.status === 'Confirmed' ? 'bg-blue-50 border-blue-200 text-blue-600' :
                          b.status === 'Delivered' ? 'bg-green-50 border-green-200 text-green-600' :
                          b.status === 'In-Transit' ? 'bg-purple-50 border-purple-200 text-purple-600' :
                          'bg-orange-50 border-orange-200 text-orange-600'
                        }`}
                      >
                         <option value="Pending">Pending</option>
                         <option value="Confirmed">Confirmed</option>
                         <option value="In-Transit">In-Transit</option>
                         <option value="Delivered">Delivered</option>
                      </select>
                    </td>
                    <td className="px-6 py-6 text-right">
                       <button 
                         onClick={() => deleteBooking(b.id)}
                         className="p-3 bg-muted/20 text-foreground/20 hover:text-red-500 hover:bg-red-50 transition-all rounded-2xl"
                       >
                          <Trash2 size={20} />
                       </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        
        {filteredBookings.length === 0 && (
          <div className="text-center py-20 bg-muted/10 rounded-[40px] border-2 border-dashed border-muted mt-8">
             <Search className="mx-auto text-foreground/10 mb-4" size={48} />
             <p className="text-2xl font-black text-foreground/20 italic">No bookings found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
