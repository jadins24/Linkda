'use client';

import { useStore } from '@/lib/store';
import { Plus, GripVertical, Trash2, ExternalLink, Hash, ToggleLeft, ToggleRight, Video, BarChart3, Globe, Instagram, Youtube, Play, Twitter, Linkedin, Github, Facebook, Music } from 'lucide-react';
import { motion, Reorder } from 'motion/react';
import { useState } from 'react';

const getPlatformIcon = (iconName?: string) => {
  switch (iconName) {
    case 'youtube': return <Youtube className="w-4 h-4 text-red-500" />;
    case 'instagram': return <Instagram className="w-4 h-4 text-pink-500" />;
    case 'twitter': return <Twitter className="w-4 h-4 text-sky-500" />;
    case 'tiktok': return <Music className="w-4 h-4 text-black" />;
    case 'facebook': return <Facebook className="w-4 h-4 text-blue-600" />;
    case 'linkedin': return <Linkedin className="w-4 h-4 text-blue-700" />;
    case 'github': return <Github className="w-4 h-4 text-gray-900" />;
    default: return null;
  }
};

export default function LinksPage() {
  const { profile, addLink, addEmbed, updateLink, deleteLink, saveProfile } = useStore();

  if (!profile) return null;

  return (
    <div className="space-y-8 pb-32">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-gray-500 text-sm font-medium">Manage your links, socials, and embeds.</p>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <button 
            onClick={addLink}
            className="px-6 py-3 bg-black text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Add Link
          </button>
          <button 
            onClick={addEmbed}
            className="px-6 py-3 bg-purple-600 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            <Video className="w-5 h-5" />
            Add Embed
          </button>
        </div>
      </header>

      {/* Mobile Floating Action Button for Adding Link */}
      <div className="md:hidden fixed bottom-24 right-6 z-50 flex flex-col gap-3">
        <button 
          onClick={addEmbed}
          className="w-14 h-14 bg-purple-600 text-white rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform"
        >
          <Video className="w-6 h-6" />
        </button>
        <button 
          onClick={addLink}
          className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <section className="space-y-4">
        {profile.links.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-gray-200 rounded-3xl p-12 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Hash className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold">No links yet</h3>
            <p className="text-gray-500 text-sm max-w-[240px] mx-auto mt-2">
              Start by adding your first link to your profile.
            </p>
          </div>
        ) : (
          <Reorder.Group 
            axis="y" 
            values={profile.links} 
            onReorder={(newLinks) => saveProfile({ ...profile, links: newLinks })}
            className="grid gap-4"
          >
            {profile.links.map((link) => (
              <Reorder.Item
                key={link.id}
                value={link}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1 cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 transition-colors">
                    <GripVertical className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-1">
                        {link.type === 'embed' && (
                          <div className="px-1.5 py-0.5 bg-purple-100 text-purple-600 rounded text-[10px] font-black uppercase tracking-wider">
                            Embed
                          </div>
                        )}
                        <input
                          type="text"
                          value={link.title}
                          onChange={(e) => updateLink(link.id, { title: e.target.value })}
                          className="text-lg font-bold bg-transparent border-none p-0 focus:ring-0 w-full placeholder:text-gray-300"
                          placeholder={link.type === 'embed' ? "Embed Title (e.g. My TikTok)" : "Link Title"}
                        />
                      </div>
                      <button 
                        onClick={() => updateLink(link.id, { active: !link.active })}
                        className={`transition-colors ${link.active ? 'text-green-500' : 'text-gray-300'}`}
                      >
                        {link.active ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-gray-400 focus-within:text-black transition-colors">
                      {link.type === 'embed' ? <Play className="w-4 h-4" /> : (getPlatformIcon(link.icon) || <ExternalLink className="w-4 h-4" />)}
                      <input
                        type="text"
                        value={link.url}
                        onChange={(e) => updateLink(link.id, { url: e.target.value })}
                        className="text-sm bg-transparent border-none p-0 focus:ring-0 w-full placeholder:text-gray-300"
                        placeholder={link.type === 'embed' ? "Paste YouTube/TikTok link here" : "url.com"}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                      <div className="flex gap-4">
                         <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                           <BarChart3 className="w-3 h-3" />
                           {link.clicks} Clicks
                         </div>
                      </div>
                      <button 
                        onClick={() => deleteLink(link.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        )}
      </section>
    </div>
  );
}
