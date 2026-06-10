'use client';

import Link from 'next/link';
import { Zap, ArrowLeft, Chrome } from 'lucide-react';
import { motion } from 'motion/react';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-black transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to home
      </Link>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-200 shadow-xl">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="p-3 bg-black text-white rounded-2xl mb-6">
              <Zap className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-display font-bold tracking-tight mb-2">Welcome back</h1>
            <p className="text-gray-500 text-sm font-medium">Log in to manage your LinkDa profile.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="name@example.com"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Password</label>
                <button className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black">Forgot?</button>
              </div>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-1 focus:ring-black focus:border-black outline-none transition-all"
              />
            </div>

            <Link 
              href="/dashboard"
              className="block w-full py-4 bg-black text-white rounded-2xl font-bold text-sm text-center shadow-lg hover:shadow-xl active:scale-95 transition-all"
            >
              Sign In
            </Link>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
                <span className="bg-white px-4 text-gray-300">Or continue with</span>
              </div>
            </div>

            <button className="w-full py-4 border-2 border-gray-100 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm hover:border-black transition-all">
              <Chrome className="w-5 h-5" />
              Google
            </button>
          </div>

          <p className="mt-10 text-center text-sm font-medium text-gray-500">
            Don&apos;t have an account? {' '}
            <Link href="/signup" className="text-black font-bold hover:underline underline-offset-4">Sign up for free</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
