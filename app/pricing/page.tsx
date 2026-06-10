'use client';

import { motion } from 'motion/react';
import { Check, Star, Zap, Globe } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Free',
    price: '₹0',
    description: 'Perfect for getting started.',
    features: ['Unlimited Links', 'Basic Analytics', 'Standard Themes', 'QR Code Generation'],
    cta: 'Get Started',
    popular: false,
    color: 'bg-gray-50',
    icon: Globe
  },
  {
    name: 'Pro',
    price: '₹799',
    description: 'For creators who want more power.',
    features: ['Everything in Free', 'Advanced Analytics', 'Social Media Embeds', 'Priority Support', 'No Branding'],
    cta: 'Start Free Trial',
    popular: true,
    color: 'bg-black text-white',
    icon: Zap
  }
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">L</div>
          <span className="font-display font-black text-xl tracking-tighter">LINKDA</span>
        </Link>
        <Link href="/login" className="text-sm font-bold hover:opacity-70 transition-opacity">Login</Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="inline-block px-4 py-1.5 bg-purple-50 text-purple-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">Pricing Plans</span>
          <h1 className="text-5xl md:text-6xl font-display font-black tracking-tight mb-6">Simple, transparent pricing.</h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-medium">
            Choose the plan that&apos;s right for your brand. No hidden fees, cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 rounded-[2.5rem] text-left border border-gray-100 flex flex-col shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden ${plan.color}`}
            >
              {plan.popular && (
                <div className="absolute top-6 right-6">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
                    <Star className="w-3 h-3 fill-current" />
                    Popular
                  </span>
                </div>
              )}
              
              <div className="mb-8">
                <plan.icon className="w-10 h-10 mb-6" />
                <h3 className="text-xl font-display font-black mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-display font-black">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="opacity-60 text-sm font-bold">/mo</span>}
                </div>
                <p className="mt-4 text-sm opacity-60 font-medium">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.popular ? 'bg-white/20' : 'bg-green-100'}`}>
                      <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-green-600'}`} />
                    </div>
                    <span className="text-sm font-bold">{feature}</span>
                  </div>
                ))}
              </div>

              <Link 
                href="/signup"
                className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest text-center transition-all active:scale-95 shadow-lg ${
                  plan.popular ? 'bg-white text-black hover:bg-gray-100' : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* FAQ Preview */}
        <div className="mt-40 max-w-3xl mx-auto border-t border-gray-100 pt-32">
          <h2 className="text-3xl font-display font-black mb-12">Common Questions</h2>
          <div className="space-y-12 text-left">
            {[
              { q: 'Can I change plans anytime?', a: 'Yes, you can upgrade, downgrade, or cancel your subscription at any time from your dashboard.' },
              { q: 'Are there any hidden transaction fees?', a: 'None. We don’t take a cut of your sales or links. You keep 100% of what you earn.' }
            ].map((faq, i) => (
              <div key={i}>
                <h4 className="text-lg font-bold mb-3">{faq.q}</h4>
                <p className="text-gray-500 font-medium leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-black text-sm">L</div>
            <span className="font-display font-black text-xl tracking-tighter">LINKDA</span>
          </div>
          <div className="flex gap-10">
            <Link href="/" className="text-xs font-black uppercase tracking-widest opacity-40 hover:opacity-100">Home</Link>
            <Link href="/pricing" className="text-xs font-black uppercase tracking-widest opacity-40 hover:opacity-100">Pricing</Link>
            <Link href="/explore" className="text-xs font-black uppercase tracking-widest opacity-40 hover:opacity-100">Explore</Link>
          </div>
          <p className="text-[10px] font-bold text-gray-400">© 2026 LINKDA INC. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
}
