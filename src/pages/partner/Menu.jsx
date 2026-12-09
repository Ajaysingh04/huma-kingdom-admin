import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { 
  Plus, Edit, Trash2, Search, Check, X as XIcon, Utensils, Image as ImageIcon, UploadCloud
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    image: '',
    isVeg: true,
    isBestseller: false,
    isCombo: false,
    inStock: true
  });

  useEffect(() => {
    fetchMenuAndCategories();
  }, []);

  const fetchMenuAndCategories = async () => {
    try {
      const [menuRes, catRes] = await Promise.all([
        API.get('/partner/menu'),
        API.get('/foods/categories').catch(() => ({ data: [] }))
      ]);
      setFoods(menuRes.data || []);
      setCategories(catRes.data || []);
    } catch (err) {
      console.error('Failed to fetch menu:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStockToggle = async (id, currentStock) => {
    try {
      await API.put(`/partner/menu/${id}/stock`, { inStock: !currentStock });
      setFoods(prev => prev.map(f => f._id === id ? { ...f, inStock: !currentStock } : f));
    } catch (err) {
      console.error('Failed to update stock:', err);
      alert('Failed to update stock');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      try {
        await API.delete(`/partner/menu/${id}`);
        setFoods(prev => prev.filter(f => f._id !== id));
      } catch (err) {
        console.error('Failed to delete menu item:', err);
        alert('Failed to delete item from database');
      }
    }
  };

  const openModal = (food = null) => {
    if (food) {
      setEditingFood(food);
      setFormData({
        name: food.name || '',
        description: food.description || '',
        price: food.price || '',
        category: food.category?.name || food.categoryName || '',
        image: food.image || '',
        isVeg: food.isVeg !== undefined ? food.isVeg : true,
        isBestseller: food.isBestseller || false,
        isCombo: food.isCombo || false,
        inStock: food.inStock !== undefined ? food.inStock : true
      });
    } else {
      setEditingFood(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        category: categories[0]?.name || 'Burgers',
        image: '',
        isVeg: true,
        isBestseller: false,
        isCombo: false,
        inStock: true
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingFood) {
        const res = await API.put(`/partner/menu/${editingFood._id}`, formData);
        setFoods(prev => prev.map(f => f._id === editingFood._id ? res.data : f));
      } else {
        const res = await API.post('/partner/menu', formData);
        setFoods(prev => [res.data, ...prev]);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to save menu item:', err);
      alert(err.response?.data?.errorMessage || 'Failed to save menu item to database.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredFoods = foods.filter(f => f.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="p-8 text-center animate-pulse text-slate-500">Loading menu...</div>;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-[500px] relative">
      
      {/* Header */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50 dark:bg-slate-900">
        <div>
          <h2 className="text-xl font-black text-slate-800 dark:text-white">Menu Management</h2>
          <p className="text-xs text-slate-500 mt-1">Manage your dishes, prices, and stock availability.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none focus:border-brand-500 font-semibold"
            />
          </div>
          <button onClick={() => openModal()} className="bg-brand-500 text-white px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-brand-600 transition-colors shadow-md shadow-brand-500/20 whitespace-nowrap">
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>
      </div>

      {/* Menu Table */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10">
            <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-400">
              <th className="py-4 px-6">Item Name</th>
              <th className="py-4 px-6">Category</th>
              <th className="py-4 px-6">Price</th>
              <th className="py-4 px-6">Availability</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filteredFoods.map((food) => (
              <tr key={food._id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <img 
                      src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80'} 
                      alt={food.name} 
                      onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80'}
                      className="w-10 h-10 rounded-lg object-cover bg-slate-100" 
                    />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${food.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></span>
                        {food.name}
                        {food.isBestseller && <span className="bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-black">Bestseller</span>}
                        {food.isCombo && <span className="bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-black">Combo</span>}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5 truncate max-w-[200px]">{food.description}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="text-xs font-semibold bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md text-slate-600 dark:text-slate-300">
                    {food.category?.name || 'Uncategorized'}
                  </span>
                </td>
                <td className="py-4 px-6 font-black text-slate-800 dark:text-white">
                  ₹{food.price}
                </td>
                <td className="py-4 px-6">
                  <button 
                    onClick={() => handleStockToggle(food._id, food.inStock)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold transition-colors ${
                      food.inStock 
                        ? 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200' 
                        : 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                    }`}
                  >
                    {food.inStock ? <><Check className="w-3 h-3"/> In Stock</> : <><XIcon className="w-3 h-3"/> Out of Stock</>}
                  </button>
                </td>
                <td className="py-4 px-6 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openModal(food)} className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors" title="Edit Item">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(food._id)} className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors" title="Delete Item">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredFoods.length === 0 && (
          <div className="text-center py-12 text-slate-400">
            <Utensils className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="font-semibold text-sm">No items found.</p>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900">
                <h3 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
                  {editingFood ? <Edit className="w-5 h-5 text-brand-500"/> : <Plus className="w-5 h-5 text-brand-500"/>}
                  {editingFood ? 'Edit Menu Item' : 'Add New Item'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-full transition-colors">
                  <XIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto custom-scrollbar">
                <form id="menuForm" onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Image URL & Preview */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Dish Image URL</label>
                    <div className="flex gap-3 items-center">
                      <input 
                        type="url" 
                        value={formData.image} 
                        onChange={e => setFormData({...formData, image: e.target.value})} 
                        className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-semibold" 
                        placeholder="https://images.unsplash.com/... or paste image link" 
                      />
                      {formData.image && (
                        <img 
                          src={formData.image} 
                          alt="preview" 
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700" 
                          onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'}
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Item Name</label>
                      <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-semibold" placeholder="e.g. Gourmet Burger" />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Category</label>
                      <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-semibold text-slate-700 dark:text-slate-300">
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                          <option key={cat._id || cat.name} value={cat.name}>{cat.name}</option>
                        ))}
                        {categories.length === 0 && (
                          <>
                            <option value="Burgers">Burgers</option>
                            <option value="Pizza">Pizza</option>
                            <option value="Biryani">Biryani</option>
                            <option value="North Indian">North Indian</option>
                            <option value="Chinese">Chinese</option>
                            <option value="Desserts">Desserts</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Price (₹)</label>
                      <input type="number" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-semibold" placeholder="e.g. 120" />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1">Description</label>
                      <textarea rows="3" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm outline-none focus:border-brand-500 font-semibold resize-none custom-scrollbar" placeholder="Brief description of the dish..."></textarea>
                    </div>
                  </div>

                  {/* Tags & Properties */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-3">Item Properties</label>
                    <div className="flex flex-wrap gap-4">
                      
                      {/* Diet Type */}
                      <label className="flex items-center gap-2 cursor-pointer p-3 border border-slate-200 dark:border-slate-800 rounded-xl flex-1 justify-center bg-slate-50 dark:bg-slate-800/30">
                        <input type="checkbox" checked={formData.isVeg} onChange={e => setFormData({...formData, isVeg: e.target.checked})} className="accent-green-500 w-4 h-4" />
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                           Veg <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                        </span>
                      </label>
                      
                      <label className="flex items-center gap-2 cursor-pointer p-3 border border-slate-200 dark:border-slate-800 rounded-xl flex-1 justify-center bg-slate-50 dark:bg-slate-800/30">
                        <input type="checkbox" checked={!formData.isVeg} onChange={e => setFormData({...formData, isVeg: !e.target.checked})} className="accent-red-500 w-4 h-4" />
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                           Non-Veg <span className="w-2 h-2 rounded-full bg-red-500 inline-block"></span>
                        </span>
                      </label>

                    </div>
                    
                    <div className="flex flex-wrap gap-4 mt-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={formData.isBestseller} onChange={e => setFormData({...formData, isBestseller: e.target.checked})} className="accent-brand-500 w-4 h-4 rounded" />
                        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">Mark as Bestseller</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={formData.isCombo} onChange={e => setFormData({...formData, isCombo: e.target.checked})} className="accent-brand-500 w-4 h-4 rounded" />
                        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">Is a Combo Meal</span>
                      </label>
                    </div>
                  </div>

                </form>
              </div>

              <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl transition-colors hover:bg-slate-300 dark:hover:bg-slate-700">
                  Cancel
                </button>
                <button type="submit" form="menuForm" className="px-6 py-2.5 bg-brand-500 text-white font-bold rounded-xl transition-colors hover:bg-brand-600 shadow-md shadow-brand-500/20">
                  {editingFood ? 'Save Changes' : 'Add Item'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Menu;
