'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Link as LinkIcon, Palette, BarChart3, Settings, Eye, Zap, QrCode, LogOut, Gift } from 'lucide-react';
import PhonePreview from '@/components/PhonePreview';
import { useStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Links', href: '/dashboard/links', icon: LinkIcon },
  { name: 'QR Code', href: '/dashboard/qrcode', icon: QrCode },
  { name: 'Themes', href: '/dashboard/themes', icon: Zap },
  { name: 'Appearance', href: '/dashboard/appearance', icon: Palette },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Referrals', href: '/dashboard/referrals', icon: Gift },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

import DashboardHeader from '@/components/DashboardHeader';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile } = useStore();
  const router = useRouter();

  const handleLogout = () => {
    // In a real app, you'd clear session/cookies here
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar Navigation (Desktop) */}
      <aside className="hidden md:flex w-64 bg-white border-r border-gray-200 px-4 py-8 flex-col fixed h-screen z-20">
        <div className="flex items-center gap-2 px-2 mb-10">
          <div className="p-1.5 bg-black text-white rounded-lg">
            <LinkIcon className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">LinkDa</span>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-gray-100 text-black shadow-sm' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-black' : 'text-gray-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100 space-y-2">
          <Link 
            href={`/${profile?.username || 'creator'}`}
            target="_blank"
            className="flex items-center justify-between w-full p-3 bg-gray-900 text-white rounded-xl hover:bg-black transition-colors shadow-lg shadow-gray-200"
          >
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span className="text-xs font-semibold tracking-wide uppercase">Preview Page</span>
            </div>
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 w-full p-3 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all text-xs font-bold uppercase tracking-widest"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <DashboardHeader />
        
        <main className="flex-1 p-4 md:p-10 mb-20 md:mb-0 flex flex-col lg:flex-row gap-10">
          <div className="flex-1 max-w-4xl">
            {children}
          </div>
          
          {/* Desktop Phone Preview */}
          <div className="hidden lg:block">
            <PhonePreview />
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around z-40 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        {navItems.slice(0, 5).map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center h-16 transition-all ${
                isActive ? 'text-black bg-gray-50' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <item.icon className={`w-6 h-6 ${isActive ? 'scale-110 stroke-[2.5px]' : 'stroke-[1.5px]'} transition-all`} />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
