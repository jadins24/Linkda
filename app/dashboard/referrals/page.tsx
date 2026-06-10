'use client';

import { motion } from 'motion/react';
import { Gift, Copy, Share2, Users, TrendingUp, DollarSign } from 'lucide-react';
import { useState } from 'react';

export default function ReferralsPage() {
  const [copied, setCopied] = useState(false);
  const referralCode = 'LINKDA-CREATOR-99';

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://linkda.com/signup?ref=${referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-10 animate-fade-in">
      <header>
        <p className="text-gray-500 text-sm font-medium">Earn credit by inviting other creators to LinkDa.</p>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        {[
          { label: 'Total Earnings', value: '$120.00', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Referrals', value: '12', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Conversion Rate', value: '8.4%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
             <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6" />
             </div>
             <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
             <p className="text-3xl font-display font-black">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="bg-black text-white p-10 md:p-16 rounded-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 blur-[100px] rounded-full" />
        <div className="relative z-10 max-w-xl">
           <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
              <Gift className="w-8 h-8 text-purple-400" />
           </div>
           <h2 className="text-4xl font-display font-black mb-6">Invite a friend, <br /> get $10 credit.</h2>
           <p className="text-white/60 font-medium mb-10 leading-relaxed">
             Share your unique referral link with your community. When they sign up and upgrade to Pro, you&apos;ll both receive $10 in platform credit.
           </p>
           
           <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center justify-between overflow-hidden">
                 <span className="text-xs font-bold font-mono opacity-50 truncate mr-4">linkda.com/signup?ref={referralCode}</span>
                 <button 
                  onClick={handleCopy}
                  className="px-4 py-2 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
                 >
                   {copied ? 'Copied!' : 'Copy Link'}
                 </button>
              </div>
              <button className="p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all">
                 <Share2 className="w-6 h-6" />
              </button>
           </div>
        </div>
      </section>

      <section className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-gray-50 flex items-center justify-between">
           <h3 className="font-display font-black text-xl">Recent Referrals</h3>
           <button className="text-xs font-bold text-gray-400 hover:text-black">View All</button>
        </div>
        <div className="divide-y divide-gray-50">
           {[
             { name: 'Marcus Aurelius', date: '2 hours ago', status: 'Pending', reward: '$10' },
             { name: 'Steve Jobs', date: 'Yesterday', status: 'Completed', reward: '$10' },
             { name: 'Ada Lovelace', date: '3 days ago', status: 'Completed', reward: '$10' },
           ].map((ref, i) => (
             <div key={i} className="p-8 flex items-center justify-between group hover:bg-gray-50/50 transition-colors">
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center font-black text-xs">
                      {ref.name.split(' ').map(n => n[0]).join('')}
                   </div>
                   <div>
                      <p className="font-bold text-sm">{ref.name}</p>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{ref.date}</p>
                   </div>
                </div>
                <div className="flex items-center gap-8">
                   <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${ref.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'}`}>
                      {ref.status}
                   </span>
                   <span className="font-display font-black text-lg">{ref.reward}</span>
                </div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}
