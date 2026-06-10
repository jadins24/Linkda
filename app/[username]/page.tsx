'use client';

import { useParams } from 'next/navigation';
import { useStore } from '@/lib/store';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { ExternalLink, Share2, Youtube, Instagram, Twitter, Github, Linkedin, Facebook, Play, Grid, LinkIcon, Music, Zap, LayoutGrid, Heart, Eye, Star } from 'lucide-react';
import { useState } from 'react';

const getSocialIcon = (url: string) => {
  const u = url.toLowerCase();
  if (u.includes('youtube.com') || u.includes('youtu.be')) return <Youtube className="w-5 h-5" />;
  if (u.includes('instagram.com')) return <Instagram className="w-5 h-5" />;
  if (u.includes('twitter.com') || u.includes('x.com')) return <Twitter className="w-5 h-5" />;
  if (u.includes('github.com')) return <Github className="w-5 h-5" />;
  if (u.includes('linkedin.com')) return <Linkedin className="w-5 h-5" />;
  if (u.includes('facebook.com')) return <Facebook className="w-5 h-5" />;
  if (u.includes('tiktok.com')) return <Play className="w-5 h-5" />;
  return <ExternalLink className="w-5 h-5" />;
};

const getYouTubeEmbedUrl = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
};

const getTikTokEmbedUrl = (url: string) => {
  const match = url.match(/video\/(\d+)/);
  return match ? `https://www.tiktok.com/embed/v2/${match[1]}` : null;
};

export default function PublicProfile() {
  const { username } = useParams();
  const { profile, isLoading } = useStore();
  const [activeTab, setActiveTab] = useState<'links' | 'gallery' | 'activity'>('links');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-black"></div>
      </div>
    );
  }

  if (!profile) return null;

  const { theme } = profile;

  const buttonStyles = {
    rounded: 'rounded-2xl',
    square: 'rounded-none',
    pill: 'rounded-full',
    shadow: 'rounded-2xl shadow-xl shadow-black/5 hover:shadow-black/10',
  };

  const fontStyles = {
    sans: 'font-sans',
    display: 'font-display',
    mono: 'font-mono',
  };

  const tabs = [
    { id: 'links', label: 'Links', icon: LinkIcon },
    { id: 'gallery', label: 'Gallery', icon: LayoutGrid },
    { id: 'activity', label: 'Activity', icon: Zap },
  ];

  return (
    <div 
      className={`min-h-screen ${fontStyles[theme.fontFamily]} py-16 px-4 relative bg-cover bg-center overflow-x-hidden transition-colors duration-700`}
      style={{ 
        backgroundColor: theme.backgroundColor, 
        color: theme.textColor,
        backgroundImage: theme.backgroundImage ? `url(${theme.backgroundImage})` : 'none'
      }}
    >
      {theme.backgroundImage && <div className="absolute inset-0 bg-black/50 z-0 backdrop-blur-sm" />}
      
      <div className="max-w-xl mx-auto flex flex-col items-center relative z-10">
        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <div className="relative w-28 h-28 mb-6 group">
            <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl group-hover:bg-white/40 transition-colors" />
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/50 shadow-2xl">
              <Image 
                src={profile.avatarUrl} 
                alt={profile.displayName} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <h1 className="text-3xl font-display font-black mb-2 tracking-tight drop-shadow-sm">{profile.displayName}</h1>
          <p className="text-sm opacity-90 font-bold mb-4 tracking-wider uppercase">@{profile.username}</p>
          <p className="text-base opacity-80 max-w-sm font-medium leading-relaxed drop-shadow-sm">{profile.bio}</p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="w-full flex items-center justify-center gap-1 p-1.5 bg-black/10 backdrop-blur-xl rounded-full mb-10 border border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === tab.id 
                ? 'bg-white text-black shadow-lg shadow-black/5 translate-y-[-1px]' 
                : 'opacity-60 hover:opacity-100 hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:block">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Sections */}
        <AnimatePresence mode="wait">
          {activeTab === 'links' && (
            <motion.div 
              key="links"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full space-y-4"
            >
              {profile.links.filter(l => l.active).map((link, index) => {
                if (link.type === 'embed') {
                  const youtubeUrl = getYouTubeEmbedUrl(link.url);
                  const tiktokUrl = getTikTokEmbedUrl(link.url);
                  const instagramEmbedUrl = link.url.includes('instagram.com') ? `${link.url.split('?')[0]}embed` : null;

                  return (
                    <motion.div
                      key={link.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="w-full space-y-3"
                    >
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 ml-4">{link.title}</p>
                      <div className={`overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl transition-all hover:border-white/40 ${buttonStyles[theme.buttonStyle]}`}>
                        {youtubeUrl ? (
                          <iframe
                            src={youtubeUrl}
                            className="w-full aspect-video"
                            allowFullScreen
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          />
                        ) : tiktokUrl ? (
                          <iframe src={tiktokUrl} className="w-full h-[600px]" allowFullScreen />
                        ) : instagramEmbedUrl ? (
                          <iframe src={instagramEmbedUrl} className="w-full min-h-[450px]" allowFullScreen />
                        ) : (
                          <div className="p-12 text-center flex flex-col items-center gap-4">
                            <Play className="w-10 h-10 opacity-30" />
                            <p className="text-sm font-bold opacity-60">Unable to load preview.</p>
                            <a href={link.url} target="_blank" className="text-xs font-black uppercase tracking-widest px-4 py-2 bg-white/10 rounded-lg">Open Link</a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                }

                return (
                  <motion.a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`group block w-full p-5 text-center transition-all hover:scale-[1.02] active:scale-[0.98] ${buttonStyles[theme.buttonStyle]}`}
                    style={{ 
                      backgroundColor: theme.buttonColor, 
                      color: theme.buttonTextColor 
                    }}
                  >
                    <div className="flex items-center justify-between px-2">
                      <div className="w-10 h-10 flex items-center justify-center shrink-0 bg-white/10 rounded-xl group-hover:scale-110 transition-transform">
                        {getSocialIcon(link.url)}
                      </div>
                      <span className="font-bold text-base tracking-tight">{link.title}</span>
                      <div className="w-10 h-10 flex items-center justify-center opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                        <ExternalLink className="w-5 h-5" />
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div 
              key="gallery"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full grid grid-cols-2 gap-4"
            >
              {[
                "https://images.unsplash.com/photo-1516280440614-37939bbacd67?q=80&w=2070&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=2029&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1561359313-0639aad49ca6?q=80&w=2070&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop",
              ].map((img, i) => (
                <div key={i} className="aspect-square relative rounded-3xl overflow-hidden border-2 border-white/20 shadow-xl group cursor-pointer hover:border-white transition-all">
                  <Image src={img} alt="Work" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'activity' && (
            <motion.div 
              key="activity"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full space-y-4"
            >
              <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] border border-white/20 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-green-500/30">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Live Stats
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-3xl font-display font-black drop-shadow-sm">4.2k</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Views</p>
                  </div>
                  <div>
                    <p className="text-3xl font-display font-black drop-shadow-sm">840</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Clicks</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-3xl p-6 border border-white/10 space-y-4">
                <p className="text-xs font-black uppercase tracking-widest opacity-40">Recent Milestones</p>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                     <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                   </div>
                   <div className="flex-1">
                     <p className="text-sm font-bold">1,000 Verified Clicks</p>
                     <p className="text-xs opacity-60">Achieved 2 days ago</p>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                     <Zap className="w-5 h-5 text-purple-500 fill-purple-500" />
                   </div>
                   <div className="flex-1">
                     <p className="text-sm font-bold">Top 1% Creator</p>
                     <p className="text-xs opacity-60">In the Design category</p>
                   </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Branding */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          className="mt-20 flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em]">
            <span className="p-1.5 bg-white text-black rounded-lg shadow-sm">LINK</span>
            <span className="text-white">DA</span>
          </div>
          <button className="text-[10px] font-black uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity border-b border-transparent hover:border-white">
            Create your own bio page
          </button>
        </motion.div>
      </div>
      
      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="p-5 bg-white/10 backdrop-blur-2xl rounded-[1.5rem] border border-white/20 shadow-2xl hover:bg-white/20 transition-all hover:scale-110 active:scale-95 group">
          <Share2 className="w-6 h-6 text-white" />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Share Page</span>
        </button>
      </div>
    </div>
  );
}
