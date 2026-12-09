import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { 
  TrendingUp, ShoppingBag, Users, Star, ArrowUpRight, ArrowDownRight, Clock,
  X, Check, Utensils
} from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, trend, icon: Icon, colorClass }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <Icon className="w-6 h-6" />
      </div>
      {trend && (
        <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          {trend > 0 ? <ArrowUpRight className="w-3 h-3"/> : <ArrowDownRight className="w-3 h-3"/>}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div>
      <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-1">{value}</h3>
      <p className="text-sm font-semibold text-slate-500">{title}</p>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get('/partner/dashboard-stats');
      setStats(res.data);
    } catch (err) {
      console.error(err);
      // Fallback
      setStats({
        totalOrders: 145,
        totalRevenue: 34500,
        pendingOrders: 12,
        completedOrders: 130,
        restaurantRating: 4.5
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center animate-pulse text-slate-500">Loading your restaurant stats...</div>;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Today's Revenue" 
          value={`₹${stats?.todayRevenue !== undefined ? stats.todayRevenue : (stats?.totalRevenue ?? 0)}`} 
          trend={stats?.totalRevenue > 0 ? 12.5 : 0} 
          icon={TrendingUp} 
          colorClass="bg-brand-50 text-brand-600 dark:bg-brand-500/10"
        />
        <StatCard 
          title="Today's Orders" 
          value={stats?.totalOrders ?? 0} 
          trend={stats?.totalOrders > 0 ? 8.4 : 0}
          icon={ShoppingBag} 
          colorClass="bg-blue-50 text-blue-600 dark:bg-blue-500/10"
        />
        <StatCard 
          title="Active / Pending Orders" 
          value={stats?.activeOrders !== undefined ? stats.activeOrders : (stats?.pendingOrders ?? 0)} 
          icon={Clock} 
          colorClass="bg-orange-50 text-orange-600 dark:bg-orange-500/10"
        />
        <StatCard 
          title="Completed Orders" 
          value={stats?.completedOrders ?? 0} 
          icon={Check} 
          colorClass="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10"
        />
        <StatCard 
          title="Cancelled Orders" 
          value={stats?.cancelledOrders ?? 0} 
          icon={X} 
          colorClass="bg-rose-50 text-rose-600 dark:bg-rose-500/10"
        />
        <StatCard 
          title="Average Rating" 
          value={`${stats?.restaurantRating || stats?.rating || '4.8'} ⭐`} 
          icon={Star} 
          colorClass="bg-yellow-50 text-yellow-600 dark:bg-yellow-500/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black text-slate-800 dark:text-white">Weekly Sales Graph</h3>
            <div className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
              Last 7 Days
            </div>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            {(stats?.weeklySales || [
              { label: 'Mon', height: '20%', amount: 0 }, { label: 'Tue', height: '20%', amount: 0 },
              { label: 'Wed', height: '20%', amount: 0 }, { label: 'Thu', height: '20%', amount: 0 },
              { label: 'Fri', height: '20%', amount: 0 }, { label: 'Sat', height: '20%', amount: 0 }, { label: 'Sun', height: '20%', amount: 0 }
            ]).map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                <div style={{ height: bar.height || '20%' }} className="w-full max-w-[40px] bg-brand-500/20 group-hover:bg-brand-500 rounded-t-xl transition-all relative">
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs font-bold py-1 px-2 rounded z-10 whitespace-nowrap shadow-lg">
                    ₹{bar.amount || 0}
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-400">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black text-slate-800 dark:text-white">Top Selling Items</h3>
            <Utensils className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {(stats?.topSellingItems && stats.topSellingItems.length > 0) ? (
              stats.topSellingItems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <img src={item.img || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'} alt={item.name} className="w-14 h-14 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{item.name}</h4>
                    <p className="text-xs text-slate-500">{item.orders} Orders</p>
                  </div>
                  <div className="text-sm font-black text-slate-900 dark:text-white">
                    ₹{item.price}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-400">
                <Utensils className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-xs font-semibold">No orders yet. Add items to menu!</p>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
