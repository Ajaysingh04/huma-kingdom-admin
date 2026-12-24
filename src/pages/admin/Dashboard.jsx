import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCredentials, logout } from '../../store/authSlice.js';
import API from '../../services/api.js';
import {
  Users,
  Store,
  ShoppingCart,
  IndianRupee,
  CheckCircle2,
  Clock,
  Crown,
  LayoutDashboard,
  Package,
  UtensilsCrossed,
  Grid3X3,
  Ticket,
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Check,
  Ban,
  Bike,
  Wallet,
  ExternalLink,
  Award,
  UserCheck,
  MapPin
} from 'lucide-react';

const SEED_CATEGORIES = [
  { id: 'dry-fruits', name: 'Dry Fruits', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300', description: 'Almonds, Cashews, Pistachios & Royal Hampers', active: true },
  { id: 'grocery', name: 'Grocery', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300', description: 'Daily essentials & organic grains', active: true },
  { id: 'food', name: 'Food', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', description: 'Royal Biryani, Curries & Combos', active: true },
  { id: 'fashion', name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300', description: 'Luxury ethnic & lifestyle wear', active: true },
  { id: 'biryani', name: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', description: 'Hyderabadi, Lucknowi & Royal Dum Biryani', active: true },
  { id: 'pizza', name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300', description: 'Wood-fired artisan pizzas', active: true },
  { id: 'burgers', name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', description: 'Gourmet grilled burgers & sliders', active: true },
  { id: 'healthy', name: 'Healthy', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300', description: 'Salads, smoothie bowls & organic greens', active: true },
  { id: 'north-indian', name: 'North Indian', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300', description: 'Paneer tikka, dal makhani & naan', active: true },
  { id: 'chinese', name: 'Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300', description: 'Noodles, momos & wok bowls', active: true },
  { id: 'desserts', name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300', description: 'Royal sweets, cakes & mithai', active: true },
  { id: 'beverages', name: 'Beverages', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=300', description: 'Shakes, royal lassi, chai & cold coffee', active: true }
];
const SINGLE_VENDOR_RESTAURANT_ID = import.meta.env.VITE_SINGLE_VENDOR_RESTAURANT_ID || '6b1a83313a2b3155cc4e412d';

const SEED_FOODS = [
  { _id: 'f_1', name: 'Premium California Almonds (500g)', category: 'Dry Fruits', price: 399, isVeg: true, available: true, vendor: 'Imran Dry Fruits', description: 'Crunchy, handpicked golden almonds rich in protein.', image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400' },
  { _id: 'f_2', name: 'Premium W240 Cashews (500g)', category: 'Dry Fruits', price: 499, isVeg: true, available: true, vendor: 'Imran Dry Fruits', description: 'Whole creamy jumbo cashews from Konkan farms.', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400' },
  { _id: 'f_3', name: 'Organic Basmati Rice (5kg)', category: 'Grocery', price: 450, isVeg: true, available: true, vendor: 'Royal Store', description: 'Aged long-grain aromatic basmati rice.', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400' },
  { _id: 'f_4', name: 'Royal Dum Chicken Biryani', category: 'Biryani', price: 299, isVeg: false, available: true, vendor: 'Nawab Royal Kitchen', description: 'Slow-cooked saffron basmati rice with royal spices.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
  { _id: 'f_5', name: 'Truffle Farmhouse Pizza', category: 'Pizza', price: 349, isVeg: true, available: true, vendor: 'Nawab Royal Kitchen', description: 'Mozzarella, charred peppers, basil & oregano.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400' },
  { _id: 'f_6', name: 'Royal Smash Burger', category: 'Burgers', price: 199, isVeg: true, available: true, vendor: 'Nawab Royal Kitchen', description: 'Crispy herb patty with cheddar & truffle mayo.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { _id: 'f_7', name: 'Royal Gulab Jamun Box', category: 'Desserts', price: 180, isVeg: true, available: true, vendor: 'Imran Dry Fruits', description: 'Warm saffron-infused gulab jamuns.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400' },
  { _id: 'f_8', name: 'Kesar Badam Thandai', category: 'Beverages', price: 149, isVeg: true, available: true, vendor: 'Imran Dry Fruits', description: 'Chilled royal almond saffron drink.', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400' }
];

const SEED_SELLERS = [
  { _id: 's_1', name: 'Imran Dry Fruits', city: 'Indore, MP', rating: 4.9, approved: true, active: true, category: 'Dry Fruits', commission: 10, balance: 12200 },
  { _id: 's_2', name: 'Royal Store', city: 'Indore, MP', rating: 4.7, approved: false, active: true, category: 'Grocery', commission: 12, balance: 4500 },
  { _id: 's_3', name: 'Nawab Royal Kitchen', city: 'Bhopal, MP', rating: 4.8, approved: true, active: true, category: 'Food', commission: 15, balance: 18900 }
];

const SEED_RIDERS = [
  { _id: 'd_1', name: 'Rahul Rider', phone: '9876543210', city: 'Indore, MP', vehicle: 'Bike • MP09AB1234', kycApproved: true, online: true, earnings: 4850, activeOrder: 'HK1024' },
  { _id: 'd_2', name: 'Aman Express', phone: '9826011223', city: 'Indore, MP', vehicle: 'Scooter • MP09XY9087', kycApproved: false, online: false, earnings: 1200, activeOrder: '' },
  { _id: 'd_3', name: 'Vikram Fleet', phone: '9988776655', city: 'Bhopal, MP', vehicle: 'EV Bike • MP04EV4455', kycApproved: true, online: true, earnings: 6320, activeOrder: '' }
];

const SEED_ORDERS = [
  { _id: 'HK1025', customerName: 'Aarav Sharma', restaurantName: 'Imran Dry Fruits', category: 'Dry Fruits', riderName: 'Rahul Rider', totalAmount: 799, status: 'delivered', createdAt: new Date().toISOString() },
  { _id: 'HK1024', customerName: 'Zoya Khan', restaurantName: 'Nawab Royal Kitchen', category: 'Biryani', riderName: 'Rahul Rider', totalAmount: 499, status: 'preparing', createdAt: new Date().toISOString() },
  { _id: 'HK1023', customerName: 'Kabir Verma', restaurantName: 'Imran Dry Fruits', category: 'Dry Fruits', riderName: '', totalAmount: 898, status: 'confirmed', createdAt: new Date().toISOString() },
  { _id: 'HK1022', customerName: 'Meera Joshi', restaurantName: 'Royal Store', category: 'Grocery', riderName: 'Vikram Fleet', totalAmount: 450, status: 'out_for_delivery', createdAt: new Date().toISOString() },
  { _id: 'HK1021', customerName: 'Rohan Patel', restaurantName: 'Nawab Royal Kitchen', category: 'Pizza', riderName: '', totalAmount: 349, status: 'cancelled', createdAt: new Date().toISOString() }
];

const SEED_USERS = [
  { _id: 'u_1', name: 'Imran (Owner)', email: 'admin@humakingdom.com', phone: '9999999999', role: 'admin', wallet: 2500, blocked: false },
  { _id: 'u_2', name: 'Huma Customer', email: 'huma@custumer.com', phone: '7389451349', role: 'user', wallet: 250, blocked: false },
  { _id: 'u_3', name: 'Imran Dry Fruits', email: 'seller@humakingdom.com', phone: '9876500001', role: 'partner', wallet: 12200, blocked: false },
  { _id: 'u_4', name: 'Rahul Rider', email: 'rider@humakingdom.com', phone: '9876543210', role: 'delivery', wallet: 4850, blocked: false }
];

const SEED_COUPONS = [
  { _id: 'c_1', code: 'WELCOME50', discount: '50% OFF', minOrder: 199, active: true },
  { _id: 'c_2', code: 'HUMA250', discount: '₹250 OFF', minOrder: 699, active: true },
  { _id: 'c_3', code: 'FREEDEL', discount: 'FREE DELIVERY', minOrder: 299, active: true }
];

const loadLS = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {}
  return fallback;
};

const saveLS = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
};

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user: authUser, token: authToken } = useSelector((state) => state.auth || {});
  const isAdminAuthed = Boolean(authToken && authUser?.role === 'admin');

  const [adminEmail, setAdminEmail] = useState('admin@humakingdom.com');
  const [adminPassword, setAdminPassword] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('overview'); // overview | foods | categories | sellers | delivery | orders | users | coupons
  const [toast, setToast] = useState(null);
  const [syncing, setSyncing] = useState(false);

  // Core Data States
  const [categories, setCategories] = useState(() => {
    const saved = loadLS('hk_admin_categories', SEED_CATEGORIES);
    const existingNames = new Set(saved.map((c) => (c.name || '').toLowerCase()));
    const missing = SEED_CATEGORIES.filter((s) => !existingNames.has(s.name.toLowerCase()));
    return [...saved, ...missing];
  });
  const [catStatusFilter, setCatStatusFilter] = useState('all'); // all | active | inactive
  const [foods, setFoods] = useState(() => loadLS('hk_admin_foods', []));
  const [sellers, setSellers] = useState(() => loadLS('hk_admin_sellers', SEED_SELLERS));
  const [riders, setRiders] = useState(() => loadLS('hk_admin_riders', SEED_RIDERS));
  const [orders, setOrders] = useState(() => {
    const saved = loadLS('hk_admin_orders', SEED_ORDERS);
    const ids = new Set(saved.map((o) => String(o._id || o.id)));
    const missing = SEED_ORDERS.filter((s) => !ids.has(String(s._id)));
    return [...saved, ...missing];
  });
  const [users, setUsers] = useState(() => loadLS('hk_admin_users', SEED_USERS));
  const [coupons, setCoupons] = useState(() => loadLS('hk_admin_coupons', SEED_COUPONS));

  // Dashboard-style Filters
  const [foodSearch, setFoodSearch] = useState('');
  const [foodCatFilter, setFoodCatFilter] = useState('All');
  const [foodRestFilter, setFoodRestFilter] = useState('All');
  const [foodVegFilter, setFoodVegFilter] = useState('all'); // all | veg | nonveg | out
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [sellerFilter, setSellerFilter] = useState('all'); // all | verified | pending | suspended
  const [riderFilter, setRiderFilter] = useState('all'); // all | online | kyc_pending | busy
  const [userRoleFilter, setUserRoleFilter] = useState('all'); // all | user | partner | delivery | admin | blocked
  const [userSearch, setUserSearch] = useState('');

  // Modals
  const [foodModalOpen, setFoodModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [foodForm, setFoodForm] = useState({ name: '', category: 'Dry Fruits', price: '', vendor: 'Imran Dry Fruits', description: '', image: '', isVeg: true, available: true });

  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [catForm, setCatForm] = useState({ name: '', image: '', description: '', active: true });

  const [sellerModalOpen, setSellerModalOpen] = useState(false);
  const [editingSeller, setEditingSeller] = useState(null);
  const [sellerForm, setSellerForm] = useState({ name: '', city: 'Indore, MP', category: 'Dry Fruits', commission: '10', approved: true, active: true });

  const [riderModalOpen, setRiderModalOpen] = useState(false);
  const [editingRider, setEditingRider] = useState(null);
  const [riderForm, setRiderForm] = useState({ name: '', phone: '', city: 'Indore, MP', vehicle: '', kycApproved: true, online: true });
  const [kycModalTarget, setKycModalTarget] = useState(null);

  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ name: '', email: '', phone: '', role: 'user', wallet: '250', blocked: false });

  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [couponForm, setCouponForm] = useState({ code: '', discount: '', minOrder: '199', active: true });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => { saveLS('hk_admin_categories', categories); }, [categories]);
  useEffect(() => { saveLS('hk_admin_foods', foods); }, [foods]);
  useEffect(() => { saveLS('hk_admin_sellers', sellers); }, [sellers]);
  useEffect(() => { saveLS('hk_admin_riders', riders); }, [riders]);
  useEffect(() => { saveLS('hk_admin_orders', orders); }, [orders]);
  useEffect(() => { saveLS('hk_admin_users', users); }, [users]);
  useEffect(() => { saveLS('hk_admin_coupons', coupons); }, [coupons]);

  const handleAdminAuth = async (e) => {
    e.preventDefault();
    if (!adminEmail.trim() || !adminPassword) return;
    setLoggingIn(true);
    try {
      const res = await API.post('/auth/login', { email: adminEmail.trim(), password: adminPassword });
      const user = res.data?.user || res.data?.data?.user;
      const token = res.data?.token || res.data?.accessToken || res.data?.data?.token;
      if (token && user) {
        dispatch(setCredentials({ user, token }));
        notify('Admin connected! Changes now sync live to Mobile App.');
        setAdminPassword('');
        setTimeout(() => syncWithBackend(), 200);
      } else {
        notify('Login succeeded but token missing');
      }
    } catch (err) {
      notify(err.response?.data?.message || 'Admin login failed — check credentials');
    } finally {
      setLoggingIn(false);
    }
  };

  const syncWithBackend = async () => {
    setSyncing(true);
    try {
      const [catsRes, foodsRes, restsRes, ordersRes, usersRes, couponsRes] = await Promise.allSettled([
        API.get('/admin/categories').catch(() => API.get('/foods/categories')),
        API.get('/foods'),
        API.get('/restaurants'),
        API.get('/admin/orders/all'),
        API.get('/admin/users'),
        API.get('/admin/coupons')
      ]);

      const extractArr = (res) => {
        if (res.status !== 'fulfilled') return null;
        const d = res.value?.data;
        if (Array.isArray(d)) return d;
        if (Array.isArray(d?.data)) return d.data;
        if (Array.isArray(d?.categories)) return d.categories;
        if (Array.isArray(d?.foods)) return d.foods;
        if (Array.isArray(d?.restaurants)) return d.restaurants;
        if (Array.isArray(d?.orders)) return d.orders;
        if (Array.isArray(d?.users)) return d.users;
        if (Array.isArray(d?.coupons)) return d.coupons;
        if (Array.isArray(d?.value)) return d.value;
        return null;
      };

      const liveCats = extractArr(catsRes);
      if (liveCats && liveCats.length > 0) {
        setCategories((prev) => {
          const map = new Map(prev.map((c) => [c.name.toLowerCase(), c]));
          liveCats.forEach((c) => map.set((c.name || '').toLowerCase(), { ...c, id: c._id || c.id || c.name, active: c.isActive !== false && c.active !== false }));
          return Array.from(map.values());
        });
      }
      const liveFoods = extractArr(foodsRes);
      if (Array.isArray(liveFoods)) {
        setFoods(liveFoods);
      }
      const liveRests = extractArr(restsRes);
      if (Array.isArray(liveRests)) {
        setSellers(liveRests);
      }
      const liveOrders = extractArr(ordersRes);
      if (liveOrders && liveOrders.length > 0) setOrders(liveOrders);
      const liveUsers = extractArr(usersRes);
      if (liveUsers && liveUsers.length > 0) {
        const normalizedUsers = liveUsers.map((u) => ({
          ...u,
          active: u.isActive !== false,
          online: Boolean(u.isOnline),
          blocked: u.isActive === false,
          kycApproved: u.kyc?.status === 'approved',
          approved: u.kyc?.status === 'approved'
        }));
        setUsers(normalizedUsers);
        const livePartners = normalizedUsers.filter((u) => u.role === 'partner');
        if (livePartners.length > 0) {
          setSellers((prev) => {
            const partnerIds = new Set(livePartners.map((p) => p._id));
            const restOnly = prev.filter((s) => !partnerIds.has(s._id) && s.role !== 'partner');
            return [...livePartners, ...restOnly];
          });
        }
        const liveRiders = normalizedUsers.filter((u) => u.role === 'delivery');
        if (liveRiders.length > 0) setRiders(liveRiders);
      }
      const liveCoupons = extractArr(couponsRes);
      if (liveCoupons && liveCoupons.length > 0) setCoupons(liveCoupons);

      notify('Synced with live Huma Kingdom backend!');
    } catch (e) {
      notify('Local admin mode active');
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    syncWithBackend();
    const timer = setInterval(() => {
      syncWithBackend();
    }, 15000);
    return () => clearInterval(timer);
  }, [isAdminAuthed]);

  // --- Food Handlers ---
  const openAddFood = () => {
    setEditingFood(null);
    setFoodForm({ name: '', category: categories[0]?.name || 'Dry Fruits', price: '', vendor: sellers[0]?.name || 'Imran Dry Fruits', description: '', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400', isVeg: true, available: true });
    setFoodModalOpen(true);
  };
  const openEditFood = (item) => {
    setEditingFood(item);
    setFoodForm({ name: item.name || '', category: item.category || 'Dry Fruits', price: String(item.price || ''), vendor: item.vendor || 'Imran Dry Fruits', description: item.description || '', image: item.image || '', isVeg: item.isVeg !== false, available: item.available !== false });
    setFoodModalOpen(true);
  };
  const saveFood = async (e) => {
    e.preventDefault();
    if (!foodForm.name.trim() || !foodForm.price) return;
    const categoryDoc = categories.find((category) => category.name?.toLowerCase() === foodForm.category?.toLowerCase());
    const payload = {
      ...foodForm,
      name: foodForm.name.trim(),
      price: Number(foodForm.price),
      category: categoryDoc?._id || categoryDoc?.id || foodForm.category,
      categoryName: foodForm.category,
      restaurant: foodForm.restaurant || editingFood?.restaurant?._id || editingFood?.restaurant || SINGLE_VENDOR_RESTAURANT_ID,
      inStock: foodForm.available !== false
    };
    if (editingFood) {
      const id = editingFood._id || editingFood.id;
      try { await API.put(`/foods/${id}`, payload); } catch (err) {
        notify(err.response?.data?.errorMessage || 'Could not update the live menu item');
        return;
      }
      setFoods((prev) => prev.map((f) => ((f._id || f.id) === id ? { ...f, ...payload } : f)));
      notify(`Updated "${payload.name}"`);
    } else {
      let created;
      try { const res = await API.post('/foods', payload); created = res.data; } catch (err) {
        notify(err.response?.data?.errorMessage || 'Could not add the live menu item');
        return;
      }
      setFoods((prev) => [created, ...prev]);
      notify(`Added "${payload.name}"`);
    }
    setFoodModalOpen(false);
  };
  const deleteFood = async (item) => {
    const id = item._id || item.id;
    try { await API.delete(`/foods/${id}`); } catch (err) {
      notify(err.response?.data?.errorMessage || 'Could not remove the live menu item');
      return;
    }
    setFoods((prev) => prev.filter((f) => (f._id || f.id) !== id));
    notify(`Deleted "${item.name}"`);
  };
  const toggleFoodAvailability = async (item) => {
    const id = item._id || item.id;
    const currentAvailability = item.inStock !== undefined ? item.inStock !== false : item.available !== false;
    const nextAvailability = !currentAvailability;
    try {
      await API.put(`/foods/${id}`, { inStock: nextAvailability });
    } catch (err) {
      notify(err.response?.data?.errorMessage || 'Could not update live stock');
      return;
    }
    setFoods((prev) => prev.map((f) => ((f._id || f.id) === id ? { ...f, inStock: nextAvailability, available: nextAvailability } : f)));
    notify(`${item.name} → ${item.available ? 'Out of Stock' : 'In Stock'}`);
  };

  // --- Category Handlers ---
  const openAddCat = () => {
    setEditingCat(null);
    setCatForm({ name: '', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300', description: '', active: true });
    setCatModalOpen(true);
  };
  const openEditCat = (cat) => {
    setEditingCat(cat);
    setCatForm({ name: cat.name || '', image: cat.image || '', description: cat.description || '', active: cat.active !== false });
    setCatModalOpen(true);
  };
  const saveCategory = async (e) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    const slug = catForm.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    if (editingCat) {
      const oldName = editingCat.name;
      const id = editingCat._id || editingCat.id;
      let synced = false;
      try {
        await API.put(`/admin/categories/${id}`, { name: catForm.name.trim(), image: catForm.image, filterTag: catForm.description, isActive: catForm.active });
        synced = true;
      } catch (err) {}
      setCategories((prev) => prev.map((c) => (c.id === editingCat.id ? { ...c, ...catForm, name: catForm.name.trim() } : c)));
      if (oldName !== catForm.name.trim()) setFoods((prev) => prev.map((f) => (f.category === oldName ? { ...f, category: catForm.name.trim() } : f)));
      notify(`Updated category "${catForm.name.trim()}"${synced ? ' (App Synced ✓)' : ''}`);
    } else {
      let synced = false;
      let newCat = { id: `${slug}_${Date.now()}`, ...catForm, name: catForm.name.trim() };
      try {
        const res = await API.post('/admin/categories', { name: catForm.name.trim(), image: catForm.image, filterTag: catForm.description, isActive: catForm.active });
        if (res.data?._id || res.data?.data?._id) {
          const c = res.data?.data || res.data;
          newCat = { ...newCat, ...c, id: c._id || newCat.id };
          synced = true;
        }
      } catch (err) {}
      setCategories((prev) => [newCat, ...prev]);
      notify(synced ? `Category "${newCat.name}" synced to Mobile App ✓` : `Added locally (Connect Admin Login above to sync to App)`);
    }
    setCatModalOpen(false);
  };
  const toggleCategoryActive = async (cat) => {
    const nextActive = cat.active === false;
    const id = cat._id || cat.id;
    let synced = false;
    try {
      await API.put(`/admin/categories/${id}/toggle-active`);
      synced = true;
    } catch (err) {}
    setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, active: nextActive, isActive: nextActive } : c)));
    notify(`Category "${cat.name}" is now ${nextActive ? 'Active' : 'Inactive'}${synced ? ' (App Synced ✓)' : ''}`);
  };
  const deleteCategory = async (cat) => {
    const id = cat._id || cat.id;
    try { await API.delete(`/admin/categories/${id}`); } catch (err) {}
    setCategories((prev) => prev.filter((c) => c.id !== cat.id));
    notify(`Deleted category "${cat.name}"`);
  };

  // --- Seller / Vendor Handlers ---
  const openAddSeller = () => {
    setEditingSeller(null);
    setSellerForm({ name: '', city: 'Indore, MP', category: 'Dry Fruits', commission: '10', approved: true, active: true });
    setSellerModalOpen(true);
  };
  const openEditSeller = (s) => {
    setEditingSeller(s);
    setSellerForm({ name: s.name || '', city: s.city || s.address || 'Indore, MP', category: s.category || 'Dry Fruits', commission: String(s.commission || 10), approved: s.approved !== false, active: s.active !== false });
    setSellerModalOpen(true);
  };
  const saveSeller = async (e) => {
    e.preventDefault();
    if (!sellerForm.name.trim()) return;
    const payload = { ...sellerForm, commission: Number(sellerForm.commission || 10) };
    if (editingSeller) {
      const id = editingSeller._id || editingSeller.id;
      let synced = false;
      try { await API.put(`/admin/restaurants/${id}`, payload); synced = true; } catch (err) {}
      setSellers((prev) => prev.map((s) => ((s._id || s.id) === id ? { ...s, ...payload } : s)));
      notify(`Updated vendor "${payload.name}"${synced ? ' (App Synced ✓)' : ''}`);
    } else {
      let created = { _id: `s_${Date.now()}`, rating: 4.8, balance: 0, ...payload };
      let synced = false;
      try {
        const res = await API.post('/admin/restaurants', payload);
        if (res.data?._id || res.data?.data?._id) { created = res.data?.data || res.data; synced = true; }
      } catch (err) {}
      setSellers((prev) => [created, ...prev]);
      notify(`Added vendor "${payload.name}"${synced ? ' (App Synced ✓)' : ''}`);
    }
    setSellerModalOpen(false);
  };
  const toggleSellerApproval = async (s) => {
    const id = s._id || s.id;


    let synced = false;
    try { await API.put(`/admin/restaurants/${id}`, { approved: !s.approved, isApproved: !s.approved }); synced = true; } catch (err) {}
    setSellers((prev) => prev.map((item) => ((item._id || item.id) === id ? { ...item, approved: !item.approved } : item)));
    notify(`${s.name} ${s.approved ? 'moved to Pending' : 'Verified!'}${synced ? ' (App Synced ✓)' : ''}`);
  };
  const toggleSellerActive = async (s) => {
    const id = s._id || s.id;
    let synced = false;
    try { await API.put(`/admin/restaurants/${id}`, { active: !s.active, isActive: !s.active }); synced = true; } catch (err) {}
    setSellers((prev) => prev.map((item) => ((item._id || item.id) === id ? { ...item, active: !item.active } : item)));
    notify(`${s.name} ${s.active ? 'Suspended' : 'Activated'}${synced ? ' (App Synced ✓)' : ''}`);
  };
  const settleSellerPayout = (s) => {
    const id = s._id || s.id;
    notify(`Settled ₹${s.balance || 0} payout to ${s.name}`);
    setSellers((prev) => prev.map((item) => ((item._id || item.id) === id ? { ...item, balance: 0 } : item)));
  };

  // --- Delivery Rider Handlers ---
  const openAddRider = () => {
    setEditingRider(null);
    setRiderForm({ name: '', phone: '', city: 'Indore, MP', vehicle: 'Bike • MP09', kycApproved: true, online: true });
    setRiderModalOpen(true);
  };
  const openEditRider = (r) => {
    setEditingRider(r);
    setRiderForm({ name: r.name || '', phone: r.phone || '', city: r.city || 'Indore, MP', vehicle: r.vehicle || '', kycApproved: r.kycApproved !== false, online: r.online !== false });
    setRiderModalOpen(true);
  };
  const saveRider = (e) => {
    e.preventDefault();
    if (!riderForm.name.trim()) return;
    if (editingRider) {
      setRiders((prev) => prev.map((r) => (r._id === editingRider._id ? { ...r, ...riderForm } : r)));
      notify(`Updated rider "${riderForm.name}"`);
    } else {
      setRiders((prev) => [{ _id: `d_${Date.now()}`, earnings: 0, activeOrder: '', ...riderForm }, ...prev]);
      notify(`Added rider "${riderForm.name}"`);
    }
    setRiderModalOpen(false);
  };
  const toggleRiderKyc = async (r) => {
    const id = r._id || r.id;
    let synced = false;
    try { await API.put(`/admin/users/${id}/kyc`, { status: r.kycApproved ? 'pending' : 'approved' }); synced = true; } catch (err) {}
    setRiders((prev) => prev.map((x) => (x._id === r._id ? { ...x, kycApproved: !x.kycApproved } : x)));
    notify(`${r.name} KYC ${r.kycApproved ? 'Revoked' : 'Approved!'}${synced ? ' (App Synced ✓)' : ''}`);
  };
  const toggleRiderOnline = async (r) => {
    const nextOnline = !r.online;
    const id = r._id || r.id;
    let synced = false;
    try { await API.put(`/admin/users/${id}/toggle-online`, { isOnline: nextOnline }); synced = true; } catch (err) {}
    setRiders((prev) => prev.map((x) => (x._id === r._id ? { ...x, online: nextOnline } : x)));
    notify(`${r.name} is now ${nextOnline ? 'Online' : 'Offline'}${synced ? ' (App Synced ✓)' : ''}`);
  };
  const toggleRiderActive = async (r) => {
    const nextActive = r.active === false;
    const id = r._id || r.id;
    let synced = false;
    try { await API.put(`/admin/users/${id}/toggle-active`, { isActive: nextActive }); synced = true; } catch (err) {}
    setRiders((prev) => prev.map((x) => (x._id === r._id ? { ...x, active: nextActive, online: nextActive ? x.online : false } : x)));
    notify(`Rider ${r.name} is now ${nextActive ? 'Active' : 'Inactive'}${synced ? ' (App Synced ✓)' : ''}`);
  };
  const payoutRider = (r) => {
    notify(`Paid ₹${r.earnings || 0} to ${r.name}`);
    setRiders((prev) => prev.map((x) => (x._id === r._id ? { ...x, earnings: 0 } : x)));
  };

  // --- Order Handlers ---
  const updateOrderStatus = async (ord, nextStatus) => {
    const id = ord._id || ord.id;
    try { await API.put(`/orders/${id}/status`, { status: nextStatus }); } catch (err) {}
    setOrders((prev) => prev.map((o) => ((o._id || o.id) === id ? { ...o, status: nextStatus } : o)));
    notify(`Order #${String(id).slice(-6).toUpperCase()} → ${nextStatus.replace(/_/g, ' ')}`);
  };
  const assignRiderToOrder = async (ord, riderName) => {
    const id = ord._id || ord.id;
    const riderObj = riders.find((r) => r.name === riderName);
    try {
      await API.put(`/orders/${id}/status`, {
        deliveryPartnerId: riderObj?._id || null,
        ...(riderObj && ord.status === 'confirmed' ? { status: 'out_for_delivery' } : {})
      });
    } catch (err) {}
    setOrders((prev) =>
      prev.map((o) =>
        (o._id || o.id) === id
          ? {
              ...o,
              riderName,
              deliveryPartner: riderObj ? { _id: riderObj._id, name: riderObj.name, phone: riderObj.phone } : null,
              status: riderName && o.status === 'confirmed' ? 'out_for_delivery' : o.status
            }
          : o
      )
    );
    notify(riderName ? `Assigned ${riderName} to #${String(id).slice(-6).toUpperCase()}` : 'Rider unassigned');
  };

  // --- User Handlers ---
  const openAddUser = () => {
    setEditingUser(null);
    setUserForm({ name: '', email: '', phone: '', role: 'user', wallet: '250', blocked: false });
    setUserModalOpen(true);
  };
  const openEditUser = (u) => {
    setEditingUser(u);
    setUserForm({ name: u.name || '', email: u.email || '', phone: u.phone || '', role: u.role || 'user', wallet: String(u.wallet || 0), blocked: !!u.blocked });
    setUserModalOpen(true);
  };
  const saveUser = (e) => {
    e.preventDefault();
    if (!userForm.name.trim() || !userForm.email.trim()) return;
    const payload = { ...userForm, wallet: Number(userForm.wallet || 0) };
    if (editingUser) {
      const id = editingUser._id || editingUser.id;
      setUsers((prev) => prev.map((x) => ((x._id || x.id) === id ? { ...x, ...payload } : x)));
      notify(`Updated user "${payload.name}"`);
    } else {
      setUsers((prev) => [{ _id: `u_${Date.now()}`, ...payload }, ...prev]);
      notify(`Created user "${payload.name}"`);
    }
    setUserModalOpen(false);
  };
  const addWalletToUser = (u, amount) => {
    const id = u._id || u.id;
    setUsers((prev) => prev.map((x) => ((x._id || x.id) === id ? { ...x, wallet: Number(x.wallet || 0) + amount } : x)));
    notify(`+₹${amount} credited to ${u.name}'s wallet`);
  };
  const toggleUserBlock = async (u) => {
    const id = u._id || u.id;
    const nextActive = Boolean(u.blocked);
    let synced = false;
    try {
      await API.put(`/admin/users/${id}/toggle-active`, { isActive: nextActive });
      synced = true;
    } catch (err) {}
    setUsers((prev) => prev.map((x) => ((x._id || x.id) === id ? { ...x, blocked: !x.blocked, isActive: x.blocked } : x)));
    notify(`${u.name} ${u.blocked ? 'Activated' : 'Deactivated'}${synced ? ' (App Synced ✓)' : ''}`);
  };
  const deleteUser = (u) => {
    const id = u._id || u.id;
    setUsers((prev) => prev.filter((x) => (x._id || x.id) !== id));
    notify(`Removed user "${u.name}"`);
  };

  // --- Coupon Handlers ---
  const saveCoupon = async (e) => {
    e.preventDefault();
    if (!couponForm.code.trim() || !couponForm.discount.trim()) return;
    const payload = { ...couponForm, code: couponForm.code.trim().toUpperCase(), minOrder: Number(couponForm.minOrder || 0) };
    if (editingCoupon) {
      setCoupons((prev) => prev.map((c) => (c._id === editingCoupon._id ? { ...c, ...payload } : c)));
      notify(`Updated coupon ${payload.code}`);
    } else {
      let created = { _id: `c_${Date.now()}`, ...payload };
      let synced = false;
      try {
        const res = await API.post('/admin/coupons', payload);
        if (res.data?._id || res.data?.data?._id) { created = res.data?.data || res.data; synced = true; }
      } catch (err) {}
      setCoupons((prev) => [created, ...prev]);
      notify(`Created coupon ${payload.code}${synced ? ' (App Synced ✓)' : ''}`);
    }
    setCouponModalOpen(false);
  };

  // --- Filtered Lists ---
  const filteredFoods = useMemo(() => {
    return foods.filter((f) => {
      const catOk = foodCatFilter === 'All' || (f.category || '').toLowerCase() === foodCatFilter.toLowerCase();
      const restId = String(f.restaurant?._id || f.restaurant || '');
      const restName = (f.restaurant?.name || f.vendor || '').toLowerCase();
      const restOk =
        foodRestFilter === 'All' ||
        restId === foodRestFilter ||
        restName === foodRestFilter.toLowerCase();
      const vegOk =
        foodVegFilter === 'all' ||
        (foodVegFilter === 'veg' && f.isVeg !== false) ||
        (foodVegFilter === 'nonveg' && f.isVeg === false) ||
        (foodVegFilter === 'out' && f.available === false);
      const q = foodSearch.trim().toLowerCase();
      const qOk = !q || f.name?.toLowerCase().includes(q) || f.category?.toLowerCase().includes(q) || f.vendor?.toLowerCase().includes(q) || restName.includes(q);
      return catOk && restOk && vegOk && qOk;
    });
  }, [foods, foodCatFilter, foodRestFilter, foodVegFilter, foodSearch]);

  const filteredSellers = useMemo(() => {
    if (sellerFilter === 'verified') return sellers.filter((s) => s.approved && s.active !== false);
    if (sellerFilter === 'pending') return sellers.filter((s) => !s.approved);
    if (sellerFilter === 'suspended') return sellers.filter((s) => s.active === false);
    return sellers;
  }, [sellers, sellerFilter]);

  const filteredRiders = useMemo(() => {
    if (riderFilter === 'online') return riders.filter((r) => r.online);
    if (riderFilter === 'kyc_pending') return riders.filter((r) => !r.kycApproved);
    if (riderFilter === 'busy') return riders.filter((r) => !!r.activeOrder);
    if (riderFilter === 'inactive') return riders.filter((r) => r.active === false);
    return riders;
  }, [riders, riderFilter]);

  const filteredCategories = useMemo(() => {
    if (catStatusFilter === 'active') return categories.filter((c) => c.active !== false);
    if (catStatusFilter === 'inactive') return categories.filter((c) => c.active === false);
    return categories;
  }, [categories, catStatusFilter]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter((o) => (o.status || '').toLowerCase() === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const roleOk =
        userRoleFilter === 'all' ||
        (userRoleFilter === 'blocked' && u.blocked) ||
        (u.role || 'user') === userRoleFilter;
      const q = userSearch.trim().toLowerCase();
      const qOk = !q || u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q) || u.phone?.includes(q);
      return roleOk && qOk;
    });
  }, [users, userRoleFilter, userSearch]);

  const totalRevenue = orders.reduce((acc, o) => acc + Number(o.totalAmount || o.amount || 0), 0);

  const sidebarNav = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, count: null },
    { id: 'foods', label: 'Foods & Menu', icon: UtensilsCrossed, count: foods.length },
    { id: 'categories', label: 'Categories', icon: Grid3X3, count: categories.length },
    { id: 'sellers', label: 'Vendors / Sellers', icon: Store, count: sellers.length },
    { id: 'delivery', label: 'Delivery Fleet', icon: Bike, count: riders.length },
    { id: 'orders', label: 'Orders Control', icon: Package, count: orders.length },
    { id: 'users', label: 'Users Access', icon: Users, count: users.length },
    { id: 'coupons', label: 'Coupons & Deals', icon: Ticket, count: coupons.length }
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-[#F9FAFB] flex font-sans">
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2.5 bg-[#16130B] border border-[#D4AF37] text-[#FFF2B2] px-4 py-3 rounded-2xl shadow-[0_10px_30px_rgba(212,175,55,0.28)]">
          <Sparkles className="w-4 h-4 text-[#F5D061]" />
          <span className="text-xs font-bold">{toast}</span>
        </div>
      )}

      {/* ==================== LEFT DASHBOARD SIDEBAR (DESKTOP) ==================== */}
      <aside className="hidden lg:flex flex-col w-64 bg-[#0D0D11] border-r border-[#D4AF37]/25 p-4 shrink-0 sticky top-0 h-screen">
        <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#D4AF37]/20">
          <div className="w-11 h-11 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/50 flex items-center justify-center">
            <Crown className="w-6 h-6 text-[#F5D061]" />
          </div>
          <div>
            <h1 className="text-sm font-black text-[#F5D061] tracking-wide">HUMA KINGDOM</h1>
            <p className="text-[11px] text-zinc-400 font-semibold">Super Admin • Imran</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {sidebarNav.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] shadow-lg'
                    : 'text-zinc-300 hover:bg-[#16161C] hover:text-[#F5D061]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.count !== null && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${active ? 'bg-[#070709]/20 text-[#070709]' : 'bg-[#1A1A22] text-[#F5D061]'}`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Portal Switch Links */}
        <div className="pt-4 mt-4 border-t border-[#D4AF37]/20 space-y-2">
          <p className="text-[10px] font-extrabold text-zinc-500 uppercase tracking-wider px-1">Open Live Portals</p>
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#14141A] border border-[#D4AF37]/20 text-xs font-bold text-zinc-300 hover:text-[#F5D061]">
            <span>Customer App</span><ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a href="/partner" target="_blank" rel="noreferrer" className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#14141A] border border-[#D4AF37]/20 text-xs font-bold text-zinc-300 hover:text-[#F5D061]">
            <span>Vendor Portal</span><ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a href="/delivery" target="_blank" rel="noreferrer" className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#14141A] border border-[#D4AF37]/20 text-xs font-bold text-zinc-300 hover:text-[#F5D061]">
            <span>Delivery Portal</span><ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </aside>

      {/* ==================== MAIN CONTENT AREA ==================== */}
      <main className="flex-1 min-w-0 pb-24 lg:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#121216] border border-[#D4AF37]/30 rounded-2xl p-4 mb-5 shadow-xl">
            <div>
              <h2 className="text-lg font-black text-[#F5D061]">
                {sidebarNav.find((n) => n.id === activeTab)?.label || 'Admin Dashboard'}
              </h2>
              <p className="text-xs text-zinc-400">
                Full Super-Admin Access • Customer, Vendor, Delivery & Store Controls
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={syncWithBackend}
                className="flex items-center gap-1.5 bg-[#1A1A22] hover:bg-[#23232D] border border-[#D4AF37]/35 text-[#F5D061] text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
                Sync API
              </button>
              <div className="flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/40 px-3 py-2 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-emerald-400">Online</span>
              </div>
            </div>
          </div>

          {/* Live Backend Sync / Admin Login Banner */}
          <div className={`mb-5 rounded-2xl p-3.5 border flex flex-wrap items-center justify-between gap-3 ${isAdminAuthed ? 'bg-emerald-500/10 border-emerald-500/35' : 'bg-[#1A160B] border-[#D4AF37]/40'}`}>
            {isAdminAuthed ? (
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-extrabold text-emerald-400">
                  ✓ Connected as {authUser?.email} — Changes sync live to Mobile App!
                </span>
                <button onClick={() => dispatch(logout())} className="text-xs font-bold text-zinc-300 hover:text-white underline cursor-pointer">
                  Disconnect
                </button>
              </div>
            ) : (
              <form onSubmit={handleAdminAuth} className="flex flex-wrap items-center gap-2 w-full">
                <span className="text-xs font-extrabold text-[#F5D061] mr-2">
                  Live App Sync Login:
                </span>
                <input
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="Admin Email"
                  className="bg-[#121216] border border-[#D4AF37]/30 rounded-xl px-3 py-1.5 text-xs text-white outline-none"
                />
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Admin Password"
                  className="bg-[#121216] border border-[#D4AF37]/30 rounded-xl px-3 py-1.5 text-xs text-white outline-none"
                />
                <button type="submit" disabled={loggingIn} className="bg-[#F5D061] text-[#070709] text-xs font-black px-3.5 py-1.5 rounded-xl cursor-pointer">
                  {loggingIn ? 'Connecting...' : 'Connect Live Backend'}
                </button>
              </form>
            )}
          </div>

          {/* ==================== 1. OVERVIEW DASHBOARD ==================== */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Top KPI Dashboard Cards (Clickable to jump directly to any module) */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {[
                  { label: 'Users', val: 320 + users.length, icon: Users, tab: 'users', sub: 'Full Access' },
                  { label: 'Vendors', val: 72 + sellers.length, icon: Store, tab: 'sellers', sub: `${sellers.filter((s) => !s.approved).length} Pending` },
                  { label: 'Riders', val: riders.length, icon: Bike, tab: 'delivery', sub: `${riders.filter((r) => r.online).length} Online` },
                  { label: 'Foods', val: foods.length, icon: UtensilsCrossed, tab: 'foods', sub: `${categories.length} Categories` },
                  { label: 'Orders', val: orders.length, icon: ShoppingCart, tab: 'orders', sub: 'Live Queue' },
                  { label: 'Revenue', val: `₹${(850000 + totalRevenue).toLocaleString('en-IN')}`, icon: IndianRupee, tab: 'orders', sub: 'Total Sales' }
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <button
                      key={kpi.label}
                      onClick={() => setActiveTab(kpi.tab)}
                      className="bg-[#121216] hover:bg-[#19160E] border border-[#D4AF37]/30 rounded-2xl p-4 text-left transition shadow-lg cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className="w-5 h-5 text-[#F5D061]" />
                        <span className="text-[10px] font-bold text-[#D4AF37]">{kpi.sub}</span>
                      </div>
                      <p className="text-xl font-black text-white">{kpi.val}</p>
                      <p className="text-xs text-zinc-400 font-semibold mt-0.5">{kpi.label}</p>
                    </button>
                  );
                })}
              </div>

              {/* 3-Portal Command Center Cards (User, Vendor, Delivery) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#121216] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-[#F5D061] flex items-center gap-2"><Users className="w-4 h-4" /> User / Customer Access</span>
                    <button onClick={() => setActiveTab('users')} className="text-xs text-[#F5D061] font-bold cursor-pointer">Open →</button>
                  </div>
                  <p className="text-xs text-zinc-400">Manage accounts, roles, wallet credits, block/unblock & orders.</p>
                  <div className="flex gap-2">
                    <button onClick={() => { setActiveTab('users'); openAddUser(); }} className="flex-1 bg-[#1A1A22] border border-[#D4AF37]/30 text-xs font-bold text-[#F5D061] py-2 rounded-xl cursor-pointer">+ Add User</button>
                    <button onClick={() => setActiveTab('coupons')} className="flex-1 bg-[#1A1A22] border border-[#D4AF37]/30 text-xs font-bold text-white py-2 rounded-xl cursor-pointer">Coupons ({coupons.length})</button>
                  </div>
                </div>

                <div className="bg-[#121216] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-[#F5D061] flex items-center gap-2"><Store className="w-4 h-4" /> Vendor / Seller Access</span>
                    <button onClick={() => setActiveTab('sellers')} className="text-xs text-[#F5D061] font-bold cursor-pointer">Open →</button>
                  </div>
                  <p className="text-xs text-zinc-400">Approve KYC, add/edit stores, manage foods & settle payouts.</p>
                  <div className="flex gap-2">
                    <button onClick={() => { setActiveTab('sellers'); openAddSeller(); }} className="flex-1 bg-[#1A1A22] border border-[#D4AF37]/30 text-xs font-bold text-[#F5D061] py-2 rounded-xl cursor-pointer">+ Add Vendor</button>
                    <button onClick={() => { setActiveTab('foods'); openAddFood(); }} className="flex-1 bg-[#1A1A22] border border-[#D4AF37]/30 text-xs font-bold text-white py-2 rounded-xl cursor-pointer">+ Add Food</button>
                  </div>
                </div>

                <div className="bg-[#121216] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-[#F5D061] flex items-center gap-2"><Bike className="w-4 h-4" /> Delivery Fleet Access</span>
                    <button onClick={() => setActiveTab('delivery')} className="text-xs text-[#F5D061] font-bold cursor-pointer">Open →</button>
                  </div>
                  <p className="text-xs text-zinc-400">Approve rider KYC, toggle duty, assign orders & pay earnings.</p>
                  <div className="flex gap-2">
                    <button onClick={() => { setActiveTab('delivery'); openAddRider(); }} className="flex-1 bg-[#1A1A22] border border-[#D4AF37]/30 text-xs font-bold text-[#F5D061] py-2 rounded-xl cursor-pointer">+ Add Rider</button>
                    <button onClick={() => setActiveTab('orders')} className="flex-1 bg-[#1A1A22] border border-[#D4AF37]/30 text-xs font-bold text-white py-2 rounded-xl cursor-pointer">Assign Orders</button>
                  </div>
                </div>
              </div>

              {/* Pending Approvals & Recent Orders */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-black text-[#F5D061]">Pending Vendor & Rider Approvals</h3>
                    <button onClick={() => setActiveTab('sellers')} className="text-xs text-zinc-400 hover:text-[#F5D061] cursor-pointer">View All →</button>
                  </div>
                  <div className="space-y-2.5">
                    {users.filter((u) => (u.role === 'partner' || u.role === 'delivery') && u.kyc?.status !== 'approved').map((u) => (
                      <div
                        key={u._id}
                        onClick={() => setKycModalTarget({ type: u.role === 'partner' ? 'vendor' : 'delivery', item: u })}
                        className="flex items-center justify-between bg-[#18181F] border border-[#D4AF37]/25 hover:border-[#F5D061] rounded-xl p-3 cursor-pointer transition"
                      >
                        <div>
                          <p className="text-sm font-extrabold text-white">
                            {u.name}{' '}
                            <span className={`text-[10px] ${u.role === 'partner' ? 'text-amber-300' : 'text-sky-300'}`}>
                              ({u.role === 'partner' ? 'Vendor' : 'Delivery Rider'})
                            </span>
                          </p>
                          <p className="text-xs text-zinc-400">
                            {u.email} {u.phone ? `• ${u.phone}` : ''} • KYC: {u.kyc?.status || 'pending'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setKycModalTarget({ type: u.role === 'partner' ? 'vendor' : 'delivery', item: u });
                          }}
                          className="bg-[#D4AF37] hover:bg-[#F5D061] text-[#070709] text-xs font-black px-3.5 py-1.5 rounded-lg cursor-pointer"
                        >
                          View Documents →
                        </button>
                      </div>
                    ))}
                    {users.filter((u) => (u.role === 'partner' || u.role === 'delivery') && u.kyc?.status !== 'approved').length === 0 && (
                      <p className="text-xs text-zinc-400 py-4 text-center">All vendors & riders verified!</p>
                    )}
                  </div>
                </div>

                <div className="bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-black text-[#F5D061]">Live Orders Snapshot</h3>
                    <button onClick={() => setActiveTab('orders')} className="text-xs text-zinc-400 hover:text-[#F5D061] cursor-pointer">Manage →</button>
                  </div>
                  <div className="space-y-2.5">
                    {orders.slice(0, 3).map((ord) => (
                      <div key={ord._id} className="flex items-center justify-between bg-[#18181F] border border-[#D4AF37]/20 rounded-xl p-3">
                        <div>
                          <p className="text-sm font-extrabold text-white">#{String(ord._id).slice(-6).toUpperCase()} • ₹{ord.totalAmount}</p>
                          <p className="text-xs text-zinc-400">{ord.customerName} → {ord.restaurantName}</p>
                        </div>
                        <span className="text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-[#D4AF37]/20 text-[#F5D061]">
                          {(ord.status || 'confirmed').replace(/_/g, ' ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. FOODS & MENU TAB ==================== */}
          {activeTab === 'foods' && (
            <div className="space-y-5">
              {/* Dashboard Filter Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'all', label: 'All Products', count: foods.length },
                  { id: 'veg', label: 'Pure Veg', count: foods.filter((f) => f.isVeg !== false).length },
                  { id: 'nonveg', label: 'Non-Veg', count: foods.filter((f) => f.isVeg === false).length },
                  { id: 'out', label: 'Out of Stock', count: foods.filter((f) => f.available === false).length }
                ].map((card) => (
                  <button
                    key={card.id}
                    onClick={() => setFoodVegFilter(card.id)}
                    className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                      foodVegFilter === card.id
                        ? 'bg-[#1C180D] border-[#F5D061] shadow-lg'
                        : 'bg-[#121216] border-[#D4AF37]/20 hover:border-[#D4AF37]/45'
                    }`}
                  >
                    <p className="text-xl font-black text-[#F5D061]">{card.count}</p>
                    <p className="text-xs font-bold text-zinc-300">{card.label}</p>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4">
                <div className="flex items-center gap-2 bg-[#1A1A22] border border-[#D4AF37]/25 rounded-xl px-3 py-2 flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#F5D061]" />
                  <input value={foodSearch} onChange={(e) => setFoodSearch(e.target.value)} placeholder="Search food, dry fruits, vendor..." className="bg-transparent text-sm text-white outline-none w-full" />
                </div>
                <select value={foodCatFilter} onChange={(e) => setFoodCatFilter(e.target.value)} className="bg-[#1A1A22] border border-[#D4AF37]/30 text-[#F5D061] text-xs font-bold rounded-xl px-3 py-2.5 outline-none">
                  <option value="All">All Categories</option>
                  {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
                <select value={foodRestFilter} onChange={(e) => setFoodRestFilter(e.target.value)} className="bg-[#1A1A22] border border-[#D4AF37]/30 text-[#F5D061] text-xs font-bold rounded-xl px-3 py-2.5 outline-none max-w-[190px]">
                  <option value="All">All Restaurants</option>
                  {sellers.map((s) => <option key={s._id || s.id} value={s._id || s.name}>{s.name}</option>)}
                </select>
                <button onClick={openAddFood} className="flex items-center gap-2 bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Food / Product
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredFoods.map((item) => (
                  <div key={item._id || item.id} className="bg-[#121216] border border-[#D4AF37]/25 rounded-2xl overflow-hidden shadow-lg flex flex-col">
                    <div className="relative h-40 bg-[#1A1A22]">
                      <img src={item.image || 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400'} alt={item.name} className="w-full h-full object-cover" />
                      <span className={`absolute top-2.5 left-2.5 text-[10px] font-black px-2.5 py-1 rounded-full ${item.isVeg !== false ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}`}>
                        {item.isVeg !== false ? 'VEG' : 'NON-VEG'}
                      </span>
                      <button onClick={() => toggleFoodAvailability(item)} className={`absolute top-2.5 right-2.5 text-[10px] font-black px-2.5 py-1 rounded-full cursor-pointer ${item.available !== false ? 'bg-[#F5D061] text-[#070709]' : 'bg-zinc-700 text-zinc-300'}`}>
                        {item.available !== false ? 'IN STOCK' : 'OUT OF STOCK'}
                      </button>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-[#D4AF37]">{item.category} • {item.vendor || 'Huma Store'}</span>
                        <h3 className="text-sm font-extrabold text-white mt-0.5">{item.name}</h3>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{item.description}</p>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#D4AF37]/15">
                        <span className="text-lg font-black text-[#F5D061]">₹{item.price}</span>
                        <div className="flex items-center gap-2">
                          <button onClick={() => openEditFood(item)} className="p-2 rounded-xl bg-[#1A1A22] border border-[#D4AF37]/30 text-[#F5D061] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                          <button onClick={() => deleteFood(item)} className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 3. CATEGORIES TAB ==================== */}
          {activeTab === 'categories' && (
            <div className="space-y-5">
              {/* Dashboard Filter Cards for Categories */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'all', label: 'All Categories', count: categories.length },
                  { id: 'active', label: 'Active', count: categories.filter((c) => c.active !== false).length },
                  { id: 'inactive', label: 'Inactive', count: categories.filter((c) => c.active === false).length }
                ].map((card) => (
                  <button key={card.id} onClick={() => setCatStatusFilter(card.id)} className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${catStatusFilter === card.id ? 'bg-[#1C180D] border-[#F5D061]' : 'bg-[#121216] border-[#D4AF37]/20'}`}>
                    <p className="text-xl font-black text-[#F5D061]">{card.count}</p>
                    <p className="text-xs font-bold text-zinc-300">{card.label}</p>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4">
                <div>
                  <h3 className="text-base font-black text-[#F5D061]">Categories Manager ({categories.length})</h3>
                  <p className="text-xs text-zinc-400">Add, edit, delete or toggle Active / Inactive for any category</p>
                </div>
                <button onClick={openAddCat} className="flex items-center gap-2 bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Category
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCategories.map((cat) => {
                  const isActive = cat.active !== false;
                  return (
                    <div key={cat.id} className={`bg-[#121216] border rounded-2xl p-4 flex items-center gap-4 ${isActive ? 'border-[#D4AF37]/25' : 'border-rose-500/35 opacity-80'}`}>
                      <img src={cat.image || 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=240'} alt={cat.name} className="w-16 h-16 rounded-2xl object-cover border border-[#D4AF37]/40 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-extrabold text-white truncate">{cat.name}</h4>
                          <button
                            onClick={() => toggleCategoryActive(cat)}
                            className={`text-[10px] font-black px-2.5 py-0.5 rounded-full cursor-pointer ${isActive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/35' : 'bg-rose-500/20 text-rose-400 border border-rose-500/35'}`}
                          >
                            {isActive ? 'Active' : 'Inactive'}
                          </button>
                        </div>
                        <p className="text-[11px] text-zinc-400 truncate mt-0.5">{cat.description}</p>
                        <div className="flex items-center justify-between mt-2.5">
                          <span className="text-[11px] font-bold text-[#F5D061]">{foods.filter((f) => (f.category || '').toLowerCase() === cat.name.toLowerCase()).length} items</span>
                          <div className="flex gap-1.5">
                            <button onClick={() => toggleCategoryActive(cat)} className="text-[10px] font-bold px-2 py-1 rounded-lg bg-[#1A1A22] border border-[#D4AF37]/30 text-zinc-200 cursor-pointer">
                              {isActive ? 'Deactivate' : 'Activate'}
                            </button>
                            <button onClick={() => openEditCat(cat)} className="p-1.5 rounded-lg bg-[#1A1A22] border border-[#D4AF37]/30 text-[#F5D061] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                            <button onClick={() => deleteCategory(cat)} className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================== 4. VENDORS / SELLERS TAB (FULL ACCESS) ==================== */}
          {activeTab === 'sellers' && (
            <div className="space-y-5">
              {/* Dashboard Filter Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'all', label: 'All Vendors', count: sellers.length },
                  { id: 'verified', label: 'Verified Active', count: sellers.filter((s) => s.approved && s.active !== false).length },
                  { id: 'pending', label: 'Pending KYC', count: sellers.filter((s) => !s.approved).length },
                  { id: 'suspended', label: 'Suspended', count: sellers.filter((s) => s.active === false).length }
                ].map((card) => (
                  <button key={card.id} onClick={() => setSellerFilter(card.id)} className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${sellerFilter === card.id ? 'bg-[#1C180D] border-[#F5D061]' : 'bg-[#121216] border-[#D4AF37]/20'}`}>
                    <p className="text-xl font-black text-[#F5D061]">{card.count}</p>
                    <p className="text-xs font-bold text-zinc-300">{card.label}</p>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4">
                <span className="text-sm font-black text-[#F5D061]">Vendor Full Control (KYC, Commission, Payouts)</span>
                <button onClick={openAddSeller} className="flex items-center gap-2 bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-xs px-4 py-2 rounded-xl cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Vendor
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredSellers.map((s) => (
                  <div key={s._id || s.id} className="bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-extrabold text-white">{s.name}</h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${s.approved ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-300'}`}>
                            {s.approved ? 'Verified' : 'Pending'}
                          </span>
                          {s.active === false && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400">Suspended</span>}
                        </div>
                        <p className="text-xs text-zinc-400 mt-1">{s.city} • {s.category} • Commission: {s.commission || 10}%</p>
                        <p className="text-xs font-bold text-[#F5D061] mt-1">Payable Balance: ₹{s.balance || 0}</p>
                      </div>
                      <button onClick={() => openEditSeller(s)} className="p-2 rounded-xl bg-[#1A1A22] border border-[#D4AF37]/30 text-[#F5D061] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-[#D4AF37]/15">
                      <button onClick={() => setKycModalTarget({ type: 'vendor', item: s })} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-500/15 text-[#F5D061] border border-[#D4AF37]/35 cursor-pointer">
                        View KYC Docs
                      </button>
                      <button onClick={() => toggleSellerApproval(s)} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/35 cursor-pointer">
                        {s.approved ? 'Revoke KYC' : 'Approve KYC'}
                      </button>
                      <button onClick={() => toggleSellerActive(s)} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-300 border border-rose-500/35 cursor-pointer">
                        {s.active === false ? 'Activate' : 'Suspend'}
                      </button>
                      <button onClick={() => settleSellerPayout(s)} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#F5D061] text-[#070709] cursor-pointer">
                        Settle Payout
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 5. DELIVERY FLEET TAB (FULL ACCESS) ==================== */}
          {activeTab === 'delivery' && (
            <div className="space-y-5">
              {/* Dashboard Filter Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'all', label: 'All Riders', count: riders.length },
                  { id: 'online', label: 'Online Now', count: riders.filter((r) => r.online).length },
                  { id: 'kyc_pending', label: 'KYC Pending', count: riders.filter((r) => !r.kycApproved).length },
                  { id: 'busy', label: 'On Delivery', count: riders.filter((r) => !!r.activeOrder).length }
                ].map((card) => (
                  <button key={card.id} onClick={() => setRiderFilter(card.id)} className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${riderFilter === card.id ? 'bg-[#1C180D] border-[#F5D061]' : 'bg-[#121216] border-[#D4AF37]/20'}`}>
                    <p className="text-xl font-black text-[#F5D061]">{card.count}</p>
                    <p className="text-xs font-bold text-zinc-300">{card.label}</p>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4">
                <span className="text-sm font-black text-[#F5D061]">Delivery Fleet Control (KYC, Duty, Payouts)</span>
                <button onClick={openAddRider} className="flex items-center gap-2 bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-xs px-4 py-2 rounded-xl cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Rider
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredRiders.map((r) => (
                  <div key={r._id} className="bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-extrabold text-white">{r.name}</h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.online ? 'bg-emerald-500/20 text-emerald-400' : 'bg-zinc-700 text-zinc-300'}`}>
                            {r.online ? 'Online' : 'Offline'}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.kycApproved ? 'bg-sky-500/20 text-sky-300' : 'bg-amber-500/20 text-amber-300'}`}>
                            {r.kycApproved ? 'KYC Verified' : 'KYC Pending'}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-1">{r.phone} • {r.vehicle} • {r.city}</p>
                        <p className="text-xs font-bold text-[#F5D061] mt-1">Unpaid Earnings: ₹{r.earnings || 0}</p>
                      </div>
                      <button onClick={() => openEditRider(r)} className="p-2 rounded-xl bg-[#1A1A22] border border-[#D4AF37]/30 text-[#F5D061] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-[#D4AF37]/15">
                      <button onClick={() => setKycModalTarget({ type: 'delivery', item: r })} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-500/15 text-[#F5D061] border border-[#D4AF37]/35 cursor-pointer">
                        View KYC Docs
                      </button>
                      <button onClick={() => toggleRiderKyc(r)} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-500/35 cursor-pointer">
                        {r.kycApproved ? 'Revoke KYC' : 'Approve KYC'}
                      </button>
                      <button onClick={() => toggleRiderOnline(r)} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#1A1A22] text-white border border-[#D4AF37]/30 cursor-pointer">
                        {r.online ? 'Set Offline' : 'Set Online'}
                      </button>
                      <button onClick={() => toggleRiderActive(r)} className={`text-xs font-bold px-3 py-1.5 rounded-xl border cursor-pointer ${r.active === false ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35' : 'bg-rose-500/15 text-rose-300 border-rose-500/35'}`}>
                        {r.active === false ? 'Activate' : 'Deactivate'}
                      </button>
                      <button onClick={() => payoutRider(r)} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-[#F5D061] text-[#070709] cursor-pointer">
                        Pay Earnings
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 6. ORDERS CONTROL TAB ==================== */}
          {activeTab === 'orders' && (
            <div className="space-y-5">
              {/* Dashboard Status Filter Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { id: 'all', label: 'All Orders', count: orders.length },
                  { id: 'accepted', label: 'Accepted', count: orders.filter((o) => ['placed', 'accepted', 'confirmed'].includes((o.status || '').toLowerCase())).length },
                  { id: 'packed', label: 'Packed', count: orders.filter((o) => ['packed', 'preparing', 'ready'].includes((o.status || '').toLowerCase())).length },
                  { id: 'picked_up', label: 'Picked Up', count: orders.filter((o) => ['picked_up', 'out_for_delivery'].includes((o.status || '').toLowerCase())).length },
                  { id: 'delivered', label: 'Delivered', count: orders.filter((o) => (o.status || '').toLowerCase() === 'delivered').length },
                  { id: 'cancelled', label: 'Cancelled', count: orders.filter((o) => (o.status || '').toLowerCase() === 'cancelled').length }
                ].map((card) => (
                  <button key={card.id} onClick={() => setOrderStatusFilter(card.id)} className={`rounded-2xl p-3 text-left border transition cursor-pointer ${orderStatusFilter === card.id ? 'bg-[#1C180D] border-[#F5D061]' : 'bg-[#121216] border-[#D4AF37]/20'}`}>
                    <p className="text-lg font-black text-[#F5D061]">{card.count}</p>
                    <p className="text-[11px] font-bold text-zinc-300">{card.label}</p>
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredOrders.map((ord) => {
                  const amount = ord.billDetails?.grandTotal ?? ord.totalAmount ?? 0;
                  const custName = ord.user?.name || ord.customerName || 'Customer';
                  const restName = ord.restaurant?.name || ord.restaurantName || 'Huma Store';
                  const assignedRider = ord.deliveryPartner?.name || ord.riderName || '';
                  return (
                  <div key={ord._id || ord.id} className="bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-black text-[#F5D061]">Order #{String(ord._id || ord.id).slice(-6).toUpperCase()} • ₹{amount}</p>
                      <p className="text-xs text-zinc-300 mt-0.5">{custName} → {restName}</p>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        {ord.items?.length || 0} item(s) • {(ord.paymentMethod || 'COD').toUpperCase()}
                        {ord.createdAt ? ` • ${new Date(ord.createdAt).toLocaleString()}` : ''}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(ord)}
                        className="bg-[#1A1A22] hover:bg-[#23232E] border border-[#D4AF37]/40 text-[#F5D061] text-xs font-bold rounded-xl px-3 py-2 cursor-pointer transition"
                      >
                        View
                      </button>
                      <select
                        value={assignedRider}
                        onChange={(e) => assignRiderToOrder(ord, e.target.value)}
                        className="bg-[#1A1A22] border border-[#D4AF37]/30 text-white text-xs font-bold rounded-xl px-3 py-2 outline-none"
                      >
                        <option value="">Assign Rider...</option>
                        {riders.map((r) => <option key={r._id} value={r.name}>{r.name}</option>)}
                      </select>
                      <select
                        value={(ord.status || 'placed').toLowerCase()}
                        onChange={(e) => updateOrderStatus(ord, e.target.value)}
                        className="bg-[#1A1A22] border border-[#D4AF37]/40 text-[#F5D061] text-xs font-bold rounded-xl px-3 py-2 outline-none"
                      >
                        <option value="placed">Placed</option>
                        <option value="accepted">Accepted</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="packed">Packed (Ready for Rider)</option>
                        <option value="preparing">Preparing</option>
                        <option value="picked_up">Picked Up</option>
                        <option value="out_for_delivery">Out for Delivery</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==================== 7. USERS FULL ACCESS TAB ==================== */}
          {activeTab === 'users' && (
            <div className="space-y-5">
              {/* Dashboard Role Filter Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { id: 'all', label: 'All Accounts', count: users.length },
                  { id: 'user', label: 'Customers', count: users.filter((u) => (u.role || 'user') === 'user').length },
                  { id: 'partner', label: 'Vendors', count: users.filter((u) => u.role === 'partner').length },
                  { id: 'delivery', label: 'Riders', count: users.filter((u) => u.role === 'delivery').length },
                  { id: 'admin', label: 'Admins', count: users.filter((u) => u.role === 'admin').length },
                  { id: 'blocked', label: 'Blocked', count: users.filter((u) => u.blocked).length }
                ].map((card) => (
                  <button key={card.id} onClick={() => setUserRoleFilter(card.id)} className={`rounded-2xl p-3 text-left border transition cursor-pointer ${userRoleFilter === card.id ? 'bg-[#1C180D] border-[#F5D061]' : 'bg-[#121216] border-[#D4AF37]/20'}`}>
                    <p className="text-lg font-black text-[#F5D061]">{card.count}</p>
                    <p className="text-[11px] font-bold text-zinc-300">{card.label}</p>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4">
                <div className="flex items-center gap-2 bg-[#1A1A22] border border-[#D4AF37]/25 rounded-xl px-3 py-2 flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#F5D061]" />
                  <input value={userSearch} onChange={(e) => setUserSearch(e.target.value)} placeholder="Search by name, email or phone..." className="bg-transparent text-sm text-white outline-none w-full" />
                </div>
                <button onClick={openAddUser} className="flex items-center gap-2 bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer">
                  <Plus className="w-4 h-4" /> Add User
                </button>
              </div>

              <div className="space-y-3">
                {filteredUsers.map((u) => (
                  <div key={u._id || u.id} className="bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                      <div
                        onClick={() => setKycModalTarget({ type: u.role === 'partner' ? 'vendor' : u.role === 'delivery' ? 'delivery' : 'user', item: u })}
                        className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition"
                      >
                        {(u.avatar || u.profileImage) ? (
                          <img
                            src={u.avatar || u.profileImage}
                            alt={u.name}
                            className="w-11 h-11 rounded-full object-cover border-2 border-[#F5D061]"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center font-black text-sm text-[#F5D061]">
                            {(u.name || 'U').charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-white underline decoration-[#D4AF37]/40">{u.name}</span>
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#F5D061]">{u.role}</span>
                            {u.kyc?.status && (
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${u.kyc.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : u.kyc.status === 'rejected' ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-300'}`}>
                                KYC: {u.kyc.status}
                              </span>
                            )}
                            {u.blocked && <span className="text-[10px] font-bold bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full">Blocked</span>}
                          </div>
                          <p className="text-xs text-zinc-400 mt-0.5">{u.email} • {u.phone || 'No phone'} • Wallet: <span className="text-[#F5D061] font-bold">₹{u.wallet || 0}</span></p>
                        </div>
                      </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button onClick={() => setKycModalTarget({ type: u.role === 'partner' ? 'vendor' : u.role === 'delivery' ? 'delivery' : 'user', item: u })} className="text-xs font-bold px-2.5 py-1.5 rounded-xl bg-amber-500/15 border border-[#D4AF37]/35 text-[#F5D061] cursor-pointer">Profile & Docs</button>
                      <button onClick={() => addWalletToUser(u, 100)} className="text-xs font-bold px-2.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 cursor-pointer">+₹100 Wallet</button>
                      <button onClick={() => openEditUser(u)} className="p-2 rounded-xl bg-[#1A1A22] border border-[#D4AF37]/30 text-[#F5D061] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={() => toggleUserBlock(u)} className={`text-xs font-bold px-3 py-1.5 rounded-xl border cursor-pointer ${u.blocked ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400' : 'bg-amber-500/15 border-amber-500/35 text-amber-300'}`}>{u.blocked ? 'Activate' : 'Deactivate'}</button>
                      <button onClick={() => deleteUser(u)} className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== 8. COUPONS & DEALS TAB ==================== */}
          {activeTab === 'coupons' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between bg-[#121216] border border-[#D4AF37]/25 rounded-2xl p-4">
                <div>
                  <h3 className="text-base font-black text-[#F5D061]">Coupons & Royal Deals ({coupons.length})</h3>
                  <p className="text-xs text-zinc-400">Create promo codes & cashback offers</p>
                </div>
                <button onClick={() => { setEditingCoupon(null); setCouponForm({ code: '', discount: '', minOrder: '199', active: true }); setCouponModalOpen(true); }} className="flex items-center gap-2 bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Coupon
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {coupons.map((c) => (
                  <div key={c._id} className="bg-[#16130B] border border-dashed border-[#D4AF37]/50 rounded-2xl p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-black text-[#F5D061] tracking-wider">{c.code}</span>
                      <Ticket className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <p className="text-sm font-bold text-white mt-1">{c.discount}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">Min order: ₹{c.minOrder}</p>
                    <div className="flex justify-end gap-2 mt-3">
                      <button onClick={() => { setEditingCoupon(c); setCouponForm({ code: c.code, discount: c.discount, minOrder: String(c.minOrder), active: c.active }); setCouponModalOpen(true); }} className="p-1.5 rounded-lg bg-[#1A1A22] border border-[#D4AF37]/30 text-[#F5D061] cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={() => { setCoupons((prev) => prev.filter((x) => x._id !== c._id)); notify(`Deleted ${c.code}`); }} className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ==================== MODALS ==================== */}
      {foodModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form onSubmit={saveFood} className="bg-[#121216] border border-[#D4AF37]/45 rounded-3xl w-full max-w-md p-6 space-y-3.5">
            <div className="flex items-center justify-between"><h3 className="text-lg font-black text-[#F5D061]">{editingFood ? 'Edit Food / Product' : 'Add Food / Product'}</h3><button type="button" onClick={() => setFoodModalOpen(false)} className="text-zinc-400"><X className="w-5 h-5" /></button></div>
            <input value={foodForm.name} onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })} placeholder="Product Name *" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" required />
            <div className="grid grid-cols-2 gap-3">
              <select value={foodForm.category} onChange={(e) => setFoodForm({ ...foodForm, category: e.target.value })} className="bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3 py-2.5 text-sm text-white outline-none">
                {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <input type="number" value={foodForm.price} onChange={(e) => setFoodForm({ ...foodForm, price: e.target.value })} placeholder="Price (₹) *" className="bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" required />
            </div>
            <select value={foodForm.vendor} onChange={(e) => setFoodForm({ ...foodForm, vendor: e.target.value })} className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3 py-2.5 text-sm text-white outline-none">
              {sellers.map((s) => <option key={s._id} value={s.name}>{s.name}</option>)}
            </select>
            <input value={foodForm.image} onChange={(e) => setFoodForm({ ...foodForm, image: e.target.value })} placeholder="Image URL" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <textarea value={foodForm.description} onChange={(e) => setFoodForm({ ...foodForm, description: e.target.value })} placeholder="Description" rows={2} className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <div className="flex justify-between text-xs font-bold">
              <label className="flex items-center gap-2"><input type="checkbox" checked={foodForm.isVeg} onChange={(e) => setFoodForm({ ...foodForm, isVeg: e.target.checked })} /> Pure Veg</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={foodForm.available} onChange={(e) => setFoodForm({ ...foodForm, available: e.target.checked })} /> In Stock</label>
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-sm py-3 rounded-xl cursor-pointer">{editingFood ? 'Save Changes' : 'Add Product'}</button>
          </form>
        </div>
      )}

      {catModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form onSubmit={saveCategory} className="bg-[#121216] border border-[#D4AF37]/45 rounded-3xl w-full max-w-md p-6 space-y-3.5">
            <div className="flex items-center justify-between"><h3 className="text-lg font-black text-[#F5D061]">{editingCat ? 'Edit Category' : 'Add Category'}</h3><button type="button" onClick={() => setCatModalOpen(false)} className="text-zinc-400"><X className="w-5 h-5" /></button></div>
            <input value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} placeholder="Category Name *" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" required />
            <input value={catForm.image} onChange={(e) => setCatForm({ ...catForm, image: e.target.value })} placeholder="Image URL" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <input value={catForm.description} onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} placeholder="Short Description" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <button type="submit" className="w-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-sm py-3 rounded-xl cursor-pointer">{editingCat ? 'Save Category' : 'Create Category'}</button>
          </form>
        </div>
      )}

      {sellerModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form onSubmit={saveSeller} className="bg-[#121216] border border-[#D4AF37]/45 rounded-3xl w-full max-w-md p-6 space-y-3.5">
            <div className="flex items-center justify-between"><h3 className="text-lg font-black text-[#F5D061]">{editingSeller ? 'Edit Vendor' : 'Add Vendor'}</h3><button type="button" onClick={() => setSellerModalOpen(false)} className="text-zinc-400"><X className="w-5 h-5" /></button></div>
            <input value={sellerForm.name} onChange={(e) => setSellerForm({ ...sellerForm, name: e.target.value })} placeholder="Vendor / Shop Name *" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" required />
            <input value={sellerForm.city} onChange={(e) => setSellerForm({ ...sellerForm, city: e.target.value })} placeholder="City" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <div className="grid grid-cols-2 gap-3">
              <input value={sellerForm.category} onChange={(e) => setSellerForm({ ...sellerForm, category: e.target.value })} placeholder="Category" className="bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
              <input type="number" value={sellerForm.commission} onChange={(e) => setSellerForm({ ...sellerForm, commission: e.target.value })} placeholder="Commission %" className="bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            </div>
            <button type="submit" className="w-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-sm py-3 rounded-xl cursor-pointer">{editingSeller ? 'Save Vendor' : 'Add Vendor'}</button>
          </form>
        </div>
      )}

      {riderModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form onSubmit={saveRider} className="bg-[#121216] border border-[#D4AF37]/45 rounded-3xl w-full max-w-md p-6 space-y-3.5">
            <div className="flex items-center justify-between"><h3 className="text-lg font-black text-[#F5D061]">{editingRider ? 'Edit Delivery Rider' : 'Add Delivery Rider'}</h3><button type="button" onClick={() => setRiderModalOpen(false)} className="text-zinc-400"><X className="w-5 h-5" /></button></div>
            <input value={riderForm.name} onChange={(e) => setRiderForm({ ...riderForm, name: e.target.value })} placeholder="Rider Name *" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" required />
            <input value={riderForm.phone} onChange={(e) => setRiderForm({ ...riderForm, phone: e.target.value })} placeholder="Phone Number" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <input value={riderForm.vehicle} onChange={(e) => setRiderForm({ ...riderForm, vehicle: e.target.value })} placeholder="Vehicle (e.g. Bike • MP09AB1234)" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <input value={riderForm.city} onChange={(e) => setRiderForm({ ...riderForm, city: e.target.value })} placeholder="City" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <button type="submit" className="w-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-sm py-3 rounded-xl cursor-pointer">{editingRider ? 'Save Rider' : 'Add Rider'}</button>
          </form>
        </div>
      )}

      {userModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form onSubmit={saveUser} className="bg-[#121216] border border-[#D4AF37]/45 rounded-3xl w-full max-w-md p-6 space-y-3.5">
            <div className="flex items-center justify-between"><h3 className="text-lg font-black text-[#F5D061]">{editingUser ? 'Edit User' : 'Add User'}</h3><button type="button" onClick={() => setUserModalOpen(false)} className="text-zinc-400"><X className="w-5 h-5" /></button></div>
            <input value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} placeholder="Full Name *" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" required />
            <input value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} placeholder="Email *" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" required />
            <div className="grid grid-cols-2 gap-3">
              <input value={userForm.phone} onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })} placeholder="Phone" className="bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
              <input type="number" value={userForm.wallet} onChange={(e) => setUserForm({ ...userForm, wallet: e.target.value })} placeholder="Wallet ₹" className="bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            </div>
            <select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })} className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3 py-2.5 text-sm text-white outline-none">
              <option value="user">Customer</option>
              <option value="partner">Vendor / Seller</option>
              <option value="delivery">Delivery Rider</option>
              <option value="admin">Admin</option>
            </select>
            <button type="submit" className="w-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-sm py-3 rounded-xl cursor-pointer">{editingUser ? 'Save User' : 'Create User'}</button>
          </form>
        </div>
      )}

      {couponModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form onSubmit={saveCoupon} className="bg-[#121216] border border-[#D4AF37]/45 rounded-3xl w-full max-w-md p-6 space-y-3.5">
            <div className="flex items-center justify-between"><h3 className="text-lg font-black text-[#F5D061]">{editingCoupon ? 'Edit Coupon' : 'Create Coupon'}</h3><button type="button" onClick={() => setCouponModalOpen(false)} className="text-zinc-400"><X className="w-5 h-5" /></button></div>
            <input value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })} placeholder="Code (e.g. ROYAL50) *" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none uppercase" required />
            <input value={couponForm.discount} onChange={(e) => setCouponForm({ ...couponForm, discount: e.target.value })} placeholder="Discount (e.g. 50% OFF) *" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" required />
            <input type="number" value={couponForm.minOrder} onChange={(e) => setCouponForm({ ...couponForm, minOrder: e.target.value })} placeholder="Min Order (₹)" className="w-full bg-[#1A1A22] border border-[#D4AF37]/30 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
            <button type="submit" className="w-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#070709] font-black text-sm py-3 rounded-xl cursor-pointer">{editingCoupon ? 'Save Coupon' : 'Create Coupon'}</button>
          </form>
        </div>
      )}

      {kycModalTarget && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121216] border border-[#D4AF37]/50 rounded-3xl w-full max-w-2xl p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center font-black text-lg text-[#F5D061]">
                  {(kycModalTarget.item?.name || 'H').charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-lg font-black text-[#D4AF37]">
                    {kycModalTarget.item?.name || 'Partner Profile'}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {kycModalTarget.item?.email || kycModalTarget.item?.city || 'Verified Account'} • {kycModalTarget.item?.phone || 'Phone N/A'} • Role: <span className="text-[#F5D061] uppercase font-bold">{kycModalTarget.type}</span>
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => setKycModalTarget(null)} className="p-2 rounded-xl bg-[#1A1A22] text-zinc-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>

            <p className="text-xs font-bold text-zinc-300">Verify each document 1-by-1. Rejected documents will prompt the partner to re-upload in their app:</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { key: 'aadhaar', label: '1. Aadhaar Card', url: kycModalTarget.item?.kyc?.docs?.aadhaar?.url || kycModalTarget.item?.kyc?.aadhar },
                { key: 'licence', label: kycModalTarget.type === 'vendor' ? '2. Restaurant Licence' : '2. Driving Licence', url: kycModalTarget.item?.kyc?.docs?.licence?.url || kycModalTarget.item?.kyc?.license },
                { key: 'passbook', label: '3. Bank Passbook', url: kycModalTarget.item?.kyc?.docs?.passbook?.url || kycModalTarget.item?.kyc?.pan },
                { key: 'selfie', label: '4. Live Selfie Proof', url: kycModalTarget.item?.kyc?.docs?.selfie?.url || kycModalTarget.item?.kyc?.selfieVideo }
              ].map((doc) => {
                const docState = kycModalTarget.item?.kyc?.docs?.[doc.key]?.status || (kycModalTarget.item?.kyc?.status === 'approved' ? 'verified' : 'pending');
                const handleSingleDoc = async (nextStatus) => {
                  const reason = nextStatus === 'rejected' ? 'Please re-upload a clear photo' : '';
                  const targetId = kycModalTarget.item?._id;
                  if (targetId && !String(targetId).startsWith('s_') && !String(targetId).startsWith('d_') && !String(targetId).startsWith('u_')) {
                    try {
                      await API.put(`/admin/users/${targetId}/kyc-doc`, { docKey: doc.key, status: nextStatus, reason });
                    } catch (e) {}
                  }
                  setKycModalTarget((prev) => ({
                    ...prev,
                    item: {
                      ...prev.item,
                      kyc: {
                        ...(prev.item?.kyc || {}),
                        docs: {
                          ...(prev.item?.kyc?.docs || {}),
                          [doc.key]: { ...(prev.item?.kyc?.docs?.[doc.key] || {}), status: nextStatus, reason }
                        }
                      }
                    }
                  }));
                  notify(`${doc.label} marked ${nextStatus.toUpperCase()}!`);
                };

                return (
                  <div key={doc.key} className="bg-[#181820] border border-[#D4AF37]/25 rounded-2xl p-4 space-y-3 shadow-lg">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-extrabold text-white">{doc.label}</p>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                        docState === 'verified' ? 'bg-emerald-500/20 text-emerald-400' :
                        docState === 'rejected' ? 'bg-rose-500/20 text-rose-400' :
                        'bg-amber-500/20 text-amber-300'
                      }`}>
                        {docState}
                      </span>
                    </div>
                    {doc.url ? (
                      <a href={doc.url} target="_blank" rel="noreferrer" className="block rounded-xl overflow-hidden border border-[#D4AF37]/20">
                        <img src={doc.url} alt={doc.label} className="w-full h-24 object-cover" />
                      </a>
                    ) : (
                      <div className="h-16 rounded-xl bg-[#111116] border border-dashed border-zinc-700 flex items-center justify-center text-[11px] text-zinc-500">
                        Document Preview / Uploaded
                      </div>
                    )}
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleSingleDoc('verified')}
                        className="flex-1 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs font-bold py-2 rounded-xl transition cursor-pointer"
                      >
                        ✓ Verify
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSingleDoc('rejected')}
                        className="flex-1 bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 text-xs font-bold py-2 rounded-xl transition cursor-pointer"
                      >
                        ✗ Reject
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 pt-2 border-t border-[#D4AF37]/20">
              {(() => {
                const docs = kycModalTarget.item?.kyc?.docs || {};
                const allFourVerified = ['aadhaar', 'licence', 'passbook', 'selfie'].every(
                  (k) => docs[k]?.status === 'verified'
                );
                if (!allFourVerified) {
                  return (
                    <div className="flex-1 bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold py-3 px-4 rounded-xl text-center">
                      Verify all 4 documents 1-by-1 above to unlock Final Approve
                    </div>
                  );
                }
                return (
                  <button
                    type="button"
                    onClick={async () => {
                      const targetId = kycModalTarget.item?._id;
                      if (targetId && !String(targetId).startsWith('s_') && !String(targetId).startsWith('d_') && !String(targetId).startsWith('u_')) {
                        try { await API.put(`/admin/users/${targetId}/kyc`, { status: 'approved' }); } catch (e) {}
                      }
                      setUsers((prev) => prev.map((u) => ((u._id || u.id) === targetId ? { ...u, approved: true, kycApproved: true, kyc: { ...(u.kyc || {}), status: 'approved' } } : u)));
                      setSellers((prev) => prev.map((s) => ((s._id || s.id) === targetId ? { ...s, approved: true, kyc: { ...(s.kyc || {}), status: 'approved' } } : s)));
                      setRiders((prev) => prev.map((r) => ((r._id || r.id) === targetId ? { ...r, kycApproved: true, kyc: { ...(r.kyc || {}), status: 'approved' } } : r)));
                      notify(`${kycModalTarget.item?.name} Approved! App Unlocked ✓`);
                      setKycModalTarget(null);
                    }}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm py-3 rounded-xl shadow-lg cursor-pointer transition"
                  >
                    Approve Partner Account ✓
                  </button>
                );
              })()}
              <button type="button" onClick={() => setKycModalTarget(null)} className="px-5 py-3 rounded-xl border border-zinc-700 text-zinc-300 text-xs font-bold cursor-pointer">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#121218] border border-[#D4AF37]/40 rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
              <div>
                <h3 className="text-lg font-black text-[#F5D061]">
                  Order #{String(selectedOrder._id || selectedOrder.id).slice(-6).toUpperCase()}
                </h3>
                <p className="text-xs text-zinc-400 capitalize">
                  Status: {(selectedOrder.status || 'placed').replace(/_/g, ' ')} • {(selectedOrder.paymentMethod || 'COD').toUpperCase()} ({selectedOrder.paymentStatus || 'pending'})
                </p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-zinc-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#181820] border border-[#D4AF37]/20 rounded-xl p-3">
                <p className="text-zinc-400 font-bold mb-1">Customer</p>
                <p className="text-white font-bold">{selectedOrder.user?.name || selectedOrder.customerName || 'Customer'}</p>
                {(selectedOrder.user?.phone || selectedOrder.deliveryAddress?.phone) && (
                  <p className="text-zinc-300 mt-0.5">{selectedOrder.user?.phone || selectedOrder.deliveryAddress?.phone}</p>
                )}
              </div>
              <div className="bg-[#181820] border border-[#D4AF37]/20 rounded-xl p-3">
                <p className="text-zinc-400 font-bold mb-1">Restaurant & Rider</p>
                <p className="text-[#F5D061] font-bold">{selectedOrder.restaurant?.name || selectedOrder.restaurantName || 'Huma Store'}</p>
                <p className="text-zinc-300 mt-0.5">Rider: {selectedOrder.deliveryPartner?.name || selectedOrder.riderName || 'Unassigned'}</p>
              </div>
            </div>

            {selectedOrder.deliveryAddress && (
              <div className="bg-[#181820] border border-[#D4AF37]/20 rounded-xl p-3 text-xs">
                <p className="text-zinc-400 font-bold mb-1">Delivery Address</p>
                <p className="text-zinc-200">
                  {[
                    selectedOrder.deliveryAddress.street || selectedOrder.deliveryAddress.address,
                    selectedOrder.deliveryAddress.landmark,
                    selectedOrder.deliveryAddress.city,
                    selectedOrder.deliveryAddress.pincode
                  ].filter(Boolean).join(', ') || 'Address not provided'}
                </p>
              </div>
            )}

            <div className="bg-[#181820] border border-[#D4AF37]/20 rounded-xl p-3 space-y-2">
              <p className="text-xs text-zinc-400 font-bold">Order Items</p>
              {(selectedOrder.items || []).length === 0 ? (
                <p className="text-xs text-zinc-500">No item details available.</p>
              ) : (
                (selectedOrder.items || []).map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs border-b border-zinc-800/80 pb-1.5 last:border-0 last:pb-0">
                    <span className="text-white font-semibold">{item.quantity || 1} × {item.name || item.food?.name || 'Item'}</span>
                    <span className="text-[#F5D061] font-bold">₹{(item.price || 0) * (item.quantity || 1)}</span>
                  </div>
                ))
              )}
              <div className="flex items-center justify-between pt-2 border-t border-[#D4AF37]/20 text-sm font-black">
                <span className="text-zinc-300">Grand Total</span>
                <span className="text-emerald-400">₹{selectedOrder.billDetails?.grandTotal ?? selectedOrder.totalAmount ?? 0}</span>
              </div>
            </div>

            {selectedOrder.createdAt && (
              <p className="text-[11px] text-zinc-500 text-right">
                Placed: {new Date(selectedOrder.createdAt).toLocaleString()}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-16px)] max-w-xl bg-[#111116]/95 backdrop-blur-md border border-[#D4AF37]/40 rounded-3xl px-2 py-2 flex items-center justify-between shadow-2xl z-40 overflow-x-auto">
        {sidebarNav.slice(0, 6).map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className="flex-1 flex flex-col items-center gap-1 py-1 cursor-pointer min-w-[54px]">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center ${active ? 'bg-[#F5D061] text-[#070709]' : 'text-zinc-400'}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className={`text-[9px] font-bold ${active ? 'text-[#F5D061]' : 'text-zinc-400'}`}>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
