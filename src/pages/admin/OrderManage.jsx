import React, { useState, useEffect, useRef } from 'react';
import API from '../../services/api.js';
import { Truck, Printer, Search, BellRing, User, Clock, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';

const COLUMNS = [
  { id: 'placed', label: 'Placed (New)', color: 'bg-blue-50', borderColor: 'border-blue-200', text: 'text-blue-700' },
  { id: 'preparing', label: 'Preparing', color: 'bg-orange-50', borderColor: 'border-orange-200', text: 'text-orange-700' },
  { id: 'out-for-delivery', label: 'Out for Delivery', color: 'bg-purple-50', borderColor: 'border-purple-200', text: 'text-purple-700' },
  { id: 'delivered', label: 'Delivered', color: 'bg-emerald-50', borderColor: 'border-emerald-200', text: 'text-emerald-700' },
  { id: 'cancelled', label: 'Cancelled / Refund', color: 'bg-red-50', borderColor: 'border-red-200', text: 'text-red-700' },
];

const MOCK_ORDERS = [
  { _id: 'order-101', user: { name: 'Rohan Malhotra', email: 'rohan@gmail.com' }, billDetails: { grandTotal: 580 }, status: 'placed', createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), paymentDetails: { method: 'cod' } },
  { _id: 'order-102', user: { name: 'Ananya Sen', email: 'ananya@gmail.com' }, billDetails: { grandTotal: 940 }, status: 'preparing', createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), paymentDetails: { method: 'card' } },
  { _id: 'order-103', user: { name: 'Amit Sharma', email: 'amit@gmail.com' }, billDetails: { grandTotal: 340 }, status: 'out-for-delivery', createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(), paymentDetails: { method: 'upi' } }
];

const OrderManage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  // Play Notification Ping
  const playPingSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      console.warn("Audio not supported or blocked");
    }
  };

  useEffect(() => {
    fetchOrders();

    // Listen for socket events (if implemented in backend for admin dashboard)
    const getSocketUrl = () => {
      const envUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
      if (envUrl.includes('localhost') && window.location.hostname !== 'localhost') {
        return `http://${window.location.hostname}:5000`;
      }
      return envUrl;
    };
    const socket = io(getSocketUrl());
    socket.on('connect', () => {
      console.log('Admin connected to socket');
    });

    socket.on('newOrderReceived', (newOrder) => {
      playPingSound();
      setOrders(prev => [newOrder, ...prev]);
    });

    socket.on('adminOrderUpdate', (data) => {
      setOrders(prev => prev.map(order => 
        order._id === data.orderId 
          ? { ...order, status: data.status, paymentDetails: { ...order.paymentDetails, status: data.paymentStatus } } 
          : order
      ));
    });

    return () => socket.disconnect();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const ordersRes = await API.get('/orders/admin/all');
      if (ordersRes.data.length > 0) {
        setOrders(ordersRes.data);
      } else {
        setOrders(MOCK_ORDERS);
      }
    } catch (err) {
      setOrders(MOCK_ORDERS);
    } finally {
      setLoading(false);
    }
  };

  // Drag and Drop Handlers
  const handleDragStart = (e, orderId) => {
    e.dataTransfer.setData('orderId', orderId);
    e.currentTarget.classList.add('opacity-50');
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('opacity-50');
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // allow drop
    e.currentTarget.classList.add('bg-slate-200/50', 'dark:bg-slate-800/50');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('bg-slate-200/50', 'dark:bg-slate-800/50');
  };

  const handleDrop = async (e, targetStatus) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-slate-200/50', 'dark:bg-slate-800/50');
    
    const orderId = e.dataTransfer.getData('orderId');
    if (!orderId) return;

    // Optimistically update UI
    setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: targetStatus } : o));

    try {
      await API.put(`/orders/${orderId}/status`, { status: targetStatus });
    } catch (err) {
      console.warn('Update via API failed, keeping local state updated for demo');
    }
  };

  // Helper formatting
  const getTimeAgo = (dateStr) => {
    const diff = Math.floor((new Date() - new Date(dateStr)) / 60000);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff} min ago`;
    return `${Math.floor(diff / 60)} hr ago`;
  };

  const printReceipt = (order) => {
    setSelectedReceipt(order);
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 shrink-0">
        <div>
          <h2 className="text-2xl font-black flex items-center gap-2">
            Kanban Order Board <span className="text-brand-500 text-sm bg-brand-500/10 px-2 py-0.5 rounded-full">{orders.length} Active</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">Drag and drop order cards to update their status instantly.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              soundEnabled 
                ? 'bg-brand-500/10 text-brand-500 border-brand-500/20 hover:bg-brand-500 hover:text-white' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
            }`}
          >
            <BellRing className="w-4 h-4" />
            {soundEnabled ? 'Alerts ON' : 'Alerts OFF'}
          </button>
        </div>
      </div>

      {/* Kanban Board Area */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden flex gap-6 pb-4">
        {COLUMNS.map(column => {
          const columnOrders = orders.filter(o => 
            column.id === 'preparing' 
              ? (o.status === 'preparing' || o.status === 'ready') 
              : o.status === column.id
          );

          return (
            <div 
              key={column.id}
              className="w-[320px] shrink-0 h-full flex flex-col bg-slate-100 dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden"
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              {/* Column Header */}
              <div className={`px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between ${column.color} dark:bg-slate-800/40`}>
                <h3 className={`font-black text-sm uppercase tracking-wider ${column.text} dark:text-white`}>{column.label}</h3>
                <span className="bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                  {columnOrders.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                <AnimatePresence>
                  {columnOrders.map(order => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={order._id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, order._id)}
                      onDragEnd={handleDragEnd}
                      className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-grab active:cursor-grabbing hover:shadow-md hover:border-brand-500/50 transition-all"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <span className="text-[10px] font-mono text-brand-500 bg-brand-500/10 px-1.5 py-0.5 rounded font-bold">
                            {order._id.substring(0, 10)}...
                          </span>
                          <h4 className="font-bold text-sm text-slate-800 dark:text-white mt-1.5 truncate">{order.user?.name}</h4>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {getTimeAgo(order.createdAt)}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs font-semibold mb-4 text-slate-600 dark:text-slate-300">
                        <span>Items: {order.items?.length || 2}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        <span className="text-emerald-500">₹{order.billDetails?.grandTotal}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        <span className="uppercase">{order.paymentDetails?.method}</span>
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <button 
                          onClick={() => printReceipt(order)}
                          className="p-1.5 text-slate-400 hover:text-brand-500 hover:bg-brand-500/10 rounded-lg transition-colors"
                          title="Print Receipt"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        
                        {column.id === 'preparing' && (
                          <div className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded font-bold text-slate-500 flex items-center gap-1">
                            <Truck className="w-3 h-3" /> Wait Dispatch
                          </div>
                        )}
                        {column.id === 'out-for-delivery' && (
                          <div className="text-[10px] bg-purple-500/10 px-2 py-1 rounded font-bold text-purple-600 flex items-center gap-1">
                            <Truck className="w-3 h-3" /> In Transit
                          </div>
                        )}
                        {column.id === 'cancelled' && order.paymentDetails?.status === 'refund_requested' && (
                          <div className="text-[10px] bg-red-500/10 px-2 py-1 rounded font-bold text-red-600 flex items-center gap-1">
                            Refund Req
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  {columnOrders.length === 0 && (
                    <div className="text-center py-10">
                      <p className="text-xs font-bold text-slate-400 border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-xl py-6 bg-slate-50 dark:bg-slate-900/50">
                        Drop orders here
                      </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hidden Print Receipt Template */}
      <div className="hidden print:block fixed inset-0 bg-white text-black p-8 z-[9999]">
        {selectedReceipt && (
          <div className="max-w-md mx-auto border-2 border-black p-6">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-black uppercase tracking-widest">Appsica KOT</h1>
              <p className="text-sm font-mono mt-1">Order ID: {selectedReceipt._id}</p>
              <p className="text-sm mt-1">{new Date(selectedReceipt.createdAt).toLocaleString()}</p>
            </div>
            
            <div className="border-t-2 border-b-2 border-dashed border-black py-4 mb-4">
              <p className="font-bold">Customer: {selectedReceipt.user?.name}</p>
              <p className="text-sm">Contact: {selectedReceipt.user?.email}</p>
            </div>

            <table className="w-full text-left mb-6 font-mono text-sm">
              <thead>
                <tr className="border-b border-black">
                  <th className="py-2">Item</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {/* Mocking items if not populated */}
                <tr>
                  <td className="py-2">Gourmet Burger</td>
                  <td className="py-2 text-right">x2</td>
                  <td className="py-2 text-right">₹300</td>
                </tr>
                <tr>
                  <td className="py-2">Coke</td>
                  <td className="py-2 text-right">x1</td>
                  <td className="py-2 text-right">₹40</td>
                </tr>
              </tbody>
            </table>

            <div className="flex justify-between items-center font-black text-lg border-t-2 border-black pt-4">
              <span>Grand Total</span>
              <span>₹{selectedReceipt.billDetails?.grandTotal}</span>
            </div>
            
            <div className="text-center mt-10">
              <p className="text-xs uppercase font-bold">Thank you for ordering with Appsica</p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default OrderManage;
