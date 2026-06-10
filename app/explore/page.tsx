'use client';

import { motion } from 'motion/react';
import { Search, Grid, Layout, Heart, Eye, Filter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const categories = ['All', 'Artists', 'Gamer', 'Tech', 'Music', 'Fashion', 'Business'];

const profiles = [
  { id: 1, name: 'Alex Rivera', username: 'arivera', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop', category: 'Fashion', views: '2.4k', likes: 142 },
  { id: 2, name: 'Lunar Beats', username: 'lunar', image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop', category: 'Music', views: '8.1k', likes: 520 },
  { id: 3, name: 'Tech Insight', username: 'ti_official', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop', category: 'Tech', views: '1.2k', likes: 89 },
  { id: 4, name: 'Sarah Chen', username: 'schen', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop', category: 'Artists', views: '3.5k', likes: 210 },
  { id: 5, name: 'Game Flow', username: 'gf_live', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070&auto=format&fit=crop', category: 'Gamer', views: '12.4k', likes: 1100 },
  { id: 6, name: 'Vogue Daily', username: 'vogue', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2076&auto=format&fit=crop', category: 'Fashion', views: '50k', likes: 4500 },
];

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">L</div>
            <span className="font-display font-black text-xl tracking-tighter">LINKDA</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/pricing" className="text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100">Pricing</Link>
            <Link href="/explore" className="text-xs font-black uppercase tracking-widest text-black underline underline-offset-8">Explore</Link>
          </div>
          <Link href="/login" className="text-sm font-bold hover:opacity-70 transition-opacity">Login</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-6">Discover the best creators.</h1>
            <p className="text-gray-500 font-medium text-lg leading-relaxed">
              Explore thousands of pages built by artists, builders, and icons around the world.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search username..." 
                className="pl-11 pr-6 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-black focus:border-black w-64 shadow-sm"
              />
            </div>
            <button className="p-3.5 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-12 no-scrollbar">
          {categories.map((cat, i) => (
            <button 
              key={cat}
              className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                i === 0 ? 'bg-black text-white shadow-lg' : 'bg-white border border-gray-200 text-gray-500 hover:border-black hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {profiles.map((profile, i) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <Image 
                  src={profile.image} 
                  alt={profile.name} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                <div className="absolute top-6 left-6 flex gap-2">
                   <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-white border border-white/20">
                     {profile.category}
                   </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform">
                   <h3 className="text-xl font-display font-black mb-1">{profile.name}</h3>
                   <p className="text-sm font-bold opacity-70 tracking-wider">@{profile.username}</p>
                </div>
              </div>

              <div className="p-6 flex items-center justify-between border-t border-gray-50">
                 <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                       <Eye className="w-4 h-4 text-gray-300" />
                       <span className="text-xs font-black text-gray-500">{profile.views}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <Heart className="w-4 h-4 text-gray-300 fill-gray-300 group-hover:text-red-500 group-hover:fill-red-500 transition-colors" />
                       <span className="text-xs font-black text-gray-500">{profile.likes}</span>
                    </div>
                 </div>
                 <Link 
                    href={`/signup`}
                    className="p-2.5 bg-black text-white rounded-lg hover:scale-110 active:scale-95 transition-all shadow-lg"
                 >
                    <Grid className="w-4 h-4" />
                 </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-20 text-center">
           <button className="px-10 py-5 bg-white border border-gray-200 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-black transition-all shadow-sm">
             Load More Creators
           </button>
        </div>
      </main>

      <footer className="mt-40 border-t border-gray-100 bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-display font-black mb-8">Ready to build your own?</h2>
            <Link href="/signup" className="px-10 py-5 bg-black text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:translate-y-[-2px] transition-all shadow-2xl inline-block">
              Free Sign Up
            </Link>
        </div>
      </footer>
    </div>
  );
}
