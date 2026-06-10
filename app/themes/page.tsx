'use client';

import { motion } from 'motion/react';
import { Palette, Sparkles, Layout, Zap, Smartphone, ExternalLink, Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const templates = [
  {
    name: 'The Minimalist',
    subtitle: 'Sarah Jenkins • Product Designer',
    desc: 'Perfect for clean, professional portfolios looking to highlights links with zero noise.',
    bg: '#ffffff',
    text: '#000000',
    button: '#000000',
    buttonText: '#ffffff',
    links: ['Portfolio 2026', 'Latest Case Study', 'Design Resources'],
    socials: 4,
    tags: ['Professional', 'Clean'],
    id: 'minimalist'
  },
  {
    name: 'Midnight Echo',
    subtitle: 'Neon Pulse • Electronic Producer',
    desc: 'A high-energy dark theme designed for musicians, artists, and late-night enthusiasts.',
    bg: '#0a0a0a',
    text: '#ffffff',
    button: '#ffffff',
    buttonText: '#000000',
    links: ['New Single Out Now', 'Summer Tour Dates', 'Official Merch'],
    socials: 5,
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop',
    tags: ['Music', 'Dark'],
    id: 'midnight'
  },
  {
    name: 'Golden Hour',
    subtitle: 'Aria Rose • Travel & Lifestyle',
    desc: 'Warm, airy tones that bring a soft editorial feel to your personal brand and storytelling.',
    bg: '#fffaf5',
    text: '#4a3728',
    button: '#ba9077',
    buttonText: '#ffffff',
    links: ['Italy Trip Guide', 'Skincare Routine', 'Shop My Outfits'],
    socials: 3,
    tags: ['Lifestyle', 'Editorial'],
    id: 'golden'
  },
  {
    name: 'Retro Future',
    subtitle: 'Cyber Glitch • Indie Developer',
    desc: 'Vibrant gradients and glassmorphism for those building at the edge of tech and design.',
    bg: '#0f172a',
    text: '#f8fafc',
    button: '#38bdf8',
    buttonText: '#ffffff',
    links: ['GitHub Portfolio', 'Build a Startup', 'Newsletter'],
    socials: 6,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop',
    tags: ['Tech', 'Vibrant'],
    id: 'retro'
  },
  {
    name: 'Botanica',
    subtitle: 'Rooted Studio • Interior Design',
    desc: 'Earth tone neutrals and organic shapes for wellness brands and sustainable businesses.',
    bg: '#fdfbf7',
    text: '#163300',
    button: '#2d4a22',
    buttonText: '#ffffff',
    links: ['Sustainability Report', 'Current Projects', 'Book a Consultation'],
    socials: 2,
    tags: ['Business', 'Organic'],
    id: 'botanica'
  }
];

export default function ThemesPage() {
  return (
    <div className="min-h-screen bg-white">
       {/* Navigation */}
       <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between border-b border-gray-50">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">L</div>
          <span className="font-display font-black text-xl tracking-tighter">LINKDA</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/features" className="text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100">Features</Link>
          <Link href="/explore" className="text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100">Explore</Link>
          <Link href="/themes" className="text-xs font-black uppercase tracking-widest text-black border-b-2 border-black pb-1">Templates</Link>
          <Link href="/pricing" className="text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100">Pricing</Link>
        </div>
        <Link href="/login" className="text-sm font-bold hover:opacity-70 transition-opacity">Login</Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <Sparkles className="w-3 h-3" />
              Creator Blueprints
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight mb-8">Templates for every <br /> <span className="text-gray-300">creative niche.</span></h1>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium">
              Start with a professionally crafted template and make it your own in minutes. Fully customizable, responsive, and blazing fast.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {templates.map((template, i) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div 
                className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-2xl transition-all mb-8 flex flex-col items-center justify-center p-8 bg-cover bg-center"
                style={{ 
                  backgroundColor: template.bg,
                  backgroundImage: template.image ? `url(${template.image})` : 'none',
                  color: template.text
                }}
              >
                {template.image && <div className="absolute inset-0 bg-black/30" />}
                
                {/* Full Mock Phone Preview with Demo Data */}
                <div className="w-full h-full bg-white/10 backdrop-blur-md rounded-[2rem] border border-white/20 p-6 flex flex-col gap-4 relative z-10 shadow-2xl overflow-hidden">
                   {/* Header */}
                   <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 mx-auto mb-3" />
                      <div className="h-4 w-3/4 mx-auto rounded-full bg-current opacity-20 mb-2" />
                      <div className="h-2 w-1/2 mx-auto rounded-full bg-current opacity-10" />
                   </div>

                   {/* Demo Links */}
                   <div className="mt-4 space-y-3">
                      {template.links.map((link, i) => (
                        <div 
                          key={i} 
                          className="h-10 w-full rounded-xl flex items-center justify-center text-[10px] font-black uppercase tracking-widest shadow-sm"
                          style={{ backgroundColor: template.button, color: template.buttonText }}
                        >
                          {link}
                        </div>
                      ))}
                   </div>

                   {/* Socials Placeholder */}
                   <div className="mt-8 flex justify-center gap-3">
                      {Array.from({ length: template.socials }).map((_, i) => (
                        <div key={i} className="w-6 h-6 rounded-lg bg-current opacity-10" />
                      ))}
                   </div>
                </div>

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                   <Link href="/signup" className="px-8 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform shadow-2xl">
                      Customize This
                      <ExternalLink className="w-4 h-4" />
                   </Link>
                </div>
              </div>
              
              <div className="px-2">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-display font-black">{template.name}</h3>
                    <p className="text-xs font-bold text-gray-400 mt-1">{template.subtitle}</p>
                  </div>
                  <div className="flex gap-2">
                    {template.tags.slice(0, 1).map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">{tag}</span>
                    ))}
                  </div>
                </div>
                <p className="text-gray-500 text-sm font-medium leading-relaxed italic opacity-80">&quot;{template.desc}&quot;</p>
              </div>
            </motion.div>
          ))}
        </div>


        {/* Feature Highlights */}
        <section className="mt-40 bg-gray-50 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-16">
           <div className="flex-1">
             <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8">
               <Palette className="w-8 h-8 text-black" />
             </div>
             <h2 className="text-4xl font-display font-black mb-6">Unmatched Customization</h2>
             <p className="text-gray-500 font-medium text-lg leading-relaxed mb-8">
               Unlike other bio link tools, we give you full control over every pixel. Change fonts, button shapes, background textures, and even add custom CSS for total brand alignment.
             </p>
             <div className="grid grid-cols-2 gap-6">
                {[
                  { l: 'Custom Fonts', i: Layout },
                  { l: 'Button Shapes', i: Smartphone },
                  { l: 'Logo Uploads', i: Heart },
                  { l: 'Glass Effects', i: Zap },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <item.i className="w-4 h-4 text-black" />
                    <span className="text-sm font-bold">{item.l}</span>
                  </div>
                ))}
             </div>
           </div>
           <div className="flex-1 w-full aspect-square relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-50 rounded-full blur-3xl opacity-50" />
              <div className="relative h-full bg-white border border-gray-100 rounded-[3rem] shadow-2xl flex items-center justify-center p-12 overflow-hidden">
                 <div className="w-full space-y-4">
                    <div className="h-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200" />
                    <div className="h-12 bg-black rounded-2xl" />
                    <div className="h-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200" />
                    <div className="grid grid-cols-2 gap-4">
                       <div className="h-24 bg-gray-50 rounded-2xl border border-dashed border-gray-200" />
                       <div className="h-24 bg-gray-50 rounded-2xl border border-dashed border-gray-200" />
                    </div>
                 </div>
              </div>
           </div>
        </section>
      </main>

      <footer className="mt-40 border-t border-gray-100 py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-display font-black mb-8 italic">&quot;The most beautiful link-in-bio tool.&quot;</h2>
            <Link href="/signup" className="px-10 py-5 bg-black text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:translate-y-[-2px] transition-all shadow-2xl inline-block">
              Start Building Now
            </Link>
        </div>
      </footer>
    </div>
  );
}
