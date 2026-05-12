'use client';

import React, { useState, useEffect } from 'react';
import { Heart, Star, Send, Menu, X, ChevronRight, MessageCircle, Instagram, Lock, Edit, Trash2, Plus, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GlowzaWebsite = () => {
  const [products, setProducts] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editIndex, setEditIndex] = useState(-1);
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Form State
  const [formData, setFormData] = useState({
    name: '', price: '', category: 'Fashion', images: '', size: '', desc: ''
  });

  const ADMIN_PASSWORD = "glowza@admin";

  // Load Data
  useEffect(() => {
    const saved = localStorage.getItem('glowza_pro_v1');
    if (saved) setProducts(JSON.parse(saved));
  }, []);

  const saveToLocal = (data) => {
    setProducts(data);
    localStorage.setItem('glowza_pro_v1', JSON.stringify(data));
  };

  const handleAdminAuth = () => {
    const pass = prompt("Enter Admin Password:");
    if (pass === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setAdminOpen(true);
    } else {
      alert("Wrong Password!");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let updatedProducts = [...products];
    if (editIndex === -1) {
      updatedProducts.unshift({ ...formData, id: Date.now() });
    } else {
      updatedProducts[editIndex] = formData;
    }
    saveToLocal(updatedProducts);
    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', category: 'Fashion', images: '', size: '', desc: '' });
    setEditIndex(-1);
    setAdminOpen(false);
  };

  const deleteProduct = (index) => {
    if (confirm("Delete this product?")) {
      const updated = products.filter((_, i) => i !== index);
      saveToLocal(updated);
    }
  };

  const startEdit = (index) => {
    setFormData(products[index]);
    setEditIndex(index);
    setAdminOpen(true);
  };

  const categories = ['all', 'Fashion', 'Kurtis', 'Sarees', 'Beauty', 'Jewelry'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50">
      
      {/* Premium Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
            GLOWZA
          </h1>
          <div className="flex gap-4">
            <button onClick={handleAdminAuth} className="p-2 bg-gray-100 rounded-full hover:bg-rose-100 transition">
              <Lock size={20} className="text-gray-600" />
            </button>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 text-center max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block px-4 py-1 bg-rose-100 text-rose-600 rounded-full text-sm font-bold mb-6">
          ✨ RESELLING REVOLUTION
        </motion.div>
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Your Style, Your <span className="text-pink-600 italic">Glow.</span>
        </h2>
        <p className="text-gray-600 text-lg mb-10">Direct orders via Instagram. Premium quality women's fashion at Meesho prices.</p>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <motion.div key={p.id} layout transition={{ duration: 0.3 }} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-rose-50 group hover:shadow-xl transition-all">
              <div className="relative h-80 bg-gray-100 overflow-hidden">
                {/* Main Image (First from list) */}
                <img 
                  src={p.images.split(',')[0]} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                  alt={p.name}
                />
                {p.images.split(',').length > 1 && (
                  <div className="absolute bottom-3 right-3 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur-sm">
                    +{p.images.split(',').length - 1} Images
                  </div>
                )}
                {isAdmin && (
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button onClick={() => startEdit(i)} className="bg-white p-2 rounded-full shadow-md text-blue-600"><Edit size={16}/></button>
                    <button onClick={() => deleteProduct(i)} className="bg-white p-2 rounded-full shadow-md text-red-600"><Trash2 size={16}/></button>
                  </div>
                )}
              </div>
              <div className="p-5">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">{p.category}</span>
                <h3 className="font-bold text-gray-800 text-lg mt-1 truncate">{p.name}</h3>
                <p className="text-2xl font-black text-gray-900 mt-2">{p.price}</p>
                <button 
                  onClick={() => window.open('https://www.instagram.com/creepy_mind_67/', '_blank')}
                  className="mt-5 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-2xl font-bold shadow-lg shadow-pink-100"
                >
                  <Instagram size={18} /> BUY ON INSTA
                </button>
              </div>
            </motion.div>
          ))}
          
          {products.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-400">No products yet. Click the lock to add.</div>
          )}
        </div>
      </main>

      {/* Admin Panel Modal */}
      <AnimatePresence>
        {adminOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl">
              <div className="p-6 bg-rose-50 border-b flex justify-between items-center">
                <h3 className="font-bold text-xl">{editIndex === -1 ? 'Add Product' : 'Edit Product'}</h3>
                <button onClick={resetForm}><X /></button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                <input type="text" placeholder="Product Name" className="w-full p-3 bg-gray-50 border rounded-xl" value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} required />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Price (₹999)" className="w-full p-3 bg-gray-50 border rounded-xl" value={formData.price} onChange={(e)=>setFormData({...formData, price: e.target.value})} required />
                  <select className="w-full p-3 bg-gray-50 border rounded-xl" value={formData.category} onChange={(e)=>setFormData({...formData, category: e.target.value})}>
                    {categories.filter(c => c !== 'all').map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="relative">
                  <textarea 
                    placeholder="Image URLs (Comma separated for multiple: url1, url2, url3)" 
                    className="w-full p-3 bg-gray-50 border rounded-xl h-24"
                    value={formData.images}
                    onChange={(e)=>setFormData({...formData, images: e.target.value})}
                    required
                  />
                  <div className="text-[10px] text-gray-400 mt-1 italic">Tip: Aap multiple images ke links comma (,) laga kar daal sakte hain.</div>
                </div>
                <input type="text" placeholder="Available Sizes (S, M, L)" className="w-full p-3 bg-gray-50 border rounded-xl" value={formData.size} onChange={(e)=>setFormData({...formData, size: e.target.value})} />
                <textarea placeholder="Description" className="w-full p-3 bg-gray-50 border rounded-xl" value={formData.desc} onChange={(e)=>setFormData({...formData, desc: e.target.value})} />
                <button type="submit" className="w-full bg-pink-600 text-white py-4 rounded-2xl font-bold shadow-lg">
                  {editIndex === -1 ? 'Publish Product' : 'Update Product'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 text-center">
        <h2 className="text-2xl font-bold mb-2">GLOWZA</h2>
        <p className="text-gray-500 text-sm">Made with ❤️ for Fashion Lovers</p>
      </footer>

    </div>
  );
};

export default GlowzaWebsite;