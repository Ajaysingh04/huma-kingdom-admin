import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MessageSquare, RefreshCw, FileText, Shield, Mail, Phone, Clock, Send, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = [
  { id: 'contact', name: 'Contact Support', icon: MessageSquare, description: 'Get in touch with our team' },
  { id: 'refund', name: 'Refund Policy', icon: RefreshCw, description: 'Learn about cancellations and refunds' },
  { id: 'terms', name: 'Terms of Service', icon: FileText, description: 'Our terms and order agreements' },
  { id: 'privacy', name: 'Privacy Settings', icon: Shield, description: 'Manage cookies and user data' }
];

const Support = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('contact');

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  // Privacy Settings State
  const [privacyPrefs, setPrivacyPrefs] = useState({
    necessary: true,
    analytics: true,
    marketing: false,
    location: true
  });
  const [prefsSaved, setPrefsSaved] = useState(false);

  // Sync tab state with URL parameter (?tab=...)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get('tab');
    if (tabParam && TABS.some(t => t.id === tabParam)) {
      setActiveTab(tabParam);
    }
  }, [location.search]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    navigate(`/support?tab=${tabId}`, { replace: true });
  };

  // Contact Form Submission Handler
  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormLoading(true);
    // Simulate API submission
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  // Privacy Save Handler
  const handlePrivacySave = (e) => {
    e.preventDefault();
    setPrefsSaved(true);
    setTimeout(() => setPrefsSaved(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8 min-h-[70vh]">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-slate-900 via-brand-950 to-slate-950 text-white rounded-3xl p-8 md:p-10 shadow-lg border border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative z-10 space-y-2">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight">Help & Support Center</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-xl">
            Have questions about your order, refunds, or privacy preferences? We are here to help 24/7.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        {/* Left Side: Navigation Links / Tab selector */}
        <div className="w-full lg:w-1/3 flex flex-col gap-3">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 shadow-premium space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-2">
              Help Categories
            </h3>
            <nav className="flex flex-col gap-2">
              {TABS.map((tab) => {
                const IconComponent = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all ${
                      active
                        ? 'border-brand-500 bg-brand-500/5 dark:bg-brand-500/10 text-brand-500 font-bold'
                        : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <div className={`p-2 rounded-xl transition-colors ${
                      active 
                        ? 'bg-brand-500 text-white shadow-md shadow-brand-500/10' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                    }`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-sm font-bold block leading-snug">{tab.name}</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 block leading-tight font-medium">
                        {tab.description}
                      </span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Help Contacts Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 shadow-premium flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Direct Contact
            </h3>
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-500 shrink-0" />
                <span>support@appsica.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-500 shrink-0" />
                <span>+1 (800) APPSICA</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand-500 shrink-0" />
                <span>Average response: under 1 hour</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Displaying content of active tab */}
        <div className="w-full lg:w-2/3 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-premium min-h-[450px] flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="flex-grow flex flex-col justify-between"
            >
              {/* Tab 1: Contact Form */}
              {activeTab === 'contact' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">Submit a Support Ticket</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Our support specialists will resolve your inquiry as soon as possible.</p>
                  </div>

                  {formSubmitted ? (
                    <motion.div 
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 text-center space-y-3 py-10"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto text-xl shadow-md">
                        ✓
                      </div>
                      <h4 className="font-extrabold text-emerald-600 dark:text-emerald-400 text-base">Message Sent Successfully!</h4>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                        Thank you for contacting Appsica. A support staff has been assigned, and a confirmation email has been simulated to your inbox.
                      </p>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="mt-2 text-xs font-bold text-brand-500 hover:underline"
                      >
                        Send another query
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Your Name</label>
                          <input
                            type="text"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 text-xs dark:text-slate-100"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Email Address</label>
                          <input
                            type="email"
                            required
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 text-xs dark:text-slate-100"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Subject</label>
                        <input
                          type="text"
                          required
                          placeholder="Order inquiry, promo issues, delivery delays..."
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 text-xs dark:text-slate-100"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">How can we help?</label>
                        <textarea
                          required
                          rows="5"
                          placeholder="Describe your issue or feedback in detail..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 text-xs dark:text-slate-100 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={formLoading}
                        className="w-full md:w-auto px-6 py-3 bg-brand-500 hover:bg-brand-600 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-brand-500/10 active:scale-95 transition-all self-end"
                      >
                        {formLoading ? 'Submitting query...' : 'Send Message'} <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Tab 2: Refund Policy */}
              {activeTab === 'refund' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">Refund & Cancellation Rules</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Please review our guidelines to submit cancellations or refund queries.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-1">
                      <span className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500" /> Cancellation Window
                      </span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Orders can be cancelled with 100% refund value within 60 seconds of placing the order, or until the restaurant accepts your request. Once preparation begins, cancellation fees equal to 100% of order value apply.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-1">
                      <span className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500" /> Wrong, Missing, or Spilled Items
                      </span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        In case of missing items or spilled packaging, please submit photo evidence within 1 hour of delivery via our Support form. We offer partial/full refund credits immediately upon verifying with the courier partner.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-1">
                      <span className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500" /> Refund Processing Timelines
                      </span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Approved refunds are processed instantly to your Appsica wallet credits, or take 3 to 5 working days to settle in credit/debit cards or UPI source accounts.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Terms of Service */}
              {activeTab === 'terms' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">Terms of Service</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Please review the rules that govern your Appsica orders, deliveries, and payment workflows.</p>
                  </div>

                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 divide-y divide-slate-100 dark:divide-slate-850">
                    <div className="py-3 space-y-1">
                      <h4 className="font-bold text-sm text-slate-800 dark:text-white">1. Account Registration</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Users must register with verified emails and mobile numbers to order food. You are solely responsible for all activities and checkout payments conducted through your dashboard.
                      </p>
                    </div>

                    <div className="py-3 pt-4 space-y-1">
                      <h4 className="font-bold text-sm text-slate-800 dark:text-white">2. Price Listing & Payments</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        All items are priced directly by our partner restaurants. Additional fees (GST, packaging charges, delivery fees, dynamic surge fees during rain/peak hours) are displayed prior to payment checkouts.
                      </p>
                    </div>

                    <div className="py-3 pt-4 space-y-1">
                      <h4 className="font-bold text-sm text-slate-800 dark:text-white">3. Delivery Estimations</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Appsica strives to complete deliveries within estimated timeframes. However, deliveries may be delayed due to traffic blockades, bad weather, or restaurant delays. We are not liable for compensation beyond coupon credits.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Privacy Settings */}
              {activeTab === 'privacy' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white">Manage Cookies & Preferences</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Select what telemetry, analytic tools, and tracking properties you wish to permit.</p>
                  </div>

                  <form onSubmit={handlePrivacySave} className="space-y-5">
                    <div className="space-y-3.5">
                      {/* Necessary Cookies (Always True) */}
                      <div className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                        <div className="space-y-0.5 pr-4">
                          <span className="font-bold text-xs text-slate-800 dark:text-white flex items-center gap-1.5">
                            Essential Site Cookies <span className="bg-slate-200 dark:bg-slate-800 text-[8px] font-black uppercase px-2 py-0.5 rounded text-slate-500 dark:text-slate-400">Required</span>
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal block">
                            Used to keep you signed in, manage shopping carts, and preserve dark/light theme choices.
                          </span>
                        </div>
                        <input type="checkbox" disabled checked className="w-4 h-4 rounded text-brand-500" />
                      </div>

                      {/* Location Tracking */}
                      <div className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-150 dark:border-slate-800">
                        <div className="space-y-0.5 pr-4">
                          <span className="font-bold text-xs text-slate-800 dark:text-white block">Real-time Location Settings</span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal block">
                            Enables autolocation details and real-time mapping for delivery partners to locate your address.
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={privacyPrefs.location}
                          onChange={(e) => setPrivacyPrefs({ ...privacyPrefs, location: e.target.checked })}
                          className="w-4 h-4 rounded text-brand-500 cursor-pointer"
                        />
                      </div>

                      {/* Analytics Cookies */}
                      <div className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-150 dark:border-slate-800">
                        <div className="space-y-0.5 pr-4">
                          <span className="font-bold text-xs text-slate-800 dark:text-white block">Analytics & Performance</span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal block">
                            Allows anonymous session logs so our developer team can resolve sluggish elements and crashes.
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={privacyPrefs.analytics}
                          onChange={(e) => setPrivacyPrefs({ ...privacyPrefs, analytics: e.target.checked })}
                          className="w-4 h-4 rounded text-brand-500 cursor-pointer"
                        />
                      </div>

                      {/* Marketing Cookies */}
                      <div className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-150 dark:border-slate-800">
                        <div className="space-y-0.5 pr-4">
                          <span className="font-bold text-xs text-slate-800 dark:text-white block">Targeted Marketing</span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal block">
                            Permits cookies for displaying menu coupons and custom meal recommendations based on search history.
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={privacyPrefs.marketing}
                          onChange={(e) => setPrivacyPrefs({ ...privacyPrefs, marketing: e.target.checked })}
                          className="w-4 h-4 rounded text-brand-500 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-1.5">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-slate-900 dark:bg-slate-800 hover:bg-brand-500 dark:hover:bg-brand-500 text-white font-bold rounded-xl text-xs transition-all active:scale-95"
                      >
                        Save Preferences
                      </button>
                      {prefsSaved && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-[10px] font-bold text-emerald-500 flex items-center gap-1"
                        >
                          ✓ Preferences saved successfully!
                        </motion.span>
                      )}
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Support;
