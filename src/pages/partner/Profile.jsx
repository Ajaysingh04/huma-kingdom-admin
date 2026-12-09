import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { 
  Store, MapPin, Building, Clock, Save, Camera as ImageIcon
} from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get('/partner/profile');
      setProfile(res.data);
    } catch (err) {
      console.error(err);
      // Fallback
      setProfile({
        name: 'The Great Indian Kitchen',
        description: 'Authentic North Indian cuisine served with love.',
        bannerImage: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
        address: { street: '123 Main St', city: 'Mumbai', state: 'MH', zipCode: '400001' },
        bankDetails: { bankName: 'HDFC', accountNumber: '1234567890', accountHolderName: 'John Doe', ifscCode: 'HDFC0001' },
        gstDetails: { gstNumber: '27AAAAA0000A1Z5', panNumber: 'AAAAA0000A' },
        openingHours: { open: '10:00', close: '23:00' }
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (section, field, value) => {
    setProfile(prev => {
      if (section) {
        return { ...prev, [section]: { ...prev[section], [field]: value } };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await API.put('/partner/profile', profile);
      alert('Profile updated successfully!');
    } catch (err) {
      alert('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse text-slate-500">Loading profile...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Cover Image & Basic Info */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="h-48 bg-slate-200 dark:bg-slate-800 relative group">
          <img 
            src={profile.bannerImage || 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80'} 
            alt="Cover" 
            onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80'}
            className="w-full h-full object-cover" 
          />
        </div>
        
        <div className="p-6 sm:px-10 relative">
          <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-2xl border-4 border-white dark:border-slate-900 shadow-lg absolute -top-10 flex items-center justify-center">
            <Store className="w-8 h-8 text-brand-500" />
          </div>
          
          <div className="mt-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex-1">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">{profile.name || 'Your Restaurant'}</h2>
              <p className="text-sm text-slate-500 mt-1">{profile.description || 'Describe your restaurant for customers...'}</p>
            </div>
            <button 
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2.5 bg-brand-500 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-brand-600 transition-all shadow-md shadow-brand-500/20 disabled:opacity-70"
            >
              <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>

          {/* Restaurant General Information Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Restaurant Name</label>
              <input 
                type="text" 
                value={profile.name || ''} 
                onChange={e => handleChange(null, 'name', e.target.value)} 
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold outline-none focus:border-brand-500" 
                placeholder="e.g. Royal Spice Kitchen" 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Banner Image URL</label>
              <input 
                type="url" 
                value={profile.bannerImage || ''} 
                onChange={e => handleChange(null, 'bannerImage', e.target.value)} 
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold outline-none focus:border-brand-500" 
                placeholder="https://images.unsplash.com/..." 
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Restaurant Tagline / Description</label>
              <textarea 
                rows="2" 
                value={profile.description || ''} 
                onChange={e => handleChange(null, 'description', e.target.value)} 
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold outline-none focus:border-brand-500 resize-none" 
                placeholder="Authentic North Indian & Fast Food..." 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Cuisines (Comma separated)</label>
              <input 
                type="text" 
                value={Array.isArray(profile.cuisineTypes) ? profile.cuisineTypes.join(', ') : (profile.cuisineTypes || '')} 
                onChange={e => handleChange(null, 'cuisineTypes', e.target.value.split(',').map(s => s.trim()))} 
                className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold outline-none focus:border-brand-500" 
                placeholder="North Indian, Chinese, Biryani" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Avg Cost for Two (₹)</label>
                <input 
                  type="number" 
                  value={profile.costForTwo || 400} 
                  onChange={e => handleChange(null, 'costForTwo', e.target.value)} 
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold outline-none focus:border-brand-500" 
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Avg Delivery Time (mins)</label>
                <input 
                  type="number" 
                  value={profile.deliveryTime || 30} 
                  onChange={e => handleChange(null, 'deliveryTime', e.target.value)} 
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold outline-none focus:border-brand-500" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact & Location */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-slate-800 dark:text-white">
            <MapPin className="w-5 h-5 text-brand-500" />
            <h3 className="text-lg font-black">Location Details</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Street Address</label>
              <input type="text" value={profile.address?.street || ''} onChange={e => handleChange('address', 'street', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">City</label>
                <input type="text" value={profile.address?.city || ''} onChange={e => handleChange('address', 'city', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Pincode</label>
                <input type="text" value={profile.address?.zipCode || ''} onChange={e => handleChange('address', 'zipCode', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Max Delivery Radius (in KM)</label>
              <input type="number" value={profile.deliveryRadius || 5} onChange={e => handleChange(null, 'deliveryRadius', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium" />
            </div>
          </div>
        </div>

        {/* Operating Hours */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-slate-800 dark:text-white">
            <Clock className="w-5 h-5 text-orange-500" />
            <h3 className="text-lg font-black">Operating Hours</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Opening Time</label>
              <input type="time" value={profile.openingHours?.open || '10:00'} onChange={e => handleChange('openingHours', 'open', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium" />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Closing Time</label>
              <input type="time" value={profile.openingHours?.close || '22:00'} onChange={e => handleChange('openingHours', 'close', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium" />
            </div>
          </div>
        </div>

        {/* Bank & Tax Details */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm md:col-span-2">
          <div className="flex items-center gap-2 mb-6 text-slate-800 dark:text-white">
            <Building className="w-5 h-5 text-emerald-500" />
            <h3 className="text-lg font-black">Financial & Tax Details</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-sm font-bold border-b border-slate-100 dark:border-slate-800 pb-2">Bank Account</h4>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Account Holder Name</label>
                <input type="text" value={profile.bankDetails?.accountHolderName || ''} onChange={e => handleChange('bankDetails', 'accountHolderName', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Account Number</label>
                  <input type="password" value={profile.bankDetails?.accountNumber || ''} onChange={e => handleChange('bankDetails', 'accountNumber', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium font-mono tracking-widest" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">IFSC Code</label>
                  <input type="text" value={profile.bankDetails?.ifscCode || ''} onChange={e => handleChange('bankDetails', 'ifscCode', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium uppercase" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold border-b border-slate-100 dark:border-slate-800 pb-2">Tax Registration</h4>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">GSTIN Number</label>
                <input type="text" value={profile.gstDetails?.gstNumber || ''} onChange={e => handleChange('gstDetails', 'gstNumber', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium uppercase font-mono" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">PAN Number</label>
                <input type="text" value={profile.gstDetails?.panNumber || ''} onChange={e => handleChange('gstDetails', 'panNumber', e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-medium uppercase font-mono" />
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Profile;
