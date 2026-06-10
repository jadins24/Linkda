'use client';

import { useStore } from '@/lib/store';
import { motion } from 'motion/react';
import { Type, Square, Circle, Smartphone, Check, Lock, Zap } from 'lucide-react';
import Image from 'next/image';

const PRESET_THEMES = [
  { id: 'light', name: 'Light Minimal', bg: '#ffffff', text: '#000000', button: '#000000', buttonText: '#ffffff' },
  { id: 'lofi', name: 'Lofi Cafe', bg: '#1a1a1a', text: '#ffffff', button: '#ffffff20', buttonText: '#ffffff', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd67?q=80&w=2070&auto=format&fit=crop' },
  { id: 'dark', name: 'Night Sky', bg: '#0a0a0a', text: '#ffffff', button: '#ffffff', buttonText: '#000000' },
  { id: 'ocean', name: 'Ocean Breeze', bg: '#f0f9ff', text: '#0c4a6e', button: '#0ea5e9', buttonText: '#ffffff' },
  { id: 'forest', name: 'Deep Forest', bg: '#064e3b', text: '#ecfdf5', button: '#10b981', buttonText: '#ffffff' },
  { id: 'sunset', name: 'Sunset Glow', bg: '#fff7ed', text: '#7c2d12', button: '#f97316', buttonText: '#ffffff' },
];

export default function AppearancePage() {
  const { profile, updateAppearance, saveProfile } = useStore();

  if (!profile) return null;

  const { theme } = profile;

  return (
    <div className="space-y-10 pb-32">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-gray-500 text-sm font-medium">Design your profile exactly how you want it.</p>
        </div>
      </header>

      {/* Themes */}
      <section className="space-y-6">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Smartphone className="w-5 h-5" />
          Themes
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {PRESET_THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => updateAppearance({ 
                backgroundColor: t.bg, 
                backgroundImage: 'image' in t ? t.image as string : undefined,
                textColor: t.text, 
                buttonColor: t.button, 
                buttonTextColor: t.buttonText 
              })}
              className={`p-4 rounded-2xl border-2 transition-all text-left relative overflow-hidden group ${
                theme.backgroundColor === t.bg ? 'border-black' : 'border-transparent bg-white shadow-sm'
              }`}
            >
              <div 
                className="w-full h-20 rounded-xl mb-3 flex items-center justify-center border border-gray-100 bg-cover bg-center overflow-hidden relative" 
                style={{ 
                  backgroundColor: t.bg,
                  backgroundImage: 'image' in t ? `url(${t.image})` : 'none'
                }}
              >
                {'image' in t && <div className="absolute inset-0 bg-black/20" />}
                <div 
                  className="w-12 h-2 rounded-full relative z-10" 
                  style={{ backgroundColor: t.button }} 
                />
              </div>
              <span className="text-xs font-bold">{t.name}</span>
              {theme.backgroundColor === t.bg && (
                <div className="absolute top-2 right-2 bg-black text-white p-1 rounded-full">
                  <Check className="w-3 h-3" />
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Custom Styles */}
      <section className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Type className="w-5 h-5" />
            Fonts
          </h3>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 space-y-4">
            {(['sans', 'display', 'mono'] as const).map((font) => (
              <button
                key={font}
                onClick={() => updateAppearance({ fontFamily: font })}
                className={`w-full flex items-center justify-between p-3 rounded-xl border-2 transition-all ${
                  theme.fontFamily === font ? 'border-black bg-gray-50' : 'border-transparent hover:bg-gray-50'
                }`}
              >
                <span className={`text-sm capitalize ${font === 'sans' ? 'font-sans' : font === 'display' ? 'font-display' : 'font-mono'}`}>
                  {font} Styling
                </span>
                {theme.fontFamily === font && <Check className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Square className="w-5 h-5" />
            Button Style
          </h3>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 grid grid-cols-2 gap-3">
            {(['rounded', 'square', 'pill', 'shadow'] as const).map((style) => (
              <button
                key={style}
                onClick={() => updateAppearance({ buttonStyle: style })}
                className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                  theme.buttonStyle === style ? 'border-black bg-gray-50' : 'border-transparent hover:bg-gray-50'
                }`}
              >
                <div className={`w-full h-3 bg-gray-200 ${
                  style === 'rounded' ? 'rounded-md' : 
                  style === 'square' ? 'rounded-none' : 
                  style === 'pill' ? 'rounded-full' : 
                  'rounded-md shadow-lg shadow-gray-200'
                }`} />
                <span className="text-[10px] font-bold uppercase tracking-wider">{style}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Colors */}
      <section className="space-y-6">
        <h3 className="text-lg font-bold">Custom Colors</h3>
        <div className="bg-white p-8 rounded-3xl border border-gray-200 grid md:grid-cols-2 gap-8">
           <div className="space-y-4">
             <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Background</label>
             <div className="flex items-center gap-4">
               <input 
                 type="color" 
                 value={theme.backgroundColor}
                 onChange={(e) => updateAppearance({ backgroundColor: e.target.value })}
                 className="w-12 h-12 rounded-xl cursor-pointer border-none p-0 outline-none shadow-sm" 
               />
               <input 
                 type="text" 
                 value={theme.backgroundColor}
                 onChange={(e) => updateAppearance({ backgroundColor: e.target.value })}
                 className="flex-1 p-3 bg-gray-50 rounded-xl border border-gray-200 font-mono text-xs focus:ring-1 focus:ring-black outline-none transition-all" 
               />
             </div>
           </div>

           <div className="space-y-4">
             <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Text Content</label>
             <div className="flex items-center gap-4">
               <input 
                 type="color" 
                 value={theme.textColor}
                 onChange={(e) => updateAppearance({ textColor: e.target.value })}
                 className="w-12 h-12 rounded-xl cursor-pointer border-none p-0 outline-none shadow-sm" 
               />
               <input 
                 type="text" 
                 value={theme.textColor}
                 onChange={(e) => updateAppearance({ textColor: e.target.value })}
                 className="flex-1 p-3 bg-gray-50 rounded-xl border border-gray-200 font-mono text-xs focus:ring-1 focus:ring-black outline-none transition-all" 
               />
             </div>
           </div>
           
           <div className="space-y-4">
             <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Button Background</label>
             <div className="flex items-center gap-4">
               <input 
                 type="color" 
                 value={theme.buttonColor}
                 onChange={(e) => updateAppearance({ buttonColor: e.target.value })}
                 className="w-12 h-12 rounded-xl cursor-pointer border-none p-0 outline-none shadow-sm" 
               />
               <input 
                 type="text" 
                 value={theme.buttonColor}
                 onChange={(e) => updateAppearance({ buttonColor: e.target.value })}
                 className="flex-1 p-3 bg-gray-50 rounded-xl border border-gray-200 font-mono text-xs focus:ring-1 focus:ring-black outline-none transition-all" 
               />
             </div>
           </div>

           <div className="space-y-4">
             <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Button Text</label>
             <div className="flex items-center gap-4">
               <input 
                 type="color" 
                 value={theme.buttonTextColor}
                 onChange={(e) => updateAppearance({ buttonTextColor: e.target.value })}
                 className="w-12 h-12 rounded-xl cursor-pointer border-none p-0 outline-none shadow-sm" 
               />
               <input 
                 type="text" 
                 value={theme.buttonTextColor}
                 onChange={(e) => updateAppearance({ buttonTextColor: e.target.value })}
                 className="flex-1 p-3 bg-gray-50 rounded-xl border border-gray-200 font-mono text-xs focus:ring-1 focus:ring-black outline-none transition-all" 
               />
             </div>
           </div>

           <div className="col-span-full space-y-4 pt-4 border-t border-gray-100">
             <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Background Image URL (Optional)</label>
                {!profile.isPro && (
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[8px] font-black uppercase tracking-tighter rounded-md flex items-center gap-1">
                    <Lock className="w-2 h-2" />
                    Pro Only
                  </span>
                )}
              </div>
             <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
               <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden border border-gray-200 relative">
                 {theme.backgroundImage ? (
                   <Image 
                     src={theme.backgroundImage} 
                     alt="Preview" 
                     fill 
                     className="object-cover" 
                     referrerPolicy="no-referrer"
                   />
                 ) : (
                   <div className="w-4 h-4 bg-gray-300 rounded-full" />
                 )}
               </div>
               <input 
                 type="text" 
                 placeholder="https://images.unsplash.com/..."
                 value={theme.backgroundImage || ''}
                 onChange={(e) => updateAppearance({ backgroundImage: e.target.value || undefined })}
                 className="flex-1 w-full p-3 bg-gray-50 rounded-xl border border-gray-200 font-mono text-xs focus:ring-1 focus:ring-black outline-none transition-all" 
               />
               {theme.backgroundImage && (
                 <button 
                   onClick={() => updateAppearance({ backgroundImage: undefined })}
                   className="text-xs font-bold text-red-500 hover:underline shrink-0"
                 >
                   Remove
                 </button>
               )}
             </div>
             <p className="text-[10px] text-gray-400 font-medium italic">
                {profile.isPro 
                  ? "Use a high-quality image URL from Unsplash. Leave empty for solid background color." 
                  : "Personalize your page even more with custom high-resolution backgrounds. Available with Pro."
                }
              </p>
           </div>
        </div>
      </section>
    </div>
  );
}
