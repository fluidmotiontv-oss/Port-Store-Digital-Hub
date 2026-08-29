import React, { useState } from 'react';
import { StoreSpecial } from '../types';
import {
  Tag,
  Plus,
  QrCode,
  Bell,
  CheckCircle,
  Sparkles,
  ShoppingBag,
  Flame,
  Clock,
  ChevronRight,
  X,
  Search,
  Filter
} from 'lucide-react';

interface SpecialsPortalProps {
  specials: StoreSpecial[];
  onAddSpecial: (newSpecial: any) => Promise<void>;
  selectedSpecialModal: StoreSpecial | null;
  setSelectedSpecialModal: (special: StoreSpecial | null) => void;
}

export const SpecialsPortal: React.FC<SpecialsPortalProps> = ({
  specials,
  onAddSpecial,
  selectedSpecialModal,
  setSelectedSpecialModal
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [showAlertModal, setShowAlertModal] = useState<boolean>(false);
  const [subscribedAlert, setSubscribedAlert] = useState<boolean>(false);
  const [phoneNumber, setPhoneNumber] = useState<string>('');

  // Manager Add Deal Form state
  const [newTitle, setNewTitle] = useState<string>('');
  const [newCategory, setNewCategory] = useState<string>('Hot Food & Coffee');
  const [newOrigPrice, setNewOrigPrice] = useState<string>('$12.00');
  const [newSpecPrice, setNewSpecPrice] = useState<string>('$8.50');
  const [newDesc, setNewDesc] = useState<string>('');
  const [newTag, setNewTag] = useState<string>('Boatie Special');
  const [newStock, setNewStock] = useState<number>(40);
  const [newExpiry, setNewExpiry] = useState<string>('This Weekend');
  const [newImgUrl, setNewImgUrl] = useState<string>('');

  // Gemini AI Slogan Generator state
  const [aiGenerating, setAiGenerating] = useState<boolean>(false);
  const [aiPromptInput, setAiPromptInput] = useState<string>('');

  const categories = ['All', 'Hot Food & Coffee', 'Bait & Tackle', 'Camping & Ice', 'Cold Drinks'];

  const filteredSpecials = specials.filter((sp) => {
    const matchesCategory = categoryFilter === 'All' || sp.category === categoryFilter;
    const matchesSearch =
      sp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sp.tag.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleGenerateAIDeal = async () => {
    if (!aiPromptInput) return;
    setAiGenerating(true);
    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Create a high-converting store special deal headline, short description (max 20 words), and tag for: ${aiPromptInput}`,
          mode: 'generate_deal'
        })
      });
      const data = await res.json();
      if (data.response) {
        setNewDesc(data.response);
        if (!newTitle) setNewTitle(aiPromptInput);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiGenerating(false);
    }
  };

  const handleSubmitAddSpecial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSpecPrice) return;
    await onAddSpecial({
      title: newTitle,
      category: newCategory,
      originalPrice: newOrigPrice,
      specialPrice: newSpecPrice,
      description: newDesc || 'Fresh daily special at Port Store.',
      tag: newTag,
      stock: newStock,
      expiresAt: newExpiry,
      imageUrl:
        newImgUrl ||
        'https://images.unsplash.com/photo-1513534236001-be743e49339e?auto=format&fit=crop&w=600&q=80'
    });
    setShowAddModal(false);
    // Reset form
    setNewTitle('');
    setNewDesc('');
  };

  const handleSubscribeAlerts = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    setSubscribedAlert(true);
    setTimeout(() => {
      setShowAlertModal(false);
      setSubscribedAlert(false);
      setPhoneNumber('');
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950 via-slate-900 to-blue-950 border border-cyan-800/40 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-extrabold text-xs uppercase tracking-widest mb-1">
            <Flame className="w-4 h-4 text-amber-400" /> Digital Specials Engine
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Weekly Port Store Specials
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-xl">
            Check live cams on your phone & grab instant discounts on hot pies, barista coffee, frozen bait, ice, and beach supplies before heading out onto the water!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowAlertModal(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-800/60 font-bold text-xs shadow-md transition flex items-center gap-2"
          >
            <Bell className="w-4 h-4 text-amber-400 animate-bounce" /> Deal Alerts SMS
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Manager Portal (+ Special)
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-3 rounded-2xl border border-cyan-900/30">
        {/* Category Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                categoryFilter === cat
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search pies, bait, ice..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 text-slate-200 border border-slate-800 text-xs focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Specials Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSpecials.map((special) => (
          <div
            key={special.id}
            className="p-4 rounded-2xl bg-slate-900/90 border border-cyan-900/40 hover:border-cyan-500/80 transition duration-300 shadow-xl flex flex-col justify-between group"
          >
            <div className="space-y-3">
              {/* Image & Tag */}
              <div className="aspect-video w-full rounded-xl overflow-hidden relative bg-slate-950">
                <img
                  src={special.imageUrl}
                  alt={special.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-md">
                  {special.tag}
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-slate-950/90 text-cyan-300 border border-cyan-800 text-[11px] font-mono">
                  {special.category}
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-300 transition">
                  {special.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">{special.description}</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-3">
              {/* Price Row */}
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xl font-black text-emerald-400">{special.specialPrice}</span>
                  <span className="text-xs text-slate-500 line-through ml-2">{special.originalPrice}</span>
                </div>
                <span className="text-[11px] text-amber-300/90 font-medium flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {special.expiresAt}
                </span>
              </div>

              {/* Stock Indicator */}
              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>Stock Available:</span>
                  <span className="font-bold text-cyan-300">{special.stock} items left</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full"
                    style={{ width: `${Math.min(100, (special.stock / 60) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Claim Coupon Button */}
              <button
                onClick={() => setSelectedSpecialModal(special)}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 font-bold text-xs transition flex items-center justify-center gap-2 group-hover:shadow-lg"
              >
                <QrCode className="w-4 h-4" /> Claim In-Store Coupon
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Claim Coupon Modal */}
      {selectedSpecialModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-800/60 rounded-3xl p-6 max-w-md w-full shadow-2xl relative space-y-4 animate-scale-up">
            <button
              onClick={() => setSelectedSpecialModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-widest">
                Port Store In-Store Deal
              </span>
              <h3 className="text-xl font-extrabold text-white">{selectedSpecialModal.title}</h3>
              <p className="text-2xl font-black text-emerald-400">{selectedSpecialModal.specialPrice}</p>
            </div>

            {/* QR Code Container */}
            <div className="p-6 bg-white rounded-2xl flex flex-col items-center justify-center space-y-2 mx-auto w-56 h-56 shadow-inner">
              <div className="w-40 h-40 bg-slate-950 p-2 rounded-xl flex items-center justify-center">
                <div className="grid grid-cols-5 gap-1.5 w-full h-full p-2 bg-white rounded-lg">
                  {/* Mock QR pixel pattern */}
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div
                      key={i}
                      className={`rounded-sm ${
                        i % 2 === 0 || i % 7 === 0 ? 'bg-slate-950' : 'bg-transparent'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="text-[10px] font-mono text-slate-800 font-bold uppercase tracking-wider">
                COUPON #{selectedSpecialModal.id.toUpperCase()}-2026
              </span>
            </div>

            <p className="text-xs text-center text-slate-300">
              Show this QR code at the Port Store front counter or drive-thru window to claim your special offer!
            </p>

            <button
              onClick={() => setSelectedSpecialModal(null)}
              className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-extrabold text-xs shadow-lg hover:bg-cyan-400 transition"
            >
              Done / Saved to Phone
            </button>
          </div>
        </div>
      )}

      {/* SMS Alert Modal */}
      {showAlertModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-800/60 rounded-3xl p-6 max-w-md w-full shadow-2xl relative space-y-4">
            <button
              onClick={() => setShowAlertModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {subscribedAlert ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-xl font-bold text-white">Subscribed to Port Store Alerts!</h3>
                <p className="text-xs text-slate-300">
                  You'll get an instant SMS when hot pies come out of the oven or fresh bait arrives.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribeAlerts} className="space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <Bell className="w-5 h-5" /> Daily Deal SMS Notification
                </div>
                <h3 className="text-lg font-bold text-white">Get Notified Before You Head to the Water</h3>
                <p className="text-xs text-slate-300">
                  Enter your mobile number to receive daily morning specials and live bar crossing advisories.
                </p>

                <input
                  type="tel"
                  placeholder="0400 000 000"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-cyan-500"
                />

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs shadow-lg hover:from-cyan-400 hover:to-blue-500 transition"
                >
                  Activate SMS Deal Alerts
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Store Manager Add Deal Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-cyan-800/60 rounded-3xl p-6 max-w-lg w-full shadow-2xl relative space-y-4 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-cyan-400 font-extrabold text-xs uppercase tracking-wider">
              <ShoppingBag className="w-4 h-4" /> Port Store Manager Portal
            </div>
            <h3 className="text-xl font-extrabold text-white">Publish New Weekly Special</h3>

            {/* AI Assistant Slogan Generator Box */}
            <div className="p-3.5 rounded-2xl bg-cyan-950/40 border border-cyan-800/50 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-cyan-300">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-cyan-400" /> AI Deal Writer (Gemini)
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Fresh Hot Bakery Pies & Iced Coffee"
                  value={aiPromptInput}
                  onChange={(e) => setAiPromptInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-xl bg-slate-950 text-slate-200 border border-slate-800 text-xs focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleGenerateAIDeal}
                  disabled={aiGenerating || !aiPromptInput}
                  className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition disabled:opacity-50"
                >
                  {aiGenerating ? 'Writing...' : 'Generate Copy'}
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmitAddSpecial} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Deal Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fisherman's Morning Pie & Coffee"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none"
                  >
                    <option value="Hot Food & Coffee">Hot Food & Coffee</option>
                    <option value="Bait & Tackle">Bait & Tackle</option>
                    <option value="Camping & Ice">Camping & Ice</option>
                    <option value="Cold Drinks">Cold Drinks</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Badge Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. Boatie Special"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Original Price</label>
                  <input
                    type="text"
                    value={newOrigPrice}
                    onChange={(e) => setNewOrigPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Special Price</label>
                  <input
                    type="text"
                    required
                    value={newSpecPrice}
                    onChange={(e) => setNewSpecPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description / Hook</label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Stock Amount</label>
                  <input
                    type="number"
                    value={newStock}
                    onChange={(e) => setNewStock(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Expires At</label>
                  <input
                    type="text"
                    value={newExpiry}
                    onChange={(e) => setNewExpiry(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 text-slate-950 font-black text-sm shadow-lg hover:brightness-110 transition mt-2"
              >
                Publish Deal to Digital Portal
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
