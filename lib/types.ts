export interface Link {
  id: string;
  title: string;
  url: string;
  icon?: string;
  type: 'standard' | 'social' | 'expandable' | 'embed';
  active: boolean;
  clicks: number;
}

export interface Theme {
  id: string;
  name: string;
  backgroundColor: string;
  backgroundImage?: string;
  buttonColor: string;
  buttonTextColor: string;
  textColor: string;
  buttonStyle: 'rounded' | 'square' | 'pill' | 'shadow';
  fontFamily: 'sans' | 'display' | 'mono';
}

export interface UserProfile {
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  links: Link[];
  theme: Theme;
  isPro?: boolean;
}

export const DEFAULT_THEME: Theme = {
  id: 'light-minimal',
  name: 'Light Minimal',
  backgroundColor: '#ffffff',
  buttonColor: '#000000',
  buttonTextColor: '#ffffff',
  textColor: '#000000',
  buttonStyle: 'rounded',
  fontFamily: 'sans',
};

export const INITIAL_DATA: UserProfile = {
  username: 'creator',
  displayName: 'Alex Creator',
  bio: 'Digital Designer & Content Creator. Sharing my favorite tools and links.',
  avatarUrl: 'https://picsum.photos/seed/avatar/200/200',
  links: [
    { id: '1', title: 'My Portfolio', url: 'https://example.com', active: true, clicks: 124, type: 'standard' },
    { id: '2', title: 'Twitter / X', url: 'https://twitter.com', active: true, clicks: 89, type: 'social' },
    { id: '3', title: 'Read my latest blog post', url: 'https://example.com/blog', active: true, clicks: 45, type: 'standard' },
  ],
  theme: DEFAULT_THEME,
  isPro: false,
};
