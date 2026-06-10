'use client';

import { useStore } from '@/lib/store';
import { BarChart3, TrendingUp, Globe, Smartphone, MousePointer2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function AnalyticsPage() {
  const { profile } = useStore();

  if (!profile) return null;

  return (
    <div className="space-y-10 pb-32">
      <header>
        <p className="text-gray-500 text-sm font-medium">Deep dive into your audience engagement.</p>
      </header>

      {/* Traffic Overview */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <h3 className="font-bold text-lg">Traffic History</h3>
          <div className="flex gap-2">
            <div className="px-3 py-1 bg-gray-50 rounded-lg text-xs font-bold ring-1 ring-gray-100">7 Days</div>
            <div className="px-3 py-1 bg-black text-white rounded-lg text-xs font-bold shadow-lg">30 Days</div>
          </div>
        </div>
        
        {/* Mock Chart Visualization */}
        <div className="h-64 flex items-end justify-between gap-1 pb-2">
          {[40, 65, 45, 90, 75, 40, 60, 85, 30, 50, 45, 95, 100, 80, 65, 45, 90, 75, 40, 60, 85, 30, 50, 45, 95, 100, 80, 30, 50, 80].map((h, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: i * 0.02, duration: 0.5 }}
              className={`flex-1 rounded-t-sm transition-colors cursor-pointer ${h > 80 ? 'bg-black' : 'bg-gray-100 hover:bg-gray-200'}`}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] font-bold text-gray-300 uppercase tracking-widest pt-4 border-t border-gray-50">
          <span>May 1</span>
          <span>May 15</span>
          <span>Today</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Top Countries */}
        <section className="bg-white p-8 rounded-[2.5rem] border border-gray-200 shadow-sm">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Top Locations
          </h3>
          <div className="space-y-4">
            {[
              { country: 'India', code: 'IN', count: 1840, percent: 55 },
              { country: 'United States', code: 'US', count: 1240, percent: 30 },
              { country: 'United Kingdom', code: 'UK', count: 410, percent: 10 },
              { country: 'Germany', code: 'DE', count: 210, percent: 5 },
            ].map((loc) => (
              <div key={loc.code} className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span>{loc.country}</span>
                  <span className="text-gray-400">{loc.count}</span>
                </div>
                <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${loc.percent}%` }}
                    className="h-full bg-black/80 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Device Breakdown */}
        <section className="bg-white p-8 rounded-[2.5rem] border border-gray-200 shadow-sm">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            Device Analysis
          </h3>
          <div className="flex items-center justify-center p-4">
             <div className="grid grid-cols-2 gap-8 w-full">
               <div className="space-y-2">
                 <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                 </div>
                 <p className="text-2xl font-display font-bold">82%</p>
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Mobile</p>
               </div>
               <div className="space-y-2 text-right">
                  <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center ml-auto">
                     <MousePointer2 className="w-5 h-5" />
                  </div>
                  <p className="text-2xl font-display font-bold">18%</p>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Desktop</p>
               </div>
             </div>
          </div>
          <div className="mt-8 h-2 bg-gray-50 rounded-full overflow-hidden flex">
            <div className="h-full bg-black w-[82%]" />
            <div className="h-full bg-gray-200 w-[18%]" />
          </div>
        </section>
      </div>
    </div>
  );
}
