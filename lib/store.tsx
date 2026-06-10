'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, INITIAL_DATA } from './types';

const STORAGE_KEY = 'linkda_pro_data';

interface StoreContextType {
  profile: UserProfile | null;
  isLoading: boolean;
  saveProfile: (newProfile: UserProfile) => void;
  updateLink: (linkId: string, updates: Partial<UserProfile['links'][0]>) => void;
  addLink: () => void;
  addEmbed: () => void;
  deleteLink: (id: string) => void;
  updateAppearance: (updates: Partial<UserProfile['theme']>) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const hydrate = () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          setProfile(JSON.parse(saved));
        } catch (e) {
          console.error('Failed to parse saved data', e);
          setProfile(INITIAL_DATA);
        }
      } else {
        setProfile(INITIAL_DATA);
      }
      setIsLoading(false);
    };

    const timeoutId = setTimeout(hydrate, 0);
    return () => clearTimeout(timeoutId);
  }, []);

  const saveProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
  };

  const detectPlatform = (url: string) => {
    const u = url.toLowerCase();
    if (u.includes('youtube.com') || u.includes('youtu.be')) return 'youtube';
    if (u.includes('instagram.com')) return 'instagram';
    if (u.includes('twitter.com') || u.includes('x.com')) return 'twitter';
    if (u.includes('tiktok.com')) return 'tiktok';
    if (u.includes('facebook.com')) return 'facebook';
    if (u.includes('linkedin.com')) return 'linkedin';
    if (u.includes('github.com')) return 'github';
    return undefined;
  };

  const updateLink = (linkId: string, updates: Partial<UserProfile['links'][0]>) => {
    if (!profile) return;
    const newLinks = profile.links.map(l => {
      if (l.id === linkId) {
        const merged = { ...l, ...updates };
        // Auto-detect icon if URL is being updated
        if (updates.url) {
          merged.icon = detectPlatform(updates.url);
        }
        return merged;
      }
      return l;
    });
    saveProfile({ ...profile, links: newLinks });
  };

  const addLink = () => {
    if (!profile) return;
    const newLink = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Link',
      url: 'https://',
      active: true,
      clicks: 0,
      type: 'standard' as const,
    };
    saveProfile({ ...profile, links: [newLink, ...profile.links] });
  };

  const addEmbed = () => {
    if (!profile) return;
    const newEmbed = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'New Embed',
      url: 'https://',
      active: true,
      clicks: 0,
      type: 'embed' as const,
    };
    saveProfile({ ...profile, links: [newEmbed, ...profile.links] });
  };

  const deleteLink = (id: string) => {
    if (!profile) return;
    saveProfile({ ...profile, links: profile.links.filter(l => l.id !== id) });
  };

  const updateAppearance = (updates: Partial<UserProfile['theme']>) => {
    if (!profile) return;
    saveProfile({ ...profile, theme: { ...profile.theme, ...updates } });
  };

  return (
    <StoreContext.Provider value={{
      profile,
      isLoading,
      saveProfile,
      updateLink,
      addLink,
      addEmbed,
      deleteLink,
      updateAppearance,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
