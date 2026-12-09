import React, { useState, useEffect } from 'react';
import API from '../../services/api.js';
import { Plus, Check, X, ShieldAlert, Trash2, ToggleLeft, ToggleRight, Utensils, ChefHat, Layers, IndianRupee, Search } from 'lucide-react';

const BACKUP_CATALOG = [
  { _id: '1', name: 'Smoked Truffle Butter Burger', price: 299, isVeg: false, inStock: true, description: 'Premium lamb patty with truffle butter.', restaurant: { name: 'The Burger Craft & Co.' }, category: { name: 'Burgers' }, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=100&q=80' },
  { _id: '2', name: 'Crispy Paneer & Jalapeño Burger', price: 229, isVeg: true, inStock: true, description: 'Cottage cheese patty with jalapeño sauce.', restaurant: { name: 'The Burger Craft & Co.' }, category: { name: 'Burgers' }, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=100&q=80' },
  { _id: '3', name: 'Truffle Parmesan Fries', price: 149, isVeg: true, inStock: false, description: 'Fries tossed in white truffle oil.', restaurant: { name: 'La Piazza Woodfired' }, category: { name: 'Sides' }, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=100&q=80' }
];

const FoodManage = () => {
  const [foods, setFoods] = useState([]);
  const [restaurantsList, setRestaurantsList] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [isVeg, setIsVeg] = useState(true);
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [filterVeg, setFilterVeg] = useState('all');
  
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      // 1. Fetch foods list
      const foodsRes = await API.get('/foods?all=true');
      setFoods(foodsRes.data);
      
      // 2. Fetch restaurants list
      const restRes = await API.get('/restaurants');
      setRestaurantsList(restRes.data);
      if (restRes.data.length > 0) {
        setSelectedRestaurant(restRes.data[0]._id);
      }
      
      // 3. Fetch categories list
      const catRes = await API.get('/foods/categories');
      setCategoriesList(catRes.data);
      if (catRes.data.length > 0) {
        setSelectedCategory(catRes.data[0]._id);
      }
    } catch (err) {
      console.warn('API error loading initial admin data, using backups:', err);
      setFoods(BACKUP_CATALOG);
      setRestaurantsList([
        { _id: 'res-gourmet-burger', name: 'The Burger Craft & Co.' },
        { _id: 'res-la-piazza', name: 'La Piazza Woodfired' },
        { _id: 'res-ninja-sushi', name: 'Ninja Roll & Asian House' },
        { _id: 'res-royal-zaika', name: 'Royal Zaika & Kebabs' }
      ]);
      setSelectedRestaurant('res-gourmet-burger');

      setCategoriesList([
        { _id: 'cat-burgers', name: 'Burgers' },
        { _id: 'cat-pizza', name: 'Pizza' },
        { _id: 'cat-sushi', name: 'Sushi' },
        { _id: 'cat-indian', name: 'Indian' }
      ]);
      setSelectedCategory('cat-burgers');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFood = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedRestaurant || !selectedCategory) {
      setError('Please select a restaurant and a category first.');
      return;
    }

    try {
      const payload = {
        name,
        price: parseFloat(price),
        isVeg,
        description,
        image: image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80',
        category: selectedCategory,
        restaurant: selectedRestaurant
      };

      const res = await API.post('/foods', payload);
      
      // Re-fetch list to ensure fully populated data
      const updateRes = await API.get('/foods?all=true');
      setFoods(updateRes.data);

      setSuccess(`Dish "${name}" added successfully!`);
      resetForm();
    } catch (err) {
      console.warn('API error adding food, completing locally:', err);
      
      const mockDish = {
        _id: `mock_dish_${Date.now()}`,
        name,
        price: parseFloat(price),
        isVeg,
        inStock: true,
        description,
        image: image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80',
        restaurant: { name: restaurantsList.find(r => r._id === selectedRestaurant)?.name || 'Backup Kitchen' },
        category: { name: categoriesList.find(c => c._id === selectedCategory)?.name || 'General' }
      };

      setFoods(prev => [...prev, mockDish]);
      setSuccess(`Simulated: Dish "${name}" added locally.`);
      resetForm();
    }
  };

  const resetForm = () => {
    setName('');
    setPrice('');
    setIsVeg(true);
    setDescription('');
    setImage('');
  };

  const handleToggleStock = async (dishId, currentStatus) => {
    try {
      await API.put(`/foods/${dishId}`, { inStock: !currentStatus });
      setFoods(prev => prev.map(f => f._id === dishId ? { ...f, inStock: !currentStatus } : f));
    } catch (err) {
      setFoods(prev => prev.map(f => f._id === dishId ? { ...f, inStock: !currentStatus } : f));
    }
  };

  const handleDeleteFood = async (dishId) => {
    if (!window.confirm('Are you sure you want to delete this dish?')) return;
    try {
      await API.delete(`/foods/${dishId}`);
      setFoods(prev => prev.filter(f => f._id !== dishId));
      setSuccess('Dish deleted successfully.');
    } catch (err) {
      setFoods(prev => prev.filter(f => f._id !== dishId));
      setSuccess('Simulated: Dish deleted locally.');
    }
  };

  // Filter & Search logic
  const filteredFoods = foods.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.restaurant?.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (item.category?.name || '').toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterVeg === 'veg') return matchesSearch && item.isVeg;
    if (filterVeg === 'non-veg') return matchesSearch && !item.isVeg;
    return matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      
      {/* Page Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Dish Catalog Management</h1>
          <p className="text-xs text-slate-400 mt-1">Add, update stock, and control visibility of dishes across all kitchens.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Add Dish Form */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/60 dark:border-slate-800 shadow-premium h-fit">
          <h3 className="text-base font-extrabold border-b border-slate-100 dark:border-slate-800/80 pb-3.5 mb-5 flex items-center gap-2">
            <Plus className="w-5 h-5 text-brand-500" />
            <span>Add New Dish</span>
          </h3>

          {success && (
            <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 mb-5 flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}
          {error && (
            <div className="text-[11px] font-bold text-rose-500 bg-rose-500/10 p-3 rounded-xl border border-rose-500/20 mb-5 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleCreateFood} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Dish Name</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Garlic Parmesan Wings"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent outline-none focus:border-brand-500 text-xs transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Price (INR)</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-xs text-slate-400">₹</span>
                  <input 
                    type="number" 
                    required
                    placeholder="249"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full pl-7 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent outline-none focus:border-brand-500 text-xs transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Type</label>
                <select
                  value={isVeg ? 'true' : 'false'}
                  onChange={(e) => setIsVeg(e.target.value === 'true')}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none focus:border-brand-500 text-xs text-slate-700 dark:text-slate-300"
                >
                  <option value="true">🟢 Veg</option>
                  <option value="false">🔴 Non-Veg</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                <ChefHat className="w-3.5 h-3.5 text-slate-400" />
                <span>Kitchen / Restaurant</span>
              </label>
              <select
                value={selectedRestaurant}
                onChange={(e) => setSelectedRestaurant(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none focus:border-brand-500 text-xs text-slate-700 dark:text-slate-300"
              >
                {restaurantsList.length === 0 ? (
                  <option value="">No Restaurants Found</option>
                ) : (
                  restaurantsList.map(r => (
                    <option key={r._id} value={r._id}>{r.name}</option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span>Cuisine Category</span>
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 outline-none focus:border-brand-500 text-xs text-slate-700 dark:text-slate-300"
              >
                {categoriesList.length === 0 ? (
                  <option value="">No Categories Found</option>
                ) : (
                  categoriesList.map(c => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Dish Image URL</label>
              <input 
                type="text" 
                placeholder="e.g. https://images.unsplash.com/... (optional)"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent outline-none focus:border-brand-500 text-xs transition-colors"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Description</label>
              <textarea 
                rows={3}
                placeholder="Enter ingredients details, allergens, chef notes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent outline-none focus:border-brand-500 text-xs transition-colors resize-none"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-center flex items-center justify-center gap-1.5 shadow-md shadow-brand-500/10 active:scale-95 transition-all text-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Create Product</span>
            </button>
          </form>
        </div>

        {/* Right: Dishes List */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          
          {/* Filters & Search Toolbar */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/60 dark:border-slate-800 shadow-premium flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex items-center w-full md:max-w-xs">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 shrink-0" />
              <input 
                type="text"
                placeholder="Search dish or kitchen..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-xl outline-none focus:border-brand-500 text-xs transition-colors text-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="flex gap-2 self-stretch md:self-auto justify-end">
              <button 
                onClick={() => setFilterVeg('all')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide transition-colors ${filterVeg === 'all' ? 'bg-brand-500 text-white' : 'bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                All Type
              </button>
              <button 
                onClick={() => setFilterVeg('veg')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide transition-colors ${filterVeg === 'veg' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                🟢 Veg
              </button>
              <button 
                onClick={() => setFilterVeg('non-veg')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wide transition-colors ${filterVeg === 'non-veg' ? 'bg-rose-500/20 text-rose-600 dark:text-rose-400' : 'bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              >
                🔴 Non-Veg
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/60 dark:border-slate-800 shadow-premium">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <h3 className="text-base font-extrabold flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-brand-500" />
                <span>Dishes List</span>
              </h3>
              <span className="text-[10px] bg-slate-100 dark:bg-slate-950 text-slate-400 dark:text-slate-500 font-extrabold px-2.5 py-1 rounded-full">
                Total: {filteredFoods.length} items
              </span>
            </div>

            <div className="overflow-x-auto w-full">
              {loading ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400 animate-pulse">
                  <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-xs font-bold">Fetching Dishes...</span>
                </div>
              ) : filteredFoods.length === 0 ? (
                <div className="text-center py-16 text-slate-400 flex flex-col items-center gap-2">
                  <Utensils className="w-12 h-12 stroke-1 text-slate-300 dark:text-slate-700" />
                  <div>
                    <p className="font-bold text-slate-700 dark:text-slate-300 text-sm">No dishes found</p>
                    <p className="text-[10px] max-w-xs mt-0.5">Add products from the left side panel to populate the dashboard.</p>
                  </div>
                </div>
              ) : (
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800/80 text-[10px] font-black uppercase tracking-wider text-slate-400">
                      <th className="py-3 px-4">Dish Info</th>
                      <th className="py-3 px-4">Kitchen</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4">Stock Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-bold text-slate-700 dark:text-slate-300">
                    {filteredFoods.map((item) => (
                      <tr key={item._id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={item.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=100&q=80'} 
                              alt={item.name} 
                              className="w-10 h-10 rounded-lg object-cover bg-slate-100 dark:bg-slate-950 shrink-0 border border-slate-200/10"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className={`text-[8px] font-black uppercase px-1 rounded-sm shrink-0 ${item.isVeg ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/10' : 'bg-rose-500/10 text-rose-500 border border-rose-500/10'}`}>
                                  {item.isVeg ? 'Veg' : 'Non-Veg'}
                                </span>
                                <h4 className="font-extrabold text-xs text-slate-900 dark:text-white truncate max-w-[150px]">{item.name}</h4>
                              </div>
                              <p className="text-[9px] text-slate-400 mt-0.5 truncate max-w-[150px]">{item.description || 'No description provided'}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[10px] text-slate-500 dark:text-slate-400">
                          {item.restaurant?.name || 'Unassigned Kitchen'}
                        </td>
                        <td className="py-3 px-4 font-extrabold text-slate-900 dark:text-white">
                          ₹{item.price}
                        </td>
                        <td className="py-3 px-4">
                          <button 
                            onClick={() => handleToggleStock(item._id, item.inStock)}
                            className="flex items-center gap-1.5 focus:outline-none"
                          >
                            <span className={`text-[8px] uppercase font-black px-2.5 py-0.5 rounded-full ${item.inStock ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                              {item.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                            {item.inStock ? (
                              <ToggleRight className="w-5 h-5 text-emerald-500" />
                            ) : (
                              <ToggleLeft className="w-5 h-5 text-slate-400" />
                            )}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button 
                            onClick={() => handleDeleteFood(item._id)}
                            className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                            title="Delete Item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default FoodManage;
