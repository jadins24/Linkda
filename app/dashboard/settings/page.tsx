'use client';

import { useStore } from '@/lib/store';
import { User, Mail, Camera, Save, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

export default function SettingsPage() {
  const { profile, saveProfile } = useStore();
  const [isSaving, setIsSaving] = useState(false);

  if (!profile) return null;

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
    }, 800);
  };

  return (
    <div className="space-y-10 pb-32">
      <header>
        <p className="text-gray-500 text-sm font-medium">Manage your professional profile info.</p>
      </header>

      <section className="bg-white p-8 md:p-12 rounded-[2.5rem] border border-gray-200 shadow-sm space-y-12">
        {/* Profile Picture */}
        <div className="flex flex-col md:flex-row md:items-center gap-8">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-50 shadow-inner">
              <Image 
                src={profile.avatarUrl} 
                alt="Avatar" 
                fill 
                className="object-cover transition-opacity group-hover:opacity-50"
                referrerPolicy="no-referrer"
              />
            </div>
            <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-6 h-6 text-white" />
            </button>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">Profile Photo</h3>
            <p className="text-sm text-gray-500 mb-4">Recommended size: 200x200px</p>
            <div className="flex gap-2">
              <button 
                onClick={() => saveProfile({...profile, avatarUrl: `https://picsum.photos/seed/${Math.random()}/200/200`})}
                className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors"
              >
                Change Random
              </button>
              <button className="px-4 py-2 text-red-500 text-xs font-bold hover:bg-red-50 rounded-xl transition-colors">
                Remove
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Username */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Username</label>
            <div className="flex">
              <span className="flex items-center px-4 bg-gray-50 border border-r-0 border-gray-200 rounded-l-2xl text-gray-400 font-medium text-sm">
                onelink.pro/
              </span>
              <input 
                type="text" 
                value={profile.username}
                onChange={(e) => saveProfile({...profile, username: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, '')})}
                className="w-full p-4 border border-gray-200 rounded-r-2xl text-sm focus:ring-0 focus:border-black transition-colors" 
              />
            </div>
          </div>

          {/* Display Name */}
          <div className="space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Display Name</label>
             <input 
               type="text" 
               value={profile.displayName}
               onChange={(e) => saveProfile({...profile, displayName: e.target.value})}
               className="w-full p-4 border border-gray-200 rounded-2xl text-sm focus:ring-0 focus:border-black transition-colors" 
             />
          </div>

          {/* Bio */}
          <div className="space-y-3 md:col-span-2">
             <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Bio</label>
             <textarea 
               value={profile.bio}
               onChange={(e) => saveProfile({...profile, bio: e.target.value})}
               rows={3}
               className="w-full p-4 border border-gray-200 rounded-2xl text-sm focus:ring-0 focus:border-black transition-colors resize-none" 
               placeholder="Tell the world about yourself..."
             />
             <p className="text-[10px] text-right text-gray-400 font-bold uppercase mt-1">{profile.bio.length} / 250</p>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-50 flex justify-end">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="px-8 py-4 bg-black text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-3 hover:translate-y-[-2px] transition-all shadow-xl active:scale-95 disabled:bg-gray-400 disabled:translate-y-0"
          >
            {isSaving ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {isSaving ? 'Saving Changes...' : 'Save Profile Settings'}
          </button>
        </div>
      </section>
    </div>
  );
}
