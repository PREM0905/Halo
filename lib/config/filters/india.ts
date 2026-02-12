/**
 * India Cultural Filters - REFACTORED FOR POSE-BASED OVERLAYS
 * 
 * This file contains cultural filters for India that use real-time pose detection
 * and body-anchored overlays to visually "dress" the user in regional attire.
 * 
 * Key Changes from V1:
 * - Regional filters now use pose detection + PNG/WebP overlays
 * - Color grading moved to separate "Mood" category
 * - Each filter explicitly defines overlayType and anchor points
 * - Support for background segmentation and replacement
 */

// ============================================
// TYPE DEFINITIONS
// ============================================

export type CulturalFilterCategory = 'regional' | 'festival' | 'identity' | 'mood';

export type OverlayType = 'dress' | 'headwear' | 'background' | 'combination' | 'particle' | 'none';

export type AnchorPoint = 
  | 'face' 
  | 'nose' 
  | 'leftShoulder' 
  | 'rightShoulder' 
  | 'shoulders' 
  | 'leftHip'
  | 'rightHip'
  | 'hips'
  | 'torso' 
  | 'fullBody' 
  | 'background';

/**
 * Overlay Asset - A single visual element (dress, headwear, accessory) 
 * that gets positioned and transformed based on detected body landmarks
 */
export interface OverlayAsset {
  type: 'dress' | 'headwear' | 'accessory' | 'background' | 'particle';
  url: string; // Path to PNG/WebP overlay image
  anchorPoints: AnchorPoint[]; // Body landmarks to track for positioning
  scale?: number; // Base scale multiplier (1.0 = 100%)
  offsetX?: number; // Horizontal offset in pixels
  offsetY?: number; // Vertical offset in pixels
  opacity?: number; // 0-1 opacity
  blendMode?: 'normal' | 'multiply' | 'screen' | 'overlay' | 'color-dodge';
  rotation?: number; // Base rotation in degrees
  zIndex?: number; // Layer order (higher = front)
  flipHorizontal?: boolean; // Mirror the overlay (for front camera)
}

/**
 * Animation Configuration for particles and effects
 */
export interface AnimationConfig {
  enabled: boolean;
  type?: 'float' | 'pulse' | 'sparkle' | 'burst' | 'rotate' | 'wave';
  speed?: number; // 0.1 - 2.0
  particles?: {
    count: number;
    emoji?: string;
    image?: string;
    size: number;
    color?: string;
  };
}

/**
 * Cultural Filter - Complete filter configuration
 */
export interface CulturalFilter {
  id: string;
  name: string;
  category: CulturalFilterCategory;
  state?: string;
  stateCode?: string; // 2-letter code: 'RJ', 'PB', 'MH', etc.
  description: string;
  culturalNote?: string; // Educational context about the tradition
  
  // Visual configuration
  overlayType: OverlayType; // What kind of visual effect
  requiresPoseDetection: boolean; // Does this filter need body landmarks?
  requiresSegmentation: boolean; // Does this filter need background removal?
  
  // Pose-based overlay assets
  overlayAssets: OverlayAsset[]; // Real PNG/WebP overlays with body anchoring
  
  // Optional subtle color grading (use sparingly for regional filters)
  colorGrade?: {
    brightness?: number; // 100 = normal
    contrast?: number;
    saturation?: number;
    warmth?: number; // -50 to +50 (orange/blue tint)
    tint?: string; // RGBA overlay color
  };
  
  // Animation configuration
  animationConfig: AnimationConfig;
  
  // Camera preferences
  cameraMode: 'front' | 'rear' | 'both';
  
  // Preview UI
  preview: {
    gradient: string; // Background gradient for filter chip
    icon: string; // Emoji icon
    thumbnail?: string; // Optional preview image URL
  };
  
  // Features
  isFavoritable: boolean;
}

// ============================================
// 🎨 REGIONAL DRESS FILTERS (Pose-Based Overlays)
// ============================================

export const REGIONAL_DRESS_FILTERS: CulturalFilter[] = [
  // 1. RAJASTHAN - Poshak with Dupatta
  {
    id: 'rajasthan-dress',
    name: 'Rajasthani Poshak',
    category: 'regional',
    state: 'Rajasthan',
    stateCode: 'RJ',
    description: 'Wear traditional Bandhani dupatta & vibrant poshak',
    culturalNote: 'Rajasthani traditional dress known for intricate mirror work and vibrant colors representing desert heritage',
    
    overlayType: 'combination',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'dress',
        url: '/assets/cultural-filters/rajasthan-poshak-body.webp',
        anchorPoints: ['shoulders', 'torso', 'hips'],
        scale: 1.3,
        offsetY: 40,
        opacity: 0.92,
        blendMode: 'normal',
        zIndex: 1
      },
      {
        type: 'headwear',
        url: '/assets/cultural-filters/rajasthan-dupatta-head.webp',
        anchorPoints: ['face', 'leftShoulder', 'rightShoulder'],
        scale: 1.2,
        offsetY: -20,
        opacity: 0.88,
        blendMode: 'normal',
        zIndex: 2
      },
      {
        type: 'accessory',
        url: '/assets/cultural-filters/rajasthan-jewelry.webp',
        anchorPoints: ['face'],
        scale: 0.9,
        offsetY: 35,
        opacity: 0.85,
        blendMode: 'screen',
        zIndex: 3
      }
    ],
    
    colorGrade: {
      brightness: 102,
      saturation: 105,
      warmth: 3
    },
    
    animationConfig: {
      enabled: true,
      type: 'wave',
      speed: 0.4,
      particles: {
        count: 8,
        emoji: '💫',
        size: 10,
        color: '#FFD700'
      }
    },
    
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)',
      icon: '👘',
      thumbnail: '/assets/cultural-filters/thumbs/rajasthan.jpg'
    },
    isFavoritable: true
  },

  // 2. PUNJAB - Turban & Kurta
  {
    id: 'punjab-turban',
    name: 'Punjabi Turban & Kurta',
    category: 'regional',
    state: 'Punjab',
    stateCode: 'PB',
    description: 'Wear traditional Pagdi turban with vibrant kurta',
    culturalNote: 'Punjab\'s iconic turban (Pagdi) represents honor, self-respect, and bravery',
    
    overlayType: 'combination',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'headwear',
        url: '/assets/cultural-filters/punjab-turban.webp',
        anchorPoints: ['face', 'nose'],
        scale: 1.15,
        offsetY: -60,
        opacity: 0.93,
        blendMode: 'normal',
        zIndex: 3
      },
      {
        type: 'dress',
        url: '/assets/cultural-filters/punjab-kurta.webp',
        anchorPoints: ['shoulders', 'torso'],
        scale: 1.25,
        offsetY: 30,
        opacity: 0.90,
        blendMode: 'normal',
        zIndex: 1
      }
    ],
    
    colorGrade: {
      brightness: 103,
      saturation: 107,
      warmth: 5
    },
    
    animationConfig: {
      enabled: false
    },
    
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)',
      icon: '🪭',
      thumbnail: '/assets/cultural-filters/thumbs/punjab.jpg'
    },
    isFavoritable: true
  },

  // 3. MAHARASHTRA - Nauvari Saree
  {
    id: 'maharashtra-nauvari',
    name: 'Nauvari Saree',
    category: 'regional',
    state: 'Maharashtra',
    stateCode: 'MH',
    description: 'Wear the traditional 9-yard warrior saree',
    culturalNote: 'Nauvari saree represents Marathi warrior women heritage, worn without petticoat for mobility',
    
    overlayType: 'dress',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'dress',
        url: '/assets/cultural-filters/maharashtra-nauvari-full.webp',
        anchorPoints: ['shoulders', 'torso', 'hips', 'fullBody'],
        scale: 1.4,
        offsetY: 20,
        opacity: 0.88,
        blendMode: 'normal',
        zIndex: 1
      },
      {
        type: 'accessory',
        url: '/assets/cultural-filters/maharashtra-nathni.webp',
        anchorPoints: ['face', 'nose'],
        scale: 0.4,
        offsetX: -15,
        offsetY: 25,
        opacity: 0.90,
        blendMode: 'normal',
        zIndex: 2
      }
    ],
    
    animationConfig: {
      enabled: true,
      type: 'wave',
      speed: 0.3
    },
    
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)',
      icon: '🎎',
      thumbnail: '/assets/cultural-filters/thumbs/maharashtra.jpg'
    },
    isFavoritable: true
  },

  // 4. TAMIL NADU - Lungi & Angavastram
  {
    id: 'south-india-lungi',
    name: 'South Indian Lungi',
    category: 'regional',
    state: 'Tamil Nadu',
    stateCode: 'TN',
    description: 'Wear traditional lungi with draped angavastram',
    culturalNote: 'Comfortable traditional wear representing South Indian cultural identity',
    
    overlayType: 'combination',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'dress',
        url: '/assets/cultural-filters/south-lungi-lower.webp',
        anchorPoints: ['hips', 'torso'],
        scale: 1.2,
        offsetY: 180,
        opacity: 0.85,
        blendMode: 'normal',
        zIndex: 1
      },
      {
        type: 'dress',
        url: '/assets/cultural-filters/south-angavastram.webp',
        anchorPoints: ['leftShoulder', 'rightShoulder', 'torso'],
        scale: 1.1,
        offsetY: 10,
        opacity: 0.88,
        blendMode: 'normal',
        zIndex: 2
      }
    ],
    
    animationConfig: {
      enabled: false
    },
    
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #FF6347 0%, #FFD700 100%)',
      icon: '🧵',
      thumbnail: '/assets/cultural-filters/thumbs/south-india.jpg'
    },
    isFavoritable: true
  },

  // 5. TAMIL NADU - Kanjeevaram Silk Saree
  {
    id: 'south-kanjeevaram',
    name: 'Kanjeevaram Silk',
    category: 'regional',
    state: 'Tamil Nadu',
    stateCode: 'TN',
    description: 'Wear luxurious temple silk saree with gold zari',
    culturalNote: 'Kanchipuram silk sarees are legendary for their rich temple motifs and pure gold zari borders',
    
    overlayType: 'combination',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'dress',
        url: '/assets/cultural-filters/kanjeevaram-saree-body.webp',
        anchorPoints: ['shoulders', 'torso', 'hips', 'fullBody'],
        scale: 1.35,
        offsetY: 25,
        opacity: 0.90,
        blendMode: 'normal',
        zIndex: 1
      },
      {
        type: 'dress',
        url: '/assets/cultural-filters/kanjeevaram-pallu.webp',
        anchorPoints: ['leftShoulder', 'shoulders'],
        scale: 1.1,
        offsetX: -30,
        offsetY: 15,
        opacity: 0.88,
        blendMode: 'normal',
        zIndex: 2
      },
      {
        type: 'accessory',
        url: '/assets/cultural-filters/south-jewelry-set.webp',
        anchorPoints: ['face'],
        scale: 0.95,
        offsetY: 30,
        opacity: 0.92,
        blendMode: 'screen',
        zIndex: 3
      }
    ],
    
    colorGrade: {
      brightness: 104,
      saturation: 110,
      warmth: 8
    },
    
    animationConfig: {
      enabled: true,
      type: 'sparkle',
      speed: 1.0,
      particles: {
        count: 15,
        emoji: '✨',
        size: 12,
        color: '#FFD700'
      }
    },
    
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #8B008B 0%, #FFD700 100%)',
      icon: '👗',
      thumbnail: '/assets/cultural-filters/thumbs/kanjeevaram.jpg'
    },
    isFavoritable: true
  },

  // 6. WEST BENGAL - Bengali Saree with Bindi
  {
    id: 'bengal-saree',
    name: 'Bengali Saree',
    category: 'regional',
    state: 'West Bengal',
    stateCode: 'WB',
    description: 'Wear traditional red-white bordered saree with bindi',
    culturalNote: 'Iconic Bengali style with red border representing cultural purity and festive tradition',
    
    overlayType: 'combination',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'dress',
        url: '/assets/cultural-filters/bengal-saree-full.webp',
        anchorPoints: ['shoulders', 'torso', 'hips', 'fullBody'],
        scale: 1.35,
        offsetY: 20,
        opacity: 0.87,
        blendMode: 'normal',
        zIndex: 1
      },
      {
        type: 'accessory',
        url: '/assets/cultural-filters/bengal-bindi-large.webp',
        anchorPoints: ['face', 'nose'],
        scale: 0.35,
        offsetY: -15,
        opacity: 0.95,
        blendMode: 'normal',
        zIndex: 3
      },
      {
        type: 'accessory',
        url: '/assets/cultural-filters/bengal-bangles.webp',
        anchorPoints: ['leftShoulder', 'rightShoulder'],
        scale: 0.8,
        offsetY: 100,
        opacity: 0.88,
        blendMode: 'screen',
        zIndex: 2
      }
    ],
    
    animationConfig: {
      enabled: false
    },
    
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #DC143C 0%, #FFFFFF 100%)',
      icon: '💃',
      thumbnail: '/assets/cultural-filters/thumbs/bengal.jpg'
    },
    isFavoritable: true
  },

  // 7. GUJARAT - Chaniya Choli
  {
    id: 'gujarat-chaniya-choli',
    name: 'Chaniya Choli',
    category: 'regional',
    state: 'Gujarat',
    stateCode: 'GJ',
    description: 'Wear vibrant mirror-work Chaniya Choli',
    culturalNote: 'Traditional Gujarati dress famous for Navratri celebrations, featuring intricate mirror work',
    
    overlayType: 'combination',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'dress',
        url: '/assets/cultural-filters/gujarat-chaniya-skirt.webp',
        anchorPoints: ['hips', 'torso'],
        scale: 1.3,
        offsetY: 150,
        opacity: 0.90,
        blendMode: 'normal',
        zIndex: 1
      },
      {
        type: 'dress',
        url: '/assets/cultural-filters/gujarat-choli-top.webp',
        anchorPoints: ['shoulders', 'torso'],
        scale: 1.1,
        offsetY: 20,
        opacity: 0.88,
        blendMode: 'normal',
        zIndex: 2
      },
      {
        type: 'dress',
        url: '/assets/cultural-filters/gujarat-dupatta.webp',
        anchorPoints: ['leftShoulder', 'rightShoulder'],
        scale: 1.2,
        offsetY: 5,
        opacity: 0.75,
        blendMode: 'normal',
        zIndex: 3
      }
    ],
    
    colorGrade: {
      brightness: 106,
      saturation: 115,
      warmth: 5
    },
    
    animationConfig: {
      enabled: true,
      type: 'sparkle',
      speed: 0.8,
      particles: {
        count: 20,
        emoji: '💫',
        size: 10,
        color: '#FF1493'
      }
    },
    
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #FF1493 0%, #FFD700 100%)',
      icon: '💃',
      thumbnail: '/assets/cultural-filters/thumbs/gujarat.jpg'
    },
    isFavoritable: true
  },

  // 8. KASHMIR - Pheran with Shawl
  {
    id: 'kashmir-pheran',
    name: 'Kashmiri Pheran',
    category: 'regional',
    state: 'Jammu & Kashmir',
    stateCode: 'JK',
    description: 'Wear traditional embroidered Pheran with pashmina shawl',
    culturalNote: 'Traditional Kashmiri winter wear known for its warmth and intricate embroidery',
    
    overlayType: 'combination',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'dress',
        url: '/assets/cultural-filters/kashmir-pheran-body.webp',
        anchorPoints: ['shoulders', 'torso', 'fullBody'],
        scale: 1.4,
        offsetY: 30,
        opacity: 0.90,
        blendMode: 'normal',
        zIndex: 1
      },
      {
        type: 'dress',
        url: '/assets/cultural-filters/kashmir-shawl.webp',
        anchorPoints: ['shoulders', 'leftShoulder', 'rightShoulder'],
        scale: 1.3,
        offsetY: -10,
        opacity: 0.85,
        blendMode: 'multiply',
        zIndex: 2
      }
    ],
    
    colorGrade: {
      brightness: 100,
      saturation: 102,
      warmth: -5
    },
    
    animationConfig: {
      enabled: true,
      type: 'float',
      speed: 0.5
    },
    
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #4169E1 0%, #87CEEB 100%)',
      icon: '🧥',
      thumbnail: '/assets/cultural-filters/thumbs/kashmir.jpg'
    },
    isFavoritable: true
  }
];

// ============================================
// 🎉 FESTIVAL FILTERS (Keep existing particle-based)
// ============================================

export const FESTIVAL_FILTERS: CulturalFilter[] = [
  {
    id: 'diwali-diyas',
    name: 'Diwali Glow',
    category: 'festival',
    description: 'Festival of Lights with floating diyas and rangoli',
    culturalNote: 'Celebrating victory of light over darkness',
    
    overlayType: 'particle',
    requiresPoseDetection: false,
    requiresSegmentation: false,
    
    overlayAssets: [],
    
    colorGrade: {
      brightness: 115,
      saturation: 120,
      warmth: 25,
      tint: 'rgba(255, 215, 0, 0.08)'
    },
    
    animationConfig: {
      enabled: true,
      type: 'sparkle',
      speed: 1.2,
      particles: {
        count: 30,
        emoji: '🪔',
        size: 18,
        color: '#FFD700'
      }
    },
    
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 50%, #FF4500 100%)',
      icon: '🪔'
    },
    isFavoritable: true
  },

  {
    id: 'holi-colors',
    name: 'Holi Splash',
    category: 'festival',
    description: 'Festival of Colors with vibrant color bursts',
    culturalNote: 'Celebrating spring, love, and new beginnings with colors',
    
    overlayType: 'particle',
    requiresPoseDetection: false,
    requiresSegmentation: false,
    
    overlayAssets: [],
    
    colorGrade: {
      brightness: 120,
      saturation: 140,
      contrast: 110,
      tint: 'rgba(255, 105, 180, 0.08)'
    },
    
    animationConfig: {
      enabled: true,
      type: 'burst',
      speed: 1.5,
      particles: {
        count: 50,
        size: 20,
        color: '#FF69B4'
      }
    },
    
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF1493 0%, #00CED1 50%, #FFD700 100%)',
      icon: '🎨'
    },
    isFavoritable: true
  }
];

// ============================================
// 🏛️ STATE IDENTITY FILTERS (Background-based)
// ============================================

export const STATE_IDENTITY_FILTERS: CulturalFilter[] = [
  {
    id: 'rajasthan-hawa-mahal',
    name: 'Hawa Mahal Pride',
    category: 'identity',
    state: 'Rajasthan',
    stateCode: 'RJ',
    description: 'Stand before Jaipur\'s iconic Palace of Winds',
    culturalNote: 'Hawa Mahal\'s 953 jharokhas represent Rajasthani architectural brilliance',
    
    overlayType: 'background',
    requiresPoseDetection: false,
    requiresSegmentation: true, // Segment person, replace background
    
    overlayAssets: [
      {
        type: 'background',
        url: '/assets/cultural-filters/rajasthan-hawa-mahal-bg.webp',
        anchorPoints: ['background'],
        scale: 1.0,
        opacity: 0.85,
        blendMode: 'normal',
        zIndex: 0
      }
    ],
    
    colorGrade: {
      brightness: 105,
      saturation: 110,
      warmth: 10
    },
    
    animationConfig: {
      enabled: false
    },
    
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 100%)',
      icon: '🏰'
    },
    isFavoritable: true
  }
];

// ============================================
// 😊 MOOD FILTERS (Color Grading Only)
// ============================================

export const MOOD_FILTERS: CulturalFilter[] = [
  {
    id: 'mood-warm-sunset',
    name: 'Warm Sunset',
    category: 'mood',
    description: 'Golden hour warm tones',
    
    overlayType: 'none',
    requiresPoseDetection: false,
    requiresSegmentation: false,
    
    overlayAssets: [],
    
    colorGrade: {
      brightness: 108,
      saturation: 115,
      warmth: 30,
      tint: 'rgba(255, 140, 0, 0.08)'
    },
    
    animationConfig: {
      enabled: false
    },
    
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 100%)',
      icon: '🌅'
    },
    isFavoritable: true
  },

  {
    id: 'mood-cool-breeze',
    name: 'Cool Breeze',
    category: 'mood',
    description: 'Cool blue tones for calm vibes',
    
    overlayType: 'none',
    requiresPoseDetection: false,
    requiresSegmentation: false,
    
    overlayAssets: [],
    
    colorGrade: {
      brightness: 102,
      saturation: 105,
      warmth: -20,
      tint: 'rgba(30, 144, 255, 0.05)'
    },
    
    animationConfig: {
      enabled: false
    },
    
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #1E90FF 0%, #87CEEB 100%)',
      icon: '❄️'
    },
    isFavoritable: true
  }
];

// ============================================
// COMBINED EXPORTS
// ============================================

export const INDIA_CULTURAL_FILTERS: CulturalFilter[] = [
  ...REGIONAL_DRESS_FILTERS,
  ...FESTIVAL_FILTERS,
  ...STATE_IDENTITY_FILTERS
];

export const ALL_FILTERS_WITH_MOOD: CulturalFilter[] = [
  ...REGIONAL_DRESS_FILTERS,
  ...FESTIVAL_FILTERS,
  ...STATE_IDENTITY_FILTERS,
  ...MOOD_FILTERS
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

export const getCulturalFiltersByCategory = (
  category: CulturalFilterCategory
): CulturalFilter[] => {
  return ALL_FILTERS_WITH_MOOD.filter(filter => filter.category === category);
};

export const getCulturalFiltersByState = (stateCode: string): CulturalFilter[] => {
  return INDIA_CULTURAL_FILTERS.filter(filter => filter.stateCode === stateCode);
};

export const getCulturalFilterById = (id: string): CulturalFilter | undefined => {
  return ALL_FILTERS_WITH_MOOD.find(filter => filter.id === id);
};

export const getFiltersThatRequirePoseDetection = (): CulturalFilter[] => {
  return ALL_FILTERS_WITH_MOOD.filter(filter => filter.requiresPoseDetection);
};

export const getFiltersThatRequireSegmentation = (): CulturalFilter[] => {
  return ALL_FILTERS_WITH_MOOD.filter(filter => filter.requiresSegmentation);
};

// State code mapping for location-based suggestions
export const STATE_CODE_MAP: Record<string, string> = {
  'RJ': 'Rajasthan',
  'PB': 'Punjab',
  'MH': 'Maharashtra',
  'TN': 'Tamil Nadu',
  'WB': 'West Bengal',
  'GJ': 'Gujarat',
  'JK': 'Jammu & Kashmir',
  'KL': 'Kerala',
  'GA': 'Goa',
  'TG': 'Telangana',
  'KA': 'Karnataka',
  'AP': 'Andhra Pradesh',
  'OR': 'Odisha',
  'AS': 'Assam',
  'UP': 'Uttar Pradesh',
  'MP': 'Madhya Pradesh',
  'DL': 'Delhi',
  'HR': 'Haryana',
  'UK': 'Uttarakhand',
  'BR': 'Bihar'
};
