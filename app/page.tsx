'use client';

import { ArrowRight, Check, Star, Zap, Globe, Smartphone, BarChart3, Palette, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
      {/* Promo Banner */}
      <div className="bg-black text-white py-2 px-6 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] relative z-[60]">
        <span>✨ Celebrate independence with up to 50% off Pro</span>
        <div className="w-1 h-1 bg-white/30 rounded-full" />
        <Link href="#pricing" className="underline hover:text-amber-400 transition-colors">Claim Offer</Link>
      </div>

      {/* Sticky Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-black text-white rounded-lg">
               <Zap className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">LinkDa</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-gray-500">
            <Link href="/features" className="hover:text-black transition-colors">Features</Link>
            <Link href="/explore" className="hover:text-black transition-colors">Explore</Link>
            <Link href="/themes" className="hover:text-black transition-colors">Themes</Link>
            <Link href="/pricing" className="hover:text-black transition-colors">Pricing</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:block text-sm font-bold uppercase tracking-wider text-gray-400 hover:text-black transition-colors">Login</Link>
            <Link 
              href="/signup"
              className="hidden sm:block px-5 py-2.5 bg-black text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform"
            >
              Get Started
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 bg-gray-50 rounded-xl text-black"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 pt-32 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8">
              {[
                { name: 'Explore', href: '/explore' },
                { name: 'Themes', href: '/themes' },
                { name: 'Pricing', href: '/pricing' },
                { name: 'Login', href: '/login' },
                { name: 'Signup', href: '/signup' },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-4xl font-display font-bold tracking-tighter hover:text-gray-400 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <Link 
                href="/signup"
                className="mt-4 px-10 py-5 bg-black text-white rounded-2xl text-xl font-bold text-center"
              >
                Create your link
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-purple-100/50 to-blue-100/50 rounded-full blur-[120px] -z-10 animate-pulse" />
        
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full text-xs font-bold uppercase tracking-widest text-gray-500 mb-8 animate-fade-in">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          The #1 Choice for Modern Creators
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-bold tracking-tighter mb-8 max-w-4xl leading-[0.95]">
          Your whole digital identity, <span className="text-gray-400">in one smart link.</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-500 max-w-2xl mb-12 font-medium">
          Create a professional landing page in minutes. Showcase your work, social links, products, 
          and more with the world&apos;s most customizable bio link tool.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-24">
          <Link 
            href="/signup"
            className="px-10 py-5 bg-black text-white rounded-2xl text-lg font-bold flex items-center gap-2 hover:translate-y-[-2px] transition-all shadow-2xl shadow-gray-300"
          >
            Claim your link
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="/themes"
            className="px-10 py-5 border-2 border-gray-100 bg-white rounded-2xl text-lg font-bold hover:border-black transition-all text-center"
          >
            View Templates
          </Link>
        </div>

        {/* Dashboard Preview Asset */}
        <div className="relative w-full max-w-5xl aspect-[16/9] bg-white rounded-3xl border border-gray-200 shadow-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <Image 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
            alt="Dashboard Preview" 
            fill 
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-20 h-20 bg-white/90 backdrop-blur-xl rounded-full flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                <Zap className="w-8 h-8 fill-black" />
             </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-32 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { step: '01', title: 'Claim your URL', desc: 'Secure your unique username in seconds. It’s your permanent home on the web.' },
              { step: '02', title: 'Add your content', desc: 'Links, social feeds, videos, and music. Everything your audience needs to find you.' },
              { step: '03', title: 'Design & Ship', desc: 'Customize colors, fonts, and layouts to match your brand perfectly.' },
            ].map((s) => (
              <div key={s.step} className="group">
                <span className="text-6xl font-display font-black text-gray-100 group-hover:text-black transition-colors block mb-4">{s.step}</span>
                <h3 className="text-2xl font-display font-bold mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="bg-gray-50 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold tracking-tight mb-4">Everything you need to grow</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Powerful tools designed for the modern creator economy.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-white p-10 rounded-[2.5rem] border border-gray-200 hover:shadow-xl transition-all">
               <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
                 <Palette className="w-7 h-7" />
               </div>
               <h3 className="text-2xl font-display font-bold mb-4">Ultra Customizable</h3>
               <p className="text-gray-500 text-sm leading-relaxed">
                 Match your personal brand perfectly with custom fonts, colors, themes, and layouts. No code required.
               </p>
             </div>
             <div className="bg-white p-10 rounded-[2.5rem] border border-gray-200 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-8">
                  <BarChart3 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">Deep Analytics</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Track every click, view, and conversion. Understand exactly where your audience is coming from.
                </p>
             </div>
             <div className="bg-white p-10 rounded-[2.5rem] border border-gray-200 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-8">
                  <Globe className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">Custom Domains</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Connect your own domain name (e.g., links.yourname.com) for a fully professional branded experience.
                </p>
             </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-4">Simple, transparent pricing</h2>
          <p className="text-gray-500 mb-16 max-w-xl mx-auto">Start for free and upgrade as your audience grows.</p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white p-12 rounded-[3rem] border border-gray-200 flex flex-col items-start text-left hover:border-black transition-colors">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Free</span>
              <h3 className="text-3xl font-display font-bold mb-4">Seed</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">₹0</span>
                <span className="text-gray-400 text-sm font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-3 text-sm font-medium text-gray-600">
                  <Check className="w-4 h-4 text-green-500" />
                  Unlimited Links
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-gray-600">
                  <Check className="w-4 h-4 text-green-500" />
                  Basic Themes
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-gray-600">
                  <Check className="w-4 h-4 text-green-500" />
                  Click Analytics (7 days)
                </li>
              </ul>
              <Link href="/dashboard" className="w-full py-4 text-center border-2 border-gray-100 rounded-2xl font-bold text-sm hover:border-black transition-all">
                Get Started
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="bg-black p-12 rounded-[3rem] border border-black flex flex-col items-start text-left text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-6 right-6 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest">Most Popular</div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Premium</span>
              <h3 className="text-3xl font-display font-bold mb-4 text-white">Pro</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">₹749</span>
                <span className="text-white/40 text-sm font-medium">/month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-3 text-sm font-medium text-gray-300">
                  <Check className="w-4 h-4 text-white" />
                  Custom Domains
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-gray-300">
                  <Check className="w-4 h-4 text-white" />
                  Advanced Themes & Fonts
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-gray-300">
                  <Check className="w-4 h-4 text-white" />
                  Full Analytics History
                </li>
                <li className="flex items-center gap-3 text-sm font-medium text-gray-300">
                  <Check className="w-4 h-4 text-white" />
                  AI Writing Assistant
                </li>
              </ul>
              <Link href="/dashboard" className="w-full py-4 text-center bg-white text-black rounded-2xl font-bold text-sm hover:scale-105 transition-transform">
                Go Pro Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof CTA */}
      <section className="py-32 flex flex-col items-center text-center px-6">
        <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-8">Ready to unify your brand?</h2>
        <p className="text-gray-500 text-lg mb-12 max-w-xl">Join 50,000+ creators who trust LinkDa to manage their online presence.</p>
        <Link 
          href="/signup"
          className="px-12 py-6 bg-black text-white rounded-3xl text-xl font-bold hover:scale-105 transition-transform shadow-2xl shadow-gray-400"
        >
          Create your bio link now
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-xs font-bold uppercase tracking-widest text-gray-400">
          <div className="flex items-center gap-2 text-black">
            <Zap className="w-4 h-4" />
            LinkDa
          </div>
          <div className="flex items-center gap-8">
            <span>© 2026 Digital Identity Inc.</span>
            <Link href="#" className="hover:text-black">Privacy</Link>
            <Link href="#" className="hover:text-black">Terms</Link>
          </div>
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">TW</div>
             <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center">IG</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
