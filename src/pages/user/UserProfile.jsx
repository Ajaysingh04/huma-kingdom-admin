import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, MapPin, ShoppingBag, Phone, Mail, Plus, Edit, Trash2, Check, CheckCircle, Clock, Navigation, X, LogOut } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { setCredentials, logout } from '../../store/authSlice';
import { clearCart } from '../../store/cartSlice';
import { useAuth } from '@clerk/clerk-react';
import API from '../../services/api';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const customMarkerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const LocationPicker = ({ position, setPosition, onLocationSelect }) => {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      if (onLocationSelect) onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return position ? <Marker position={position} icon={customMarkerIcon} /> : null;
};


const UserProfile = () => {
  const { user, token } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const { signOut } = useAuth();
  
  const handleLogout = () => {
    signOut().catch(() => {}).finally(() => {
      dispatch(logout());
      dispatch(clearCart());
      localStorage.removeItem('userLocation');
      window.location.href = '/';
    });
  };
  
  const [activeTab, setActiveTab] = useState('personal');
  const [profileData, setProfileData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  // Edit States
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    alternatePhone: ''
  });

  // Address States
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [mapPosition, setMapPosition] = useState({ lat: 28.6139, lng: 77.2090 });
  const [newAddress, setNewAddress] = useState({
    label: 'Home',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    coordinates: { lat: 28.6139, lng: 77.2090 }
  });

  useEffect(() => {
    fetchProfile();
    fetchOrders();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get('/users/profile');
      setProfileData(res.data);
      setEditForm({
        name: res.data.name || '',
        email: res.data.email || '',
        phone: res.data.phone || '',
        alternatePhone: res.data.alternatePhone || ''
      });
    } catch (err) {
      alert('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await API.get('/orders/myorders');
      setOrders(res.data);
    } catch (err) {
      console.error('Failed to fetch orders', err);
    }
  };

  const reverseGeocode = async (lat, lon) => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
      const data = await res.json();
      if (data && data.address) {
        setNewAddress(prev => ({
          ...prev,
          street: data.address.road || data.address.suburb || data.display_name.split(',')[0] || '',
          city: data.address.city || data.address.town || data.address.village || '',
          state: data.address.state || '',
          zipCode: data.address.postcode || '',
          coordinates: { lat, lng: lon }
        }));
      }
    } catch (error) {
      console.error("Geocoding failed", error);
    }
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setMapPosition({ lat, lng });
          reverseGeocode(lat, lng);
        },
        (error) => {
          alert('Unable to retrieve your location. Please check your browser permissions.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await API.put('/users/profile', editForm);
      setProfileData(res.data);
      dispatch(setCredentials({ user: res.data, token }));
      setIsEditing(false);
      alert('Profile updated successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const updatedAddresses = [...(profileData.addresses || []), newAddress];
      const res = await API.put('/users/profile', { addresses: updatedAddresses });
      setProfileData(res.data);
      dispatch(setCredentials({ user: res.data, token }));
      setIsAddingAddress(false);
      setNewAddress({ label: 'Home', street: '', city: '', state: '', zipCode: '' });
      alert('Address added successfully');
    } catch (err) {
      alert('Failed to add address');
    }
  };

  const handleDeleteAddress = async (idx) => {
    try {
      const updatedAddresses = profileData.addresses.filter((_, i) => i !== idx);
      const res = await API.put('/users/profile', { addresses: updatedAddresses });
      setProfileData(res.data);
      dispatch(setCredentials({ user: res.data, token }));
    } catch (err) {
      alert('Failed to delete address');
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      const res = await API.put(`/orders/${orderId}/cancel`);
      setSelectedOrder(res.data);
      fetchOrders(); // Refresh order list
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to cancel order');
    }
  };

  const handleRefundRequest = async (orderId) => {
    if (!window.confirm('Initiate a refund for this cancelled order?')) return;
    try {
      const res = await API.put(`/orders/${orderId}/refund`);
      setSelectedOrder(res.data);
      fetchOrders(); // Refresh order list
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to request refund');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center">
          <User className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">My Profile</h1>
          <p className="text-slate-500">Manage your account details and view orders</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0">
            <button
              onClick={() => setActiveTab('personal')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all whitespace-nowrap ${activeTab === 'personal' ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              <User className="w-5 h-5" /> Personal Info
            </button>
            <button
              onClick={() => setActiveTab('addresses')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all whitespace-nowrap ${activeTab === 'addresses' ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              <MapPin className="w-5 h-5" /> Addresses
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all whitespace-nowrap ${activeTab === 'orders' ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              <ShoppingBag className="w-5 h-5" /> Order History
            </button>
            <div className="hidden lg:block my-2 border-t border-slate-100 dark:border-slate-800"></div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all whitespace-nowrap bg-white dark:bg-slate-900 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10"
            >
              <LogOut className="w-5 h-5" /> Log Out
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            
            {/* PERSONAL INFO TAB */}
            {activeTab === 'personal' && (
              <motion.div
                key="personal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-800"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Personal Information</h2>
                  {!isEditing && (
                    <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-brand-500 font-bold hover:text-brand-600 transition-colors bg-brand-50 dark:bg-brand-500/10 px-4 py-2 rounded-lg">
                      <Edit className="w-4 h-4" /> Edit
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                        <input type="text" value={editForm.name} onChange={(e) => setEditForm({...editForm, name: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all outline-none" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                        <input type="email" value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all outline-none" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                        <input type="tel" value={editForm.phone} onChange={(e) => setEditForm({...editForm, phone: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all outline-none" placeholder="e.g. 9876543210" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Alternate Phone (Optional)</label>
                        <input type="tel" value={editForm.alternatePhone} onChange={(e) => setEditForm({...editForm, alternatePhone: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all outline-none" placeholder="e.g. 9123456780" />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                      <button type="button" onClick={() => setIsEditing(false)} className="px-6 py-2.5 rounded-xl font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Cancel</button>
                      <button type="submit" className="px-6 py-2.5 rounded-xl font-bold bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/30 transition-all active:scale-95">Save Changes</button>
                    </div>
                  </form>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</p>
                      <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-2"><User className="w-4 h-4 text-slate-400" /> {profileData?.name}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email Address</p>
                      <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-2"><Mail className="w-4 h-4 text-slate-400" /> {profileData?.email}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Phone Number</p>
                      <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-2"><Phone className="w-4 h-4 text-slate-400" /> {profileData?.phone || <span className="text-slate-400 italic font-normal">Not provided</span>}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Alternate Phone</p>
                      <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-2"><Phone className="w-4 h-4 text-slate-400" /> {profileData?.alternatePhone || <span className="text-slate-400 italic font-normal">Not provided</span>}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Saved Addresses</h2>
                  <button onClick={() => setIsAddingAddress(!isAddingAddress)} className="flex items-center gap-2 text-white font-bold bg-slate-900 dark:bg-brand-500 hover:bg-slate-800 dark:hover:bg-brand-600 transition-colors px-4 py-2 rounded-lg shadow-md">
                    {isAddingAddress ? <Clock className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    {isAddingAddress ? 'Cancel' : 'Add New'}
                  </button>
                </div>

                {isAddingAddress && (
                  <form onSubmit={handleAddAddress} className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-brand-500/20 space-y-4">
                    <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-2">Add New Address</h3>
                    
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">Select on Map</label>
                        <button type="button" onClick={handleGetCurrentLocation} className="text-xs font-bold text-brand-500 hover:text-brand-600 flex items-center gap-1">
                          <Navigation className="w-3 h-3" /> Use Current Location
                        </button>
                      </div>
                      <div className="h-48 w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 relative z-0">
                        <MapContainer center={mapPosition} zoom={13} style={{ height: '100%', width: '100%' }}>
                          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                          <LocationPicker position={mapPosition} setPosition={(pos) => setMapPosition(pos)} onLocationSelect={reverseGeocode} />
                        </MapContainer>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Label</label>
                        <select value={newAddress.label} onChange={e => setNewAddress({...newAddress, label: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none">
                          <option value="Home">Home</option>
                          <option value="Work">Work</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Street Address</label>
                        <input type="text" value={newAddress.street} onChange={e => setNewAddress({...newAddress, street: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/20 outline-none" required />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">City</label>
                        <input type="text" value={newAddress.city} onChange={e => setNewAddress({...newAddress, city: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/20 outline-none" required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">State</label>
                          <input type="text" value={newAddress.state} onChange={e => setNewAddress({...newAddress, state: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 outline-none" required />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">ZIP Code</label>
                          <input type="text" value={newAddress.zipCode} onChange={e => setNewAddress({...newAddress, zipCode: e.target.value})} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:ring-2 outline-none" required />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end pt-2">
                      <button type="submit" className="px-6 py-2.5 rounded-xl font-bold bg-brand-500 hover:bg-brand-600 text-white shadow-lg transition-all active:scale-95">Save Address</button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profileData?.addresses?.length > 0 ? (
                    profileData.addresses.map((address, idx) => (
                      <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl relative group hover:border-brand-500/50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <span className="bg-brand-50 dark:bg-brand-500/10 text-brand-500 text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-md">{address.label}</span>
                          <button onClick={() => handleDeleteAddress(idx)} className="text-slate-400 hover:text-rose-500 transition-colors p-1 opacity-0 group-hover:opacity-100">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-slate-800 dark:text-slate-200 font-semibold">{address.street}</p>
                        <p className="text-sm text-slate-500">{address.city}, {address.state} {address.zipCode}</p>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full py-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                      <MapPin className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                      <p className="text-slate-500 font-medium">No saved addresses found.</p>
                      <button onClick={() => setIsAddingAddress(true)} className="text-brand-500 font-bold mt-2">Add one now</button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Order History</h2>
                
                {orders.length > 0 ? (
                  orders.map((order) => (
                    <div key={order._id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 md:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm font-bold text-slate-900 dark:text-white">Order #{order._id.substring(order._id.length - 6).toUpperCase()}</span>
                          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            order.status === 'delivered' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10' :
                            order.status === 'cancelled' ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/10' :
                            'bg-amber-100 text-amber-600 dark:bg-amber-500/10'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500 mb-1">
                          {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <div className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          {order.items?.length || 0} item(s) • ₹{order.billDetails?.grandTotal || 0}
                        </div>
                      </div>
                      <div className="shrink-0 flex gap-2">
                        {order.status === 'delivered' && (
                          <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-lg text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            Reorder
                          </button>
                        )}
                        <button 
                          onClick={() => setSelectedOrder(order)}
                          className="px-4 py-2 border border-brand-500 text-brand-500 font-bold rounded-lg text-sm hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-colors"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                    <ShoppingBag className="w-16 h-16 text-slate-200 dark:text-slate-700 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No orders yet</h3>
                    <p className="text-slate-500 mb-6 max-w-md mx-auto">Looks like you haven't placed any orders yet. Discover some amazing food!</p>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedOrder(null)} />
          <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">Order Details</h3>
                <p className="text-sm text-slate-500 mt-1">#{selectedOrder._id.substring(selectedOrder._id.length - 6).toUpperCase()}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              
              {/* Status and Times */}
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Status</span>
                  <span className={`text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-lg ${
                    selectedOrder.status === 'delivered' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20' :
                    selectedOrder.status === 'cancelled' ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20' :
                    'bg-amber-100 text-amber-600 dark:bg-amber-500/20'
                  }`}>
                    {selectedOrder.status}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Order Time</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{new Date(selectedOrder.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Delivery Time</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {selectedOrder.status === 'delivered' 
                      ? new Date(new Date(selectedOrder.createdAt).getTime() + 35*60000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
                      : 'Est. 35 mins'}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">Items Ordered ({selectedOrder.items?.length || 0})</h4>
                <div className="space-y-3">
                  {selectedOrder.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start text-sm">
                      <div className="flex gap-2 max-w-[70%]">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{item.quantity}x</span>
                        <span className="text-slate-600 dark:text-slate-400">{item.foodId?.name || 'Delicious Item'}</span>
                      </div>
                      <span className="font-semibold text-slate-900 dark:text-white">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bill Details */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>₹{selectedOrder.billDetails?.itemTotal || 0}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Delivery Fee</span>
                  <span>₹{selectedOrder.billDetails?.deliveryFee || 0}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Taxes & Charges</span>
                  <span>₹{selectedOrder.billDetails?.taxAndCharges || 0}</span>
                </div>
                <div className="flex justify-between font-black text-lg text-slate-900 dark:text-white pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>Grand Total</span>
                  <span className="text-brand-500">₹{selectedOrder.billDetails?.grandTotal || 0}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
              
              {/* Cancel Button */}
              {['placed', 'confirmed', 'preparing'].includes(selectedOrder.status) && (
                <button 
                  onClick={() => handleCancelOrder(selectedOrder._id)}
                  className="w-full py-3.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 text-rose-600 font-bold rounded-xl transition-colors border border-rose-200 dark:border-rose-500/30"
                >
                  Cancel Order
                </button>
              )}

              {/* Refund Logic */}
              {selectedOrder.status === 'cancelled' && selectedOrder.paymentDetails?.method !== 'cod' && (
                <>
                  {['paid', 'completed'].includes(selectedOrder.paymentDetails?.status) ? (
                    <button 
                      onClick={() => handleRefundRequest(selectedOrder._id)}
                      className="w-full py-3.5 bg-brand-50 hover:bg-brand-100 dark:bg-brand-500/10 dark:hover:bg-brand-500/20 text-brand-600 font-bold rounded-xl transition-colors border border-brand-200 dark:border-brand-500/30 shadow-sm"
                    >
                      Request Refund
                    </button>
                  ) : selectedOrder.paymentDetails?.status === 'refund_requested' ? (
                    <div className="w-full py-3.5 bg-amber-50 dark:bg-amber-500/10 text-amber-600 font-bold rounded-xl border border-amber-200 dark:border-amber-500/30 text-center flex items-center justify-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                      Refund Requested
                    </div>
                  ) : selectedOrder.paymentDetails?.status === 'refunded' ? (
                    <div className="w-full py-3.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 font-bold rounded-xl border border-emerald-200 dark:border-emerald-500/30 text-center flex items-center justify-center gap-2">
                      <Check className="w-4 h-4" />
                      Refund Processed
                    </div>
                  ) : null}
                </>
              )}

              <button 
                onClick={() => setSelectedOrder(null)}
                className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl transition-colors"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default UserProfile;
