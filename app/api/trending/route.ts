import { NextResponse } from 'next/server';

// Types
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
}

// Cache configuration
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes
let cachedData: { data: TrendingItem[]; timestamp: number } | null = null;

// Sample locations for regional filtering
const LOCATIONS = [
  { city: 'San Francisco', region: 'California', country: 'USA', distance_km: 2 },
  { city: 'San Francisco', region: 'California', country: 'USA', distance_km: 5 },
  { city: 'San Jose', region: 'California', country: 'USA', distance_km: 15 },
  { city: 'Oakland', region: 'California', country: 'USA', distance_km: 20 },
  { city: 'Los Angeles', region: 'California', country: 'USA', distance_km: 380 },
  { city: 'New York', region: 'New York', country: 'USA', distance_km: 4100 },
  { city: 'London', region: 'England', country: 'UK', distance_km: 8600 },
  { city: 'Tokyo', region: 'Kanto', country: 'Japan', distance_km: 8900 },
  { city: 'Paris', region: 'Île-de-France', country: 'France', distance_km: 9000 },
  { city: 'Sydney', region: 'NSW', country: 'Australia', distance_km: 12000 }
];

// Fallback data in case all APIs fail - now with location and engagement data
const FALLBACK_TRENDING: TrendingItem[] = [
  {
    id: '1',
    title: 'Campus spring fest tickets selling out fast',
    category: 'campus',
    source: 'Campus Events',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    confidence_score: 95,
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80',
    trending_count: 2500,
    type: 'hot',
    location: LOCATIONS[0], // Nearby
    engagement: { views: 25000, shares: 450, comments: 320 }
  },
  {
    id: '2',
    title: 'New AI tool helps students study smarter',
    category: 'tech',
    source: 'Tech Student Daily',
    timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
    confidence_score: 88,
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80',
    trending_count: 4200,
    type: 'hot',
    location: LOCATIONS[2], // City-wide
    engagement: { views: 42000, shares: 890, comments: 560 }
  },
  {
    id: '3',
    title: 'Downtown club announces student night specials',
    category: 'nightlife',
    source: 'Nightlife Guide',
    timestamp: new Date(Date.now() - 90 * 60000).toISOString(),
    confidence_score: 82,
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
    trending_count: 1800,
    type: 'trending',
    location: LOCATIONS[1], // Nearby
    engagement: { views: 18000, shares: 230, comments: 180 }
  },
  {
    id: '4',
    title: 'Viral meme about finals week takes over campus',
    category: 'memes',
    source: 'Student Memes',
    timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
    confidence_score: 91,
    imageUrl: 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?w=400&q=80',
    trending_count: 8900,
    type: 'hot',
    location: LOCATIONS[5], // Regional/Global
    engagement: { views: 89000, shares: 2100, comments: 1450 }
  },
  {
    id: '5',
    title: 'Student film festival accepting submissions',
    category: 'culture',
    source: 'Arts & Culture',
    timestamp: new Date(Date.now() - 180 * 60000).toISOString(),
    confidence_score: 76,
    imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80',
    trending_count: 1200,
    type: 'trending',
    location: LOCATIONS[3], // City
    engagement: { views: 12000, shares: 145, comments: 98 }
  },
  {
    id: '6',
    title: 'Local band goes viral on TikTok',
    category: 'social',
    source: 'Social Buzz',
    timestamp: new Date(Date.now() - 240 * 60000).toISOString(),
    confidence_score: 89,
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80',
    trending_count: 15000,
    type: 'breaking',
    location: LOCATIONS[0], // Nearby
    engagement: { views: 150000, shares: 4200, comments: 2890 }
  },
  {
    id: '7',
    title: 'Free concert at student center this weekend',
    category: 'events',
    source: 'Campus Events',
    timestamp: new Date(Date.now() - 300 * 60000).toISOString(),
    confidence_score: 85,
    imageUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&q=80',
    trending_count: 3400,
    type: 'hot',
    location: LOCATIONS[0], // Nearby
    engagement: { views: 34000, shares: 678, comments: 445 }
  },
  {
    id: '8',
    title: 'New study spots discovered around campus',
    category: 'campus',
    source: 'Student Life',
    timestamp: new Date(Date.now() - 360 * 60000).toISOString(),
    confidence_score: 72,
    imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80',
    trending_count: 900,
    type: 'trending',
    location: LOCATIONS[1], // Nearby
    engagement: { views: 9000, shares: 120, comments: 78 }
  },
  {
    id: '9',
    title: 'Tech startup founded by students raises $2M',
    category: 'tech',
    source: 'Startup News',
    timestamp: new Date(Date.now() - 420 * 60000).toISOString(),
    confidence_score: 94,
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&q=80',
    trending_count: 5600,
    type: 'breaking',
    location: LOCATIONS[4], // Regional
    engagement: { views: 56000, shares: 1200, comments: 890 }
  },
  {
    id: '10',
    title: 'Best late-night food spots near campus',
    category: 'nightlife',
    source: 'Food Guide',
    timestamp: new Date(Date.now() - 480 * 60000).toISOString(),
    confidence_score: 79,
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',
    trending_count: 2100,
    type: 'trending',
    location: LOCATIONS[2], // City
    engagement: { views: 21000, shares: 340, comments: 210 }
  },
  {
    id: '11',
    title: 'Breaking: Olympic qualifiers announced',
    category: 'social',
    source: 'Global Sports',
    timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    confidence_score: 96,
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80',
    trending_count: 12000,
    type: 'breaking',
    location: LOCATIONS[6], // Global
    engagement: { views: 120000, shares: 3400, comments: 2100 }
  },
  {
    id: '12',
    title: 'New coffee shop opens near campus',
    category: 'events',
    source: 'Local News',
    timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
    confidence_score: 68,
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80',
    trending_count: 680,
    type: 'trending',
    location: LOCATIONS[0], // Nearby
    engagement: { views: 6800, shares: 89, comments: 54 }
  },
  {
    id: '13',
    title: 'Cryptocurrency prices surge globally',
    category: 'tech',
    source: 'Finance Today',
    timestamp: new Date(Date.now() - 90 * 60000).toISOString(),
    confidence_score: 87,
    imageUrl: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400&q=80',
    trending_count: 9500,
    type: 'hot',
    location: LOCATIONS[8], // Global
    engagement: { views: 95000, shares: 2300, comments: 1800 }
  },
  {
    id: '14',
    title: 'Student creates app for campus parking',
    category: 'tech',
    source: 'Campus Innovation',
    timestamp: new Date(Date.now() - 150 * 60000).toISOString(),
    confidence_score: 81,
    imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&q=80',
    trending_count: 2700,
    type: 'trending',
    location: LOCATIONS[1], // Nearby
    engagement: { views: 27000, shares: 450, comments: 320 }
  },
  {
    id: '15',
    title: 'Epic meme compilation goes viral',
    category: 'memes',
    source: 'Meme Central',
    timestamp: new Date(Date.now() - 200 * 60000).toISOString(),
    confidence_score: 92,
    imageUrl: 'https://images.unsplash.com/photo-1596496181848-3091d4878b24?w=400&q=80',
    trending_count: 18000,
    type: 'hot',
    location: LOCATIONS[7], // Global
    engagement: { views: 180000, shares: 5600, comments: 3200 }
  }
];

// Helper to aggregate trends from multiple sources
async function aggregateTrends(): Promise<TrendingItem[]> {
  // const trends: TrendingItem[] = [];

  // In production, you would call real APIs here:
  // - Google Trends API (via RapidAPI)
  // - GNews API
  // - Reddit API
  // - NewsAPI
  
  // Example structure for future API integration:
  /*
  try {
    const gnewsResponse = await fetch(`https://gnews.io/api/v4/top-headlines?token=${process.env.GNEWS_API_KEY}&lang=en&max=10`);
    const gnewsData = await gnewsResponse.json();
    
    gnewsData.articles?.forEach((article: any, idx: number) => {
      trends.push({
        id: `gnews-${idx}`,
        title: article.title,
        category: categorizeArticle(article.title),
        source: article.source.name,
        timestamp: article.publishedAt,
        confidence_score: 85,
        imageUrl: article.image,
        trending_count: Math.floor(Math.random() * 10000) + 1000,
        type: idx < 3 ? 'breaking' : 'hot',
        url: article.url
      });
    });
  } catch (error) {
    console.error('GNews API error:', error);
  }

  try {
    const redditResponse = await fetch('https://www.reddit.com/r/popular/hot.json?limit=10');
    const redditData = await redditResponse.json();
    
    redditData.data?.children?.forEach((post: any, idx: number) => {
      const postData = post.data;
      trends.push({
        id: `reddit-${postData.id}`,
        title: postData.title,
        category: 'social',
        source: `r/${postData.subreddit}`,
        timestamp: new Date(postData.created_utc * 1000).toISOString(),
        confidence_score: Math.min(95, (postData.score / 100) + 60),
        imageUrl: postData.thumbnail?.startsWith('http') ? postData.thumbnail : undefined,
        trending_count: postData.score,
        type: postData.score > 5000 ? 'hot' : 'trending',
        url: `https://reddit.com${postData.permalink}`
      });
    });
  } catch (error) {
    console.error('Reddit API error:', error);
  }
  */

  // For now, return curated fallback data
  // In production, this would be the last resort if APIs fail
  return FALLBACK_TRENDING;
}

// Helper function to categorize content (for future API integration)
function categorizeArticle(title: string): TrendingItem['category'] {
  const titleLower = title.toLowerCase();
  
  if (titleLower.match(/campus|university|college|student/)) return 'campus';
  if (titleLower.match(/tech|ai|app|software|code/)) return 'tech';
  if (titleLower.match(/party|club|bar|night/)) return 'nightlife';
  if (titleLower.match(/meme|viral|funny|lol/)) return 'memes';
  if (titleLower.match(/concert|festival|event|show/)) return 'events';
  if (titleLower.match(/art|music|film|culture/)) return 'culture';
  if (titleLower.match(/trend|popular|social/)) return 'social';
  
  return 'social';
}

export async function GET() {
  try {
    // Check cache first
    if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
      return NextResponse.json({
        success: true,
        data: cachedData.data,
        cached: true,
        timestamp: cachedData.timestamp
      });
    }

    // Fetch fresh data
    const trends = await aggregateTrends();
    
    // Sort by confidence score and trending count
    const sortedTrends = trends.sort((a, b) => {
      const scoreA = a.confidence_score + (a.trending_count || 0) / 100;
      const scoreB = b.confidence_score + (b.trending_count || 0) / 100;
      return scoreB - scoreA;
    });

    // Update cache
    cachedData = {
      data: sortedTrends,
      timestamp: Date.now()
    };

    return NextResponse.json({
      success: true,
      data: sortedTrends,
      cached: false,
      timestamp: Date.now()
    });

  } catch (error) {
    console.error('Trending API error:', error);
    
    // Return fallback data on error
    return NextResponse.json({
      success: true,
      data: FALLBACK_TRENDING,
      error: 'Using fallback data',
      timestamp: Date.now()
    }, { status: 200 }); // Still return 200 to avoid crashes
  }
}
