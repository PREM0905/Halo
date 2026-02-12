export interface TrendingItem {
  id: string;
  title: string;
  category: 'social' | 'culture' | 'tech' | 'campus' | 'nightlife' | 'memes' | 'events' | 'all';
  source: string;
  timestamp: string;
  confidence_score: number;
  imageUrl?: string;
  trending_count?: number;
  type?: 'breaking' | 'hot' | 'trending';
  url?: string;
  // Regional/Location data
  location?: {
    city?: string;
    region?: string;
    country?: string;
    distance_km?: number; // Distance from user in km
  };
  // Social engagement metrics
  engagement?: {
    views?: number;
    shares?: number;
    comments?: number;
  };
}

export interface TrendingResponse {
  success: boolean;
  data: TrendingItem[];
  cached?: boolean;
  timestamp: number;
  error?: string;
}

// Enhanced filter types with social media and regional options
export type TrendingFilter = 
  // Social Media Style
  | 'for_you'      // Personalized (high confidence)
  | 'following'    // From followed sources
  | 'popular'      // Most engaging
  | 'recent'       // Latest updates
  // Regional Filters
  | 'nearby'       // Within 5km
  | 'city'         // City-wide
  | 'regional'     // State/region-wide
  | 'global'       // Worldwide
  // Category Filters
  | 'campus'
  | 'nightlife'
  | 'tech'
  | 'memes'
  | 'all';

export const FILTER_CATEGORIES: Record<TrendingFilter, string[]> = {
  // Social Media Style Filters
  for_you: ['social', 'culture', 'tech', 'campus', 'nightlife', 'memes', 'events'],
  following: ['social', 'culture', 'tech', 'campus', 'nightlife', 'memes', 'events'],
  popular: ['social', 'culture', 'tech', 'campus', 'nightlife', 'memes', 'events'],
  recent: ['social', 'culture', 'tech', 'campus', 'nightlife', 'memes', 'events'],
  
  // Regional Filters
  nearby: ['nightlife', 'events', 'campus'],
  city: ['social', 'culture', 'tech', 'campus', 'nightlife', 'events'],
  regional: ['social', 'culture', 'tech', 'campus', 'nightlife', 'memes', 'events'],
  global: ['social', 'culture', 'tech', 'memes'],
  
  // Category Filters
  all: ['social', 'culture', 'tech', 'campus', 'nightlife', 'memes', 'events'],
  campus: ['campus', 'events'],
  nightlife: ['nightlife', 'events'],
  tech: ['tech'],
  memes: ['memes', 'social']
};

// Filter metadata for UI display
export const FILTER_METADATA: Record<TrendingFilter, { icon: string; description: string; group: 'social' | 'regional' | 'category' }> = {
  // Social Media Style
  for_you: { icon: '✨', description: 'Personalized for you', group: 'social' },
  following: { icon: '👥', description: 'From sources you follow', group: 'social' },
  popular: { icon: '🔥', description: 'Most engaging content', group: 'social' },
  recent: { icon: '⚡', description: 'Latest updates', group: 'social' },
  
  // Regional
  nearby: { icon: '📍', description: 'Within 5km', group: 'regional' },
  city: { icon: '🏙️', description: 'City-wide trends', group: 'regional' },
  regional: { icon: '🗺️', description: 'State/region trends', group: 'regional' },
  global: { icon: '🌍', description: 'Worldwide trends', group: 'regional' },
  
  // Categories
  all: { icon: '📌', description: 'All categories', group: 'category' },
  campus: { icon: '🎓', description: 'Campus life', group: 'category' },
  nightlife: { icon: '🌙', description: 'Nightlife & events', group: 'category' },
  tech: { icon: '💻', description: 'Technology', group: 'category' },
  memes: { icon: '😂', description: 'Memes & viral', group: 'category' }
};
