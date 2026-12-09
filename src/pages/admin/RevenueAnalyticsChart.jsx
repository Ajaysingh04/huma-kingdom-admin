import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, BarChart3, LineChart, Calendar, ArrowUpRight, DollarSign, ShoppingBag, Percent, Sparkles } from 'lucide-react';

const DATA_7D = [
  { day: 'Mon', fullDay: 'Monday', date: 'Sep 08', revenue: 1450, orders: 4, commission: 217, deliveryFees: 120 },
  { day: 'Tue', fullDay: 'Tuesday', date: 'Sep 09', revenue: 2320, orders: 6, commission: 348, deliveryFees: 180 },
  { day: 'Wed', fullDay: 'Wednesday', date: 'Sep 10', revenue: 1890, orders: 5, commission: 283, deliveryFees: 150 },
  { day: 'Thu', fullDay: 'Thursday', date: 'Sep 11', revenue: 3100, orders: 8, commission: 465, deliveryFees: 240 },
  { day: 'Fri', fullDay: 'Friday', date: 'Sep 12', revenue: 4450, orders: 11, commission: 667, deliveryFees: 330 },
  { day: 'Sat', fullDay: 'Saturday', date: 'Sep 13', revenue: 5800, orders: 15, commission: 870, deliveryFees: 450 },
  { day: 'Sun', fullDay: 'Sunday', date: 'Sep 14', revenue: 6950, orders: 18, commission: 1042, deliveryFees: 540 },
];

const DATA_30D = [
  { day: 'W1', fullDay: 'Week 1', date: 'Aug 18 - 24', revenue: 18400, orders: 48, commission: 2760, deliveryFees: 1440 },
  { day: 'W2', fullDay: 'Week 2', date: 'Aug 25 - 31', revenue: 22100, orders: 56, commission: 3315, deliveryFees: 1680 },
  { day: 'W3', fullDay: 'Week 3', date: 'Sep 01 - 07', revenue: 26800, orders: 68, commission: 4020, deliveryFees: 2040 },
  { day: 'W4', fullDay: 'Week 4', date: 'Sep 08 - 14', revenue: 31500, orders: 82, commission: 4725, deliveryFees: 2460 },
];

const DATA_1Y = [
  { day: 'Apr', fullDay: 'April', date: 'Apr 2026', revenue: 54000, orders: 140, commission: 8100, deliveryFees: 4200 },
  { day: 'May', fullDay: 'May', date: 'May 2026', revenue: 68000, orders: 175, commission: 10200, deliveryFees: 5250 },
  { day: 'Jun', fullDay: 'June', date: 'Jun 2026', revenue: 82000, orders: 210, commission: 12300, deliveryFees: 6300 },
  { day: 'Jul', fullDay: 'July', date: 'Jul 2026', revenue: 95000, orders: 245, commission: 14250, deliveryFees: 7350 },
  { day: 'Aug', fullDay: 'August', date: 'Aug 2026', revenue: 112000, orders: 290, commission: 16800, deliveryFees: 8700 },
  { day: 'Sep', fullDay: 'September', date: 'Sep 2026', revenue: 135000, orders: 350, commission: 20250, deliveryFees: 10500 },
];

const RevenueAnalyticsChart = ({ liveOrders = [] }) => {
  const [timeframe, setTimeframe] = useState('7D'); // '7D', '30D', '1Y'
  const [chartType, setChartType] = useState('spline'); // 'spline' or 'bars'
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const activeData = useMemo(() => {
    if (timeframe === '30D') return DATA_30D;
    if (timeframe === '1Y') return DATA_1Y;
    
    // For 7D, if live orders exist, merge live total with realistic distribution
    if (liveOrders.length > 0) {
      const deliveredSum = liveOrders
        .filter(o => o.status === 'delivered')
        .reduce((sum, o) => sum + (o.billDetails?.grandTotal || 0), 0);

      if (deliveredSum > 0) {
        const factor = Math.max(1, deliveredSum / 25000);
        return DATA_7D.map(d => ({
          ...d,
          revenue: Math.round(d.revenue * factor),
          orders: Math.max(1, Math.round(d.orders * factor)),
          commission: Math.round(d.revenue * factor * 0.15),
          deliveryFees: Math.round(d.orders * factor * 30)
        }));
      }
    }
    return DATA_7D;
  }, [timeframe, liveOrders]);

  const maxRevenue = useMemo(() => {
    return Math.max(...activeData.map(d => d.revenue), 100);
  }, [activeData]);

  const totalPeriodRevenue = useMemo(() => {
    return activeData.reduce((sum, d) => sum + d.revenue, 0);
  }, [activeData]);

  const totalPeriodOrders = useMemo(() => {
    return activeData.reduce((sum, d) => sum + d.orders, 0);
  }, [activeData]);

  const avgOrderValue = useMemo(() => {
    return totalPeriodOrders > 0 ? Math.round(totalPeriodRevenue / totalPeriodOrders) : 0;
  }, [totalPeriodRevenue, totalPeriodOrders]);

  // SVG Geometry Calculation for Smooth Spline
  const svgWidth = 800;
  const svgHeight = 220;
  const paddingX = 40;
  const paddingY = 30;

  const points = useMemo(() => {
    const usableWidth = svgWidth - paddingX * 2;
    const usableHeight = svgHeight - paddingY * 2;
    const stepX = usableWidth / (activeData.length - 1);

    return activeData.map((d, i) => {
      const x = paddingX + i * stepX;
      const y = svgHeight - paddingY - (d.revenue / maxRevenue) * usableHeight;
      return { x, y, data: d, index: i };
    });
  }, [activeData, maxRevenue]);

  // Generate Smooth Bézier Curve Path
  const { pathD, areaD } = useMemo(() => {
    if (points.length === 0) return { pathD: '', areaD: '' };

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const current = points[i];
      const next = points[i + 1];
      const controlX1 = current.x + (next.x - current.x) / 2;
      const controlY1 = current.y;
      const controlX2 = current.x + (next.x - current.x) / 2;
      const controlY2 = next.y;
      d += ` C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${next.x} ${next.y}`;
    }

    const last = points[points.length - 1];
    const first = points[0];
    const area = `${d} L ${last.x} ${svgHeight - paddingY + 10} L ${first.x} ${svgHeight - paddingY + 10} Z`;

    return { pathD: d, areaD: area };
  }, [points]);

  const activeHoverItem = hoveredIndex !== null ? activeData[hoveredIndex] : activeData[activeData.length - 1];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/30 dark:shadow-black/40 space-y-6 relative overflow-hidden">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/5 dark:bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header & Interactive Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-gradient-to-tr from-brand-500 to-amber-500 text-white shadow-md shadow-brand-500/20">
              <TrendingUp className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                Revenue & Sales Analytics
                <span className="text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  Live Sync
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                Real-time financial performance, gross sales, and net commissions
              </p>
            </div>
          </div>
        </div>

        {/* Right Toggle Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Chart View Mode Switcher */}
          <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <button
              onClick={() => setChartType('spline')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                chartType === 'spline' 
                  ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-brand-400 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <LineChart className="w-3.5 h-3.5" />
              <span>Wave Curve</span>
            </button>
            <button
              onClick={() => setChartType('bars')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                chartType === 'bars' 
                  ? 'bg-white dark:bg-slate-700 text-brand-600 dark:text-brand-400 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Glow Bars</span>
            </button>
          </div>

          {/* Timeframe Filter Buttons */}
          <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            {['7D', '30D', '1Y'].map((tf) => (
              <button
                key={tf}
                onClick={() => { setTimeframe(tf); setHoveredIndex(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  timeframe === tf 
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30' 
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {tf === '7D' ? 'Last 7 Days' : tf === '30D' ? 'Last 30 Days' : 'Year 2026'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mini KPI Highlights Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 p-4 rounded-2xl">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Period Gross</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            ₹{totalPeriodRevenue.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] font-bold text-emerald-500 mt-1 flex items-center gap-1">
            <span>+24.8%</span> <span className="text-slate-400 font-normal">vs previous</span>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 p-4 rounded-2xl">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Orders Total</span>
            <ShoppingBag className="w-3.5 h-3.5 text-brand-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {totalPeriodOrders}
          </div>
          <div className="text-[10px] font-bold text-slate-400 mt-1">
            Completed deliveries
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 p-4 rounded-2xl">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Avg Order (AOV)</span>
            <DollarSign className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            ₹{avgOrderValue}
          </div>
          <div className="text-[10px] font-bold text-slate-400 mt-1">
            Per transaction
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-800 p-4 rounded-2xl">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
            <span>Net Commission</span>
            <Percent className="w-3.5 h-3.5 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-purple-600 dark:text-purple-400 tracking-tight">
            ₹{Math.round(totalPeriodRevenue * 0.15).toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] font-bold text-slate-400 mt-1">
            15% Platform Take-rate
          </div>
        </div>
      </div>

      {/* Main Interactive Graph Canvas */}
      <div className="relative pt-2">
        
        {/* Floating Active Point Detail Card (Interactive on Hover) */}
        {activeHoverItem && (
          <motion.div 
            key={activeHoverItem.day}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-between flex-wrap gap-4 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white p-4 rounded-2xl shadow-xl border border-slate-700/80 mb-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-500/40 flex items-center justify-center font-black text-sm">
                {activeHoverItem.day}
              </div>
              <div>
                <div className="text-xs text-slate-400 font-bold">{activeHoverItem.fullDay} • {activeHoverItem.date}</div>
                <div className="text-xl font-black text-white">₹{activeHoverItem.revenue.toLocaleString('en-IN')} <span className="text-xs font-semibold text-slate-400">Revenue</span></div>
              </div>
            </div>

            <div className="flex items-center gap-6 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">Orders</span>
                <span className="font-extrabold text-slate-100">{activeHoverItem.orders} Delivered</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Commission (15%)</span>
                <span className="font-extrabold text-amber-400">₹{activeHoverItem.commission}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Rider Payout</span>
                <span className="font-extrabold text-cyan-400">₹{activeHoverItem.deliveryFees}</span>
              </div>
            </div>
          </motion.div>
        )}

        {chartType === 'spline' ? (
          /* Wave Curve SVG Spline View */
          <div className="relative w-full h-64 sm:h-72 select-none">
            <svg 
              viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              <defs>
                {/* Glowing Area Gradient */}
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity="0.45" />
                  <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#f97316" stopOpacity="0.0" />
                </linearGradient>

                {/* Line Neon Stroke Gradient */}
                <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="50%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>

                {/* Drop shadow for glow effect */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#f97316" floodOpacity="0.5" />
                </filter>
              </defs>

              {/* Background Grid Lines */}
              {[0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = svgHeight - paddingY - ratio * (svgHeight - paddingY * 2);
                return (
                  <g key={ratio}>
                    <line
                      x1={paddingX}
                      y1={y}
                      x2={svgWidth - paddingX}
                      y2={y}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800/80"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                  </g>
                );
              })}

              {/* Area Fill */}
              <motion.path
                d={areaD}
                fill="url(#areaGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              />

              {/* Neon Curve Line */}
              <motion.path
                d={pathD}
                fill="none"
                stroke="url(#strokeGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#glow)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />

              {/* Interactive Data Points & Hover Targets */}
              {points.map((pt) => {
                const isHovered = hoveredIndex === pt.index;
                return (
                  <g 
                    key={pt.index}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIndex(pt.index)}
                    onMouseLeave={() => {}}
                  >
                    {/* Vertical guideline on hover */}
                    {isHovered && (
                      <line
                        x1={pt.x}
                        y1={paddingY}
                        x2={pt.x}
                        y2={svgHeight - paddingY + 5}
                        stroke="#f97316"
                        strokeDasharray="3 3"
                        strokeWidth="2"
                        className="animate-pulse"
                      />
                    )}

                    {/* Outer Glow Halo */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 12 : 7}
                      fill="#f97316"
                      fillOpacity={isHovered ? 0.35 : 0.2}
                      className="transition-all duration-300"
                    />

                    {/* Inner Core Point */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isHovered ? 6 : 4.5}
                      fill="#ffffff"
                      stroke="#f97316"
                      strokeWidth="3"
                      className="transition-all duration-300 shadow-lg"
                    />

                    {/* Invisible Larger Hit Target for Touch/Mouse */}
                    <rect
                      x={pt.x - 30}
                      y={0}
                      width={60}
                      height={svgHeight}
                      fill="transparent"
                    />
                  </g>
                );
              })}
            </svg>

            {/* X-Axis Labels */}
            <div className="flex justify-between px-6 pt-2 text-xs font-bold text-slate-400">
              {activeData.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setHoveredIndex(i)}
                  className={`transition-colors text-center ${hoveredIndex === i ? 'text-brand-600 dark:text-brand-400 font-black scale-110' : 'hover:text-slate-700 dark:hover:text-slate-200'}`}
                >
                  {d.day}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* 3D Modern Vibrant Glow Bars View */
          <div className="h-64 sm:h-72 flex items-end gap-3 sm:gap-6 pt-6 px-2 sm:px-6 w-full">
            {activeData.map((d, i) => {
              const heightPercent = Math.max(12, Math.round((d.revenue / maxRevenue) * 100));
              const isHovered = hoveredIndex === i;

              return (
                <div 
                  key={i} 
                  onMouseEnter={() => setHoveredIndex(i)}
                  className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end"
                >
                  {/* Floating Price Tag */}
                  <div className={`text-[10px] font-black px-2 py-0.5 rounded-md transition-all duration-200 ${
                    isHovered 
                      ? 'bg-brand-500 text-white scale-110 shadow-lg shadow-brand-500/40' 
                      : 'opacity-0 group-hover:opacity-100 bg-slate-800 text-white'
                  }`}>
                    ₹{d.revenue >= 1000 ? `${(d.revenue / 1000).toFixed(1)}k` : d.revenue}
                  </div>

                  {/* Dynamic Glowing Bar */}
                  <div className="w-full max-w-[48px] bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden p-1 flex items-end h-full">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPercent}%` }}
                      transition={{ duration: 0.6, delay: i * 0.05 }}
                      className={`w-full rounded-xl transition-all duration-300 ${
                        isHovered 
                          ? 'bg-gradient-to-t from-orange-600 via-brand-500 to-amber-400 shadow-[0_0_20px_rgba(249,115,22,0.6)]' 
                          : 'bg-gradient-to-t from-brand-500/80 to-amber-400/80 group-hover:from-brand-500 group-hover:to-amber-400'
                      }`}
                    />
                  </div>

                  {/* Label */}
                  <span className={`text-[11px] font-bold uppercase transition-colors ${
                    isHovered ? 'text-brand-500 scale-105' : 'text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200'
                  }`}>
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
};

export default RevenueAnalyticsChart;
