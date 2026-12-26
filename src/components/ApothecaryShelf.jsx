import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  Search,
  ShoppingBag,
  MessageCircle,
  Check,
  Wand2,
} from 'lucide-react';
import {
  apothecaryProducts,
  productCategories,
  ritualQuizGoals,
} from '../data/productsData';
import { SALON_INFO } from '../data/salonInfo';
import { audioManager } from '../utils/audioManager';
import { useGSAPReveal } from '../hooks/useGSAPReveal';
import { useTilt3D } from '../hooks/useTilt3D';

function ProductCard({ product, isHeld, onReserveProduct }) {
  const tilt = useTilt3D(5);
  return (
    <div
      {...tilt}
      className="spotlight-card glass-panel rounded-2xl p-5 flex flex-col justify-between gap-4 border border-white/10 hover:border-[#D4AF37]/45 group h-full"
    >
      <div className="relative z-10 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#9CE2D5] truncate">
            {product.brand}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-[#D4AF37]/12 border border-[#D4AF37]/30 text-[#F4E295] shrink-0">
            {product.tag}
          </span>
        </div>

        <h4 className="font-cinzel text-sm sm:text-[15px] font-bold text-white leading-snug group-hover:text-[#F4E295] transition-colors">
          {product.name}
        </h4>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 pt-3 border-t border-white/8">
        <div>
          <span className="text-[9px] font-mono uppercase tracking-widest text-[#778580] block">
            Studio MRP
          </span>
          <span className="font-cinzel text-lg font-bold text-white">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
        </div>

        <button
          onClick={() => onReserveProduct(product)}
          aria-pressed={isHeld}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
            isHeld
              ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
              : 'border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F4E295] hover:bg-[#D4AF37] hover:text-[#060808]'
          }`}
        >
          {isHeld ? <Check className="w-3 h-3 stroke-[3]" /> : <ShoppingBag className="w-3 h-3" />}
          <span>{isHeld ? 'Held' : 'Hold'}</span>
        </button>
      </div>
    </div>
  );
}

export default function ApothecaryShelf() {
  const headerRef = useGSAPReveal('up', 0);
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('frizz');
  const [showAll, setShowAll] = useState(false);
  const [heldIds, setHeldIds] = useState([]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apothecaryProducts.filter((p) => {
      const catOk = activeCat === 'all' || p.category === activeCat;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [activeCat, query]);

  const visibleProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8);

  const activeGoalObj = ritualQuizGoals.find((g) => g.id === selectedGoal) || ritualQuizGoals[0];
  const recommendedTrio = useMemo(
    () =>
      activeGoalObj.ids
        .map((id) => apothecaryProducts.find((p) => p.id === id))
        .filter(Boolean),
    [activeGoalObj]
  );
  const trioTotal = recommendedTrio.reduce((sum, p) => sum + p.price, 0);

  const handleToggleHold = (product) => {
    audioManager.playClick();
    setHeldIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const heldProducts = apothecaryProducts.filter((p) => heldIds.includes(p.id));
  const heldTotal = heldProducts.reduce((s, p) => s + p.price, 0);

  const buildWhatsAppUrl = (items, title) => {
    const lines = items.map((i) => `• ${i.name} (₹${i.price.toLocaleString('en-IN')})`).join('\n');
    const sum = items.reduce((acc, i) => acc + i.price, 0);
    const msg = `Hello Aastha Salon, I would like to reserve these ${title} for pickup at Shangrila Arcade:\n${lines}\n\nEstimated Total: ₹${sum.toLocaleString('en-IN')}`;
    return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section
      id="apothecary"
      className="w-full relative py-16 sm:py-24 lg:py-32 px-4 sm:px-10 lg:px-16"
      style={{
        background:
          'radial-gradient(ellipse at 80% 15%, rgba(15,58,52,0.28) 0%, transparent 52%), #070b0a',
        borderTop: '1px solid rgba(212,175,55,0.14)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0d1d1a] border border-[#D4AF37]/30 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-mono font-semibold text-[#D4AF37] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            The Illuminated Apothecary
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Authentic <span className="gold-gradient-text">Studio Care Shelf</span>
          </h2>
          <div className="gold-rule mb-4" />
          <p className="font-cormorant italic text-base sm:text-xl max-w-2xl text-[#A6B0AC] leading-relaxed">
            Every bottle stocked inside Shangrila Arcade — verified originals from Olaplex, Biotop, Nashi Argan, L’Oréal Professionnel, Schwarzkopf OSiS+, Skeyndor &amp; Jeannot.
          </p>
        </div>

        {/* Interactive 1-Click Homecare Ritual Finder */}
        <div className="glass-panel rounded-3xl p-5 sm:p-8 lg:p-10 mb-12 border border-[#D4AF37]/28">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/35 flex items-center justify-center shrink-0">
                <Wand2 className="w-5 h-5 text-[#F4E295]" />
              </div>
              <div>
                <h3 className="font-cinzel text-lg sm:text-xl font-bold text-white">
                  Build My Homecare Ritual
                </h3>
                <p className="text-xs text-[#A6B0AC]">
                  Select your hair or skin goal for a curated 3-piece studio routine.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {ritualQuizGoals.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => {
                    audioManager.playClick();
                    setSelectedGoal(goal.id);
                  }}
                  className="px-3.5 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-wider cursor-pointer transition-all"
                  style={
                    selectedGoal === goal.id
                      ? {
                          background: 'linear-gradient(135deg, #F6E9A8, #D4AF37)',
                          color: '#060808',
                          boxShadow: '0 0 18px rgba(212,175,55,0.3)',
                        }
                      : {
                          background: '#0d1816',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: '#A6B0AC',
                        }
                  }
                >
                  {goal.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch">
            {recommendedTrio.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl p-4 bg-[#0a1312] border border-white/10 flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-[#D4AF37] block mb-1">
                    Step 0{idx + 1} · {item.brand}
                  </span>
                  <p className="font-cinzel text-sm font-bold text-white leading-snug">
                    {item.name}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#9CE2D5]">{item.tag}</span>
                  <span className="font-cinzel text-sm font-bold text-[#F4E295]">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}

            <div className="rounded-2xl p-5 flex flex-col justify-between gap-4 border border-[#D4AF37]/40 bg-gradient-to-br from-[#122b26] to-[#0b1312]">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#9CE2D5] mb-1">
                  Curated Trio
                </p>
                <p className="text-xs text-[#E6ECEA] mb-2">{activeGoalObj.subtitle}</p>
                <p className="font-cinzel text-2xl font-bold gold-gradient-text">
                  ₹{trioTotal.toLocaleString('en-IN')}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(recommendedTrio, activeGoalObj.title)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audioManager.playScissorSnip()}
                className="btn-gold w-full py-2.5 px-4 rounded-full text-[10.5px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-black" />
                <span>Reserve Trio</span>
              </a>
            </div>
          </div>
        </div>

        {/* Search & Category Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 md:mx-0 md:px-0">
            {productCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  audioManager.playClick();
                  setActiveCat(cat.id);
                  setShowAll(false);
                }}
                className="px-4 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-all"
                style={
                  activeCat === cat.id
                    ? {
                        background: '#D4AF37',
                        color: '#060808',
                        fontWeight: 700,
                      }
                    : {
                        background: '#0e1716',
                        border: '1px solid rgba(255,255,255,0.09)',
                        color: '#A6B0AC',
                      }
                }
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#778580] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Olaplex, Nashi, Skeyndor..."
              aria-label="Search apothecary products"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#0d1615] border border-white/12 text-sm text-white placeholder-[#778580] focus:border-[#D4AF37] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Product Grid */}
        {visibleProducts.length === 0 ? (
          <div className="text-center py-12 glass-panel rounded-2xl">
            <p className="text-sm text-[#A6B0AC] mb-3">
              No formulas match &ldquo;{query}&rdquo;. Try searching Olaplex, Biotop, or Skeyndor.
            </p>
            <button
              onClick={() => {
                setQuery('');
                setActiveCat('all');
              }}
              className="btn-outline-gold px-5 py-2 rounded-full text-xs uppercase tracking-wider"
            >
              Reset Shelf
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {visibleProducts.map((product) => (
              <div key={product.id} className="relative">
                <ProductCard
                  product={product}
                  isHeld={heldIds.includes(product.id)}
                  onReserveProduct={handleToggleHold}
                />
                {heldIds.includes(product.id) && (
                  <span className="pointer-events-none absolute -top-2 -right-2 w-6 h-6 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-lg z-20">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Expand / Show Less Toggle */}
        {filteredProducts.length > 8 && (
          <div className="text-center mt-8">
            <button
              onClick={() => {
                audioManager.playClick();
                setShowAll((v) => !v);
              }}
              className="btn-outline-gold px-7 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-widest"
            >
              {showAll
                ? 'Show Curated Highlights'
                : `View All ${filteredProducts.length} Studio Formulas`}
            </button>
          </div>
        )}

        {/* Floating Pickup Bag Bar (only shown when items are held) */}
        {heldProducts.length > 0 && (
          <div className="mt-8 glass-panel rounded-2xl p-4 sm:p-5 border border-emerald-500/45 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
                  {heldProducts.length} Formula{heldProducts.length > 1 ? 's' : ''} Ready to Hold
                </p>
                <p className="text-xs text-[#A6B0AC]">
                  Pickup at Shangrila Arcade · Total{' '}
                  <span className="text-white font-semibold">
                    ₹{heldTotal.toLocaleString('en-IN')}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                onClick={() => setHeldIds([])}
                className="px-4 py-2.5 rounded-full text-[10px] font-mono uppercase tracking-wider border border-white/15 text-[#A6B0AC] hover:text-white cursor-pointer"
              >
                Clear
              </button>
              <a
                href={buildWhatsAppUrl(heldProducts, 'studio pickup items')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex-1 sm:flex-none px-5 py-2.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-black" />
                <span>Reserve on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
