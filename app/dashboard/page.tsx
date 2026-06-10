'use client';

import { useStore } from '@/lib/store';
import { BarChart3, Users, MousePointer2, TrendingUp, Sparkles, Link as LinkIcon, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function DashboardPage() {
  const { profile } = useStore();

  if (!profile) return null;

  const stats = [
    { name: 'Total Views', value: '4,521', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Total Clicks', value: '1,284', icon: MousePointer2, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Click Rate', value: '28.4%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="space-y-10 pb-32">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-gray-500 text-sm font-medium">Check how your bio link is performing.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-white rounded-xl border border-gray-200 text-xs font-bold text-gray-500">
            Last 30 Days
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none mb-2">{stat.name}</p>
            <h3 className="text-3xl font-display font-bold tabular-nums">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Multipage Launch Checklist */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold">Launch Checklist</h3>
            <div className="px-2 py-1 bg-amber-50 text-amber-600 rounded text-[10px] font-black uppercase tracking-widest">
              60% Complete
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Set up bio & avatar', done: true },
              { label: 'Add 3+ social links', done: true },
              { label: 'Integrate content embed', done: true },
              { label: 'Set custom theme', done: false },
              { label: 'Connect custom domain', done: false },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl group transition-all hover:bg-gray-100">
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${item.done ? 'bg-black border-black' : 'border-gray-200'}`}>
                    {item.done && <BarChart3 className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`text-sm font-bold ${item.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{item.label}</span>
                </div>
                {!item.done && <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-black transition-colors" />}
              </div>
            ))}
          </div>
        </section>

        {/* AI Suggestions / CTA */}
        <section className="bg-black p-8 rounded-3xl text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-6">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-display font-bold mb-3 tracking-tight">AI Insights Outdated</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Update your profile information to get personalized AI suggestions on how to improve your click-through rate.
            </p>
            <Link href="/dashboard/settings" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl text-sm font-bold hover:scale-105 transition-transform">
              Complete Profile
            </Link>
          </div>
          {/* Decorative Elements */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        </section>
      </div>
    </div>
  );
}
