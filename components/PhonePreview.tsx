'use client';

import { useStore } from '@/lib/store';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function PhonePreview() {
  const { profile } = useStore();

  if (!profile) return null;

  const { theme } = profile;

  const buttonStyles = {
    rounded: 'rounded-xl',
    square: 'rounded-none',
    pill: 'rounded-full',
    shadow: 'rounded-xl shadow-lg',
  };

  const fontStyles = {
    sans: 'font-sans',
    display: 'font-display',
    mono: 'font-mono',
  };

  return (
    <div className="flex justify-center items-start sticky top-24">
      {/* Phone Frame */}
      <div className="w-[320px] h-[640px] bg-black rounded-[3rem] p-3 shadow-2xl relative border-[8px] border-gray-900 overflow-hidden">
        {/* Screen */}
        <div 
          className={`w-full h-full rounded-[2.2rem] overflow-y-auto overflow-x-hidden ${fontStyles[theme.fontFamily]} scrollbar-hide py-10 px-4 relative bg-cover bg-center`}
          style={{ 
            backgroundColor: theme.backgroundColor, 
            color: theme.textColor,
            backgroundImage: theme.backgroundImage ? `url(${theme.backgroundImage})` : 'none'
          }}
        >
          {theme.backgroundImage && <div className="absolute inset-0 bg-black/40 z-0" />}
          
          <div className="flex flex-col items-center relative z-10">
            {/* Header */}
            <div className="relative w-16 h-16 mb-3 rounded-full overflow-hidden border-2 border-white shadow-sm">
              <Image 
                src={profile.avatarUrl} 
                alt="Preview" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <h2 className="text-sm font-bold mb-1 tracking-tight">@{profile.username}</h2>
            <p className="text-[10px] text-center opacity-80 leading-tight mb-6 px-4">{profile.bio}</p>

            {/* Links */}
            <div className="w-full space-y-3">
              {profile.links.filter(l => l.active).map((link) => (
                <div
                  key={link.id}
                  className={`block w-full p-3 text-center text-xs font-semibold ${buttonStyles[theme.buttonStyle]}`}
                  style={{ 
                    backgroundColor: theme.buttonColor, 
                    color: theme.buttonTextColor 
                  }}
                >
                  <div className="flex items-center justify-between px-2">
                    <div className="w-3" />
                    <span>{link.title}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-10 opacity-30 text-[8px] font-bold uppercase tracking-tighter">
            LinkDa
            </div>
          </div>
        </div>
        
        {/* Camera Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10" />
      </div>
    </div>
  );
}
