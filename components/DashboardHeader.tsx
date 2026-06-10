'use client';

import { useStore } from '@/lib/store';
import { Search, Bell, Zap, Menu } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function DashboardHeader() {
  const { profile, saveProfile } = useStore();
  const pathname = usePathname();

  // Extract page title from pathname
  const pageTitle = pathname.split('/').pop() || 'Dashboard';
  const formattedTitle = pageTitle.charAt(0).toUpperCase() + pageTitle.slice(1);

  if (!profile) return null;

  return (
    <header className="h-20 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-10 px-6 md:px-10 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4 flex-1">
        <h1 className="hidden md:block text-lg font-display font-bold tracking-tight border-r border-gray-100 pr-4 mr-2">
          {formattedTitle}
        </h1>
        
        <div className="relative flex-1 max-w-sm group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-black transition-colors" />
          <input 
            type="text" 
            placeholder="Search links, analytics..." 
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:bg-white focus:ring-1 focus:ring-black outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {!profile.isPro && (
          <button 
            onClick={() => saveProfile({ ...profile, isPro: true })}
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-orange-100 hover:scale-105 transition-all outline-none"
          >
            <Zap className="w-3.5 h-3.5 fill-white" />
            Go Pro
          </button>
        )}

        <button className="p-2.5 text-gray-400 hover:text-black hover:bg-gray-50 rounded-xl transition-all relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-orange-500 rounded-full border border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-2 md:pl-4 border-l border-gray-100">
          <div className="hidden text-right md:block">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 leading-none mb-1">Creator</p>
            <p className="text-xs font-bold text-gray-900 leading-none truncate max-w-[100px]">{profile.displayName}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-100 overflow-hidden shrink-0 relative shadow-sm">
            <Image 
              src={profile.avatarUrl} 
              alt="Avatar" 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
