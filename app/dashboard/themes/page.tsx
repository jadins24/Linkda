'use client';

import { useStore } from '@/lib/store';
import { motion } from 'motion/react';
import { Palette, Sparkles, Check, Zap, Eye, Image as ImageIcon, Layout, Lock } from 'lucide-react';

const THEME_CATEGORIES = [
  {
    name: 'Image Backgrounds',
    description: 'Beautiful photography and textures to set the vibe.',
    themes: [
      { id: 'lofi-cafe', name: 'Lofi Cafe', bg: '#1a1a1a', text: '#ffffff', button: '#ffffff20', buttonText: '#ffffff', style: 'pill', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd67?q=80&w=2070&auto=format&fit=crop' },
      { id: 'vaporwave', name: 'Vaporwave', bg: '#ff71ce', text: '#ffffff', button: '#05ffa1', buttonText: '#000000', style: 'rounded', isPro: true, image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop' },
      { id: 'mystic-forest', name: 'Mystic Forest', bg: '#064e3b', text: '#f0fdf4', button: '#14532d', buttonText: '#ffffff', style: 'pill', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop' },
      { id: 'cyber-future', name: 'Cyber Future', bg: '#000000', text: '#00fff2', button: '#00fff220', buttonText: '#00fff2', style: 'square', isPro: true, image: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?q=80&w=1931&auto=format&fit=crop' },
    ]
  },
  {
    name: 'Minimalist',
    description: 'Clean, spacious, and focused on your content.',
    themes: [
      { id: 'light-minimal', name: 'Alabaster', bg: '#ffffff', text: '#000000', button: '#f3f4f6', buttonText: '#000000', style: 'rounded' },
      { id: 'soft-sand', name: 'Desert Sand', bg: '#fdfcf0', text: '#453a2a', button: '#453a2a', buttonText: '#ffffff', style: 'pill' },
      { id: 'concrete', name: 'Industrial', bg: '#f1f1f1', text: '#1a1a1a', button: '#000000', buttonText: '#ffffff', style: 'square' },
    ]
  },
  {
    name: 'Premium Pro',
    description: 'Exclusive aesthetic pairings for elevated brands.',
    themes: [
      { id: 'royal-gold', name: 'Royal Gold', bg: '#0a0a0a', text: '#eab308', button: '#eab308', buttonText: '#000000', style: 'rounded', isPro: true },
      { id: 'nordic-mist', name: 'Nordic Mist', bg: '#f8fafc', text: '#334155', button: '#cbd5e1', buttonText: '#0f172a', style: 'pill', isPro: true },
      { id: 'tokyo-night', name: 'Tokyo Night', bg: '#0f172a', text: '#38bdf8', button: '#38bdf8', buttonText: '#0f172a', style: 'shadow', isPro: true },
      { id: 'midnight-rose', name: 'Midnight Rose', bg: '#020617', text: '#fb7185', button: '#fb7185', buttonText: '#ffffff', style: 'rounded', isPro: true },
      { id: 'zen-garden', name: 'Zen Garden', bg: '#f0fdf4', text: '#166534', button: '#166534', buttonText: '#ffffff', style: 'pill', isPro: true },
      { id: 'brutalist-sky', name: 'Modern Sky', bg: '#eff6ff', text: '#1e40af', button: '#1e40af', buttonText: '#ffffff', style: 'square', isPro: true },
    ]
  },
  {
    name: 'Inspiration from India',
    description: 'Vibrant palettes and rich textures inspired by the heritage and landscapes of India.',
    themes: [
      { id: 'saffron-soul', name: 'Saffron Soul', bg: '#fff7ed', text: '#9a3412', button: '#ea580c', buttonText: '#ffffff', style: 'pill' },
      { id: 'varanasi-twilight', name: 'Varanasi Twilight', bg: '#2e1065', text: '#fdba74', button: '#fb923c20', buttonText: '#fdba74', style: 'shadow', image: 'https://images.unsplash.com/photo-1561359313-0639aad49ca6?q=80&w=2070&auto=format&fit=crop' },
      { id: 'peacock-pride', name: 'Peacock Pride', bg: '#064e3b', text: '#fde047', button: '#fde047', buttonText: '#064e3b', style: 'rounded', isPro: true },
      { id: 'jaipur-pink', name: 'Pink City', bg: '#fdf2f8', text: '#9d174d', button: '#db2777', buttonText: '#ffffff', style: 'shadow' },
      { id: 'kerala-backwaters', name: 'Backwaters', bg: '#064e3b', text: '#ecfdf5', button: '#10b98120', buttonText: '#ecfdf5', style: 'pill', isPro: true, image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1932&auto=format&fit=crop' },
      { id: 'royal-bengal', name: 'Royal Bengal', bg: '#111827', text: '#fbbf24', button: '#fbbf24', buttonText: '#111827', style: 'square', isPro: true },
    ]
  },
  {
    name: 'Vibrant & Bold',
    description: 'Highly energetic themes to make your link stand out.',
    themes: [
      { id: 'electric-blue', name: 'Electric', bg: '#2563eb', text: '#ffffff', button: '#ffffff', buttonText: '#2563eb', style: 'pill' },
      { id: 'neon-city', name: 'Cyberpunk', bg: '#000000', text: '#39ff14', button: '#39ff14', buttonText: '#000000', style: 'square' },
      { id: 'sunset-peak', name: 'Afterglow', bg: '#fb923c', text: '#7c2d12', button: '#ffffff', buttonText: '#fb923c', style: 'rounded' },
    ]
  },
  {
    name: 'Deep & Dark',
    description: 'Eye-safe, premium aesthetics for professional brands.',
    themes: [
      { id: 'midnight', name: 'Onyx', bg: '#050505', text: '#ffffff', button: '#1a1a1a', buttonText: '#ffffff', style: 'rounded' },
      { id: 'obsidian', name: 'Total Black', bg: '#000000', text: '#ffffff', button: '#ffffff', buttonText: '#000000', style: 'shadow' },
      { id: 'slate-pro', name: 'Slate Gray', bg: '#1e293b', text: '#f8fafc', button: '#334155', buttonText: '#ffffff', style: 'pill' },
    ]
  }
];

export default function ThemesPage() {
  const { profile, updateAppearance } = useStore();

  if (!profile) return null;

  const currentBg = profile.theme.backgroundColor;

  return (
    <div className="space-y-12 pb-32">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-gray-500 text-sm font-medium">Pick a pre-designed style for your bio link.</p>
        </div>
      </header>

      {THEME_CATEGORIES.map((category, catIdx) => (
        <section key={category.name} className="space-y-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight">{category.name}</h2>
            <p className="text-gray-400 text-sm">{category.description}</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.themes.map((t, themeIdx) => {
              const isActive = currentBg.toLowerCase() === t.bg.toLowerCase();
              return (
                <motion.button
                  key={t.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (catIdx * 0.1) + (themeIdx * 0.05) }}
                  onClick={() => {
                    updateAppearance({
                      backgroundColor: t.bg,
                      backgroundImage: 'image' in t ? t.image as string : undefined,
                      textColor: t.text,
                      buttonColor: t.button,
                      buttonTextColor: t.buttonText,
                      buttonStyle: t.style as any
                    });
                  }}
                  className={`group relative p-3 rounded-[2rem] border-2 transition-all text-left bg-white ${
                    isActive ? 'border-black ring-4 ring-black/5' : 'border-gray-100 hover:border-gray-300'
                  } ${t.isPro && !profile.isPro ? 'opacity-80' : ''}`}
                >
                  {t.isPro && !profile.isPro && (
                    <div className="absolute top-6 right-6 z-20 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg">
                      <Lock className="w-4 h-4 text-amber-600" />
                    </div>
                  )}
                  {/* Theme Preview Card */}
                  <div 
                    className="aspect-[4/5] rounded-[1.5rem] mb-4 overflow-hidden relative border border-gray-50 flex flex-col items-center justify-center gap-2 p-6 bg-cover bg-center"
                    style={{ 
                      backgroundColor: t.bg,
                      backgroundImage: 'image' in t ? `url(${t.image})` : 'none'
                    }}
                  >
                    {'image' in t && <div className="absolute inset-0 bg-black/20" />}
                    <div className="w-10 h-10 rounded-full bg-white/20 blur-sm absolute top-4 left-4" />
                    
                    {/* Mock Profile */}
                    <div className="w-10 h-10 rounded-full border border-white/20 mb-2" style={{ backgroundColor: t.text + '20' }} />
                    <div className="h-2 w-16 rounded-full mb-4" style={{ backgroundColor: t.text + '40' }} />
                    
                    {/* Mock Buttons */}
                    <div 
                      className={`h-6 w-full max-w-[120px] transition-transform group-hover:scale-105 ${
                        t.style === 'pill' ? 'rounded-full' : t.style === 'square' ? 'rounded-none' : 'rounded-lg'
                      }`}
                      style={{ backgroundColor: t.button, boxShadow: t.style === 'shadow' ? '0 4px 6px -1px rgb(0 0 0 / 0.1)' : 'none' }} 
                    />
                    <div 
                      className={`h-6 w-full max-w-[120px] transition-transform group-hover:scale-105 delay-75 ${
                        t.style === 'pill' ? 'rounded-full' : t.style === 'square' ? 'rounded-none' : 'rounded-lg'
                      }`}
                      style={{ backgroundColor: t.button, opacity: 0.8 }} 
                    />
                    
                    {isActive && (
                      <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] flex items-center justify-center">
                        <div className="bg-black text-white p-2 rounded-full shadow-xl">
                          <Check className="w-5 h-5" />
                        </div>
                      </div>
                    )}

                    {t.isPro && !profile.isPro && (
                      <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                         <div className="px-3 py-1 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-full">Pro Only</div>
                      </div>
                    )}
                  </div>

                  <div className="px-2 pb-1 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="text-sm font-bold text-gray-900">{t.name}</h4>
                        {('isPro' in t && t.isPro) && (
                          <span className="px-1.5 py-0.5 bg-gradient-to-r from-amber-200 to-amber-500 text-amber-900 text-[8px] font-black uppercase tracking-tighter rounded-md">Pro</span>
                        )}
                      </div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{t.style} Style</p>
                    </div>
                    <Layout className={`w-4 h-4 ${isActive ? 'text-black' : 'text-gray-200'}`} />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      ))}

      {/* Customization Promo */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-lg">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-display font-bold">Can&apos;t find the perfect theme?</h3>
          <p className="text-indigo-100 text-sm leading-relaxed">
            Head over to the Appearance settings to create a fully custom design with your own color codes, 
            typography pairings, and button styles.
          </p>
          <button 
            onClick={() => window.location.href = '/dashboard/appearance'}
            className="px-6 py-3 bg-white text-indigo-600 rounded-xl text-sm font-bold shadow-xl hover:scale-105 transition-transform"
          >
            Custom Appearance
          </button>
        </div>
        <div className="relative w-48 h-48 flex items-center justify-center shrink-0">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 border-4 border-dashed border-white/20 rounded-full"
          />
          <Palette className="w-20 h-20 text-white/40" />
        </div>
      </section>
    </div>
  );
}
