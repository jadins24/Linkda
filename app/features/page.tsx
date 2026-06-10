'use client';

import { motion } from 'motion/react';
import { 
  Zap, 
  BarChart3, 
  Palette, 
  Globe, 
  Smartphone, 
  Layout, 
  Search, 
  Shield, 
  Clock, 
  MousePointer2 
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'Visual Editor',
    desc: 'Customize every detail of your page with our intuitive drag-and-drop editor. No technical skills required.',
    icon: Palette,
    color: 'text-pink-500',
    bg: 'bg-pink-50'
  },
  {
    title: 'Real-time Analytics',
    desc: 'Understand your audience with detailed insights into views, clicks, and conversion rates over time.',
    icon: BarChart3,
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    title: 'Content Embeds',
    desc: 'Directly embed TikToks, YouTube videos, Instagram posts, and music from Spotify or Apple Music.',
    icon: Layout,
    color: 'text-purple-500',
    bg: 'bg-purple-50'
  },
  {
    title: 'Custom Domains',
    desc: 'Level up your branding by connecting your propia domain name to your bio page.',
    icon: Globe,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50'
  },
  {
    title: 'SEO Optimized',
    desc: 'Rank higher in search results with our built-in SEO tools and ultra-fast page speeds.',
    icon: Search,
    color: 'text-amber-500',
    bg: 'bg-amber-50'
  },
  {
    title: 'Mobile First',
    desc: 'Your page will look stunning on every device, from the smallest phone to the largest desktop.',
    icon: Smartphone,
    color: 'text-sky-500',
    bg: 'bg-sky-50'
  }
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between border-b border-gray-50">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">L</div>
          <span className="font-display font-black text-xl tracking-tighter">LINKDA</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/explore" className="text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100">Explore</Link>
          <Link href="/pricing" className="text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100">Pricing</Link>
          <Link href="/features" className="text-xs font-black uppercase tracking-widest text-black border-b-2 border-black pb-1">Features</Link>
        </div>
        <Link href="/login" className="text-sm font-bold hover:opacity-70 transition-opacity">Login</Link>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">Capabilities</span>
            <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight mb-8">
              Everything you need <br /> to grow your <span className="text-gray-400">reach.</span>
            </h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium mb-12">
              From analytics to custom branding, we&apos;ve built the most powerful bio link tool on the market.
            </p>
            <div className="flex justify-center gap-4">
               <Link href="/signup" className="px-10 py-5 bg-black text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-all shadow-2xl">
                 Start Building
               </Link>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="bg-gray-50/50 py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-10 rounded-[2.5rem] border border-gray-100 hover:shadow-2xl transition-all group"
                >
                  <div className={`w-16 h-16 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500`}>
                    <f.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-display font-black mb-4">{f.title}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed italic opacity-80 group-hover:opacity-100">&quot;{f.desc}&quot;</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Detail Sections */}
        <section className="py-40">
           <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                 <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl w-fit mb-8">
                   <Zap className="w-8 h-8" />
                 </div>
                 <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-6">Designed for velocity.</h2>
                 <p className="text-gray-500 font-medium text-lg leading-relaxed mb-10">
                   Page speed matters. LinkDa profiles load in less than 200ms anywhere in the world, ensuring you never lose a click to a slow loading screen.
                 </p>
                 <div className="space-y-6">
                    {[
                      { l: 'Edge Content Delivery', icon: Shield },
                      { l: 'Zero Cumulative Layout Shift', icon: Clock },
                      { l: 'Instant Hover Previews', icon: MousePointer2 },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                         <item.icon className="w-5 h-5 text-purple-500" />
                         <span className="font-bold text-sm tracking-tight">{item.l}</span>
                      </div>
                    ))}
                 </div>
              </motion.div>
              <div className="relative aspect-square">
                 <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-50 rounded-[4rem] -rotate-6" />
                 <div className="absolute inset-0 bg-white border-2 border-gray-100 rounded-[4rem] shadow-2xl flex items-center justify-center overflow-hidden">
                    <div className="w-4/5 h-4/5 bg-gray-50 rounded-3xl border border-dashed border-gray-300 flex items-center justify-center text-gray-300">
                       <Zap className="w-20 h-20 animate-pulse" />
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Final CTA */}
        <section className="bg-black text-white py-32 overflow-hidden relative">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] bg-purple-500/10 rounded-full blur-[120px]" />
           <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
              <h2 className="text-5xl md:text-7xl font-display font-black tracking-tight mb-10">Sign up and ship today.</h2>
              <Link href="/signup" className="px-12 py-6 bg-white text-black rounded-3xl font-black text-xl uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl">
                Get Started Free
              </Link>
           </div>
        </section>
      </main>

      <footer className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-2">
             <div className="w-6 h-6 bg-black text-white rounded-md flex items-center justify-center font-black text-[10px]">L</div>
             <span className="font-display font-black text-sm tracking-tighter">LINKDA</span>
           </div>
           <p className="text-[10px] font-bold text-gray-300 tracking-[0.2em] uppercase">Built for creators by creators.</p>
        </div>
      </footer>
    </div>
  );
}
