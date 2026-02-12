// Cultural Filters for India - Regional, Festival, and State Identity
// Inspired by Snapchat-style filters but uniquely HALO-branded

export type CulturalFilterCategory = 'regional' | 'festival' | 'identity' | 'mood';

export type OverlayType = 'dress' | 'headwear' | 'background' | 'combination' | 'particle' | 'none';

export type AnchorPoint = 'face' | 'nose' | 'leftShoulder' | 'rightShoulder' | 'shoulders' | 'torso' | 'hips' | 'fullBody' | 'background';

export interface OverlayAsset {
  type: 'dress' | 'headwear' | 'accessory' | 'background' | 'particle';
  url: string; // Path to PNG/WebP overlay
  anchorPoints: AnchorPoint[]; // Body landmarks to track
  scale?: number; // Base scale multiplier
  offsetX?: number; // Horizontal offset in pixels
  offsetY?: number; // Vertical offset in pixels
  opacity?: number; // 0-1
  blendMode?: 'normal' | 'multiply' | 'screen' | 'overlay' | 'color-dodge';
  rotation?: number; // Base rotation in degrees
  zIndex?: number; // Layer order (higher = front)
}

export interface CulturalFilterAsset {
  type: 'image' | 'animation' | 'particle' | 'overlay';
  url?: string;
  position: 'face' | 'upper-body' | 'full-screen' | 'bottom' | 'top' | 'floating';
  scale?: number;
  opacity?: number;
  blendMode?: 'normal' | 'multiply' | 'screen' | 'overlay' | 'color-dodge';
  anchor?: 'shoulders' | 'head' | 'torso' | 'center';
}

export interface AnimationConfig {
  enabled: boolean;
  type?: 'float' | 'pulse' | 'sparkle' | 'burst' | 'rotate' | 'wave';
  speed?: number;
  particles?: {
    count: number;
    emoji?: string;
    image?: string;
    size: number;
    color?: string;
  };
}

export interface CulturalFilter {
  id: string;
  name: string;
  category: CulturalFilterCategory;
  state?: string;
  stateCode?: string; // For location-based suggestions
  description: string;
  culturalNote?: string; // Educational context
  
  // NEW: Explicit overlay configuration
  overlayType: OverlayType; // What kind of visual effect
  requiresPoseDetection: boolean; // Does this filter need pose landmarks?
  requiresSegmentation: boolean; // Does this filter need background removal?
  
  // Overlay assets with body anchoring
  overlayAssets: OverlayAsset[]; // Real PNG/WebP overlays with pose anchoring
  
  // Optional: Color grading (for mood filters only, not regional)
  colorGrade?: {
    brightness?: number;
    contrast?: number;
    saturation?: number;
    hue?: number;
    warmth?: number;
    tint?: string; // CSS color overlay
  };
  
  // Legacy assets (deprecated)
  legacyAssets?: CulturalFilterAsset[];
  
  // Animation configuration
  animationConfig: AnimationConfig;
  
  // Camera preferences
  cameraMode: 'front' | 'rear' | 'both';
  
  // Preview
  preview: {
    gradient: string;
    icon: string;
    thumbnail?: string;
  };
  
  // Favoritable
  isFavoritable: boolean;
}

// ============================================
// 🎨 REGIONAL DRESS FILTERS (Pose-Based Overlays)
// ============================================

export const REGIONAL_DRESS_FILTERS: CulturalFilter[] = [
  {
    id: 'rajasthan-dress',
    name: 'Rajasthani Poshak',
    category: 'regional',
    state: 'Rajasthan',
    stateCode: 'RJ',
    description: 'Wear traditional Bandhani dupatta & poshak',
    culturalNote: 'Rajasthani traditional dress known for mirror work and vibrant colors',
    
    // NEW: Pose-based overlay system
    overlayType: 'combination',
    requiresPoseDetection: true,
    requiresSegmentation: false,
    
    overlayAssets: [
      {
        type: 'dress',
        url: '/assets/cultural-filters/rajasthan-poshak-body.webp',
        anchorPoints: ['shoulders', 'torso', 'hips'],
        scale: 1.2,
        offsetY: 20,
        opacity: 0.95,
        blendMode: 'normal',
        zIndex: 1
      },
      {
        type: 'headwear',
        url: '/assets/cultural-filters/rajasthan-dupatta-head.webp',
        anchorPoints: ['face', 'leftShoulder', 'rightShoulder'],
        scale: 1.1,
        offsetY: -10,
        opacity: 0.9,
        blendMode: 'normal',
        zIndex: 2
      },
      {
        type: 'accessory',
        url: '/assets/cultural-filters/rajasthan-jewelry.webp',
        anchorPoints: ['face'],
        scale: 0.8,
        offsetY: 30,
        opacity: 0.85,
        blendMode: 'screen',
        zIndex: 3
      }
    ],
    
    // Optional subtle color enhancement
    colorGrade: {
      brightness: 102,
      saturation: 108,
      warmth: 5
    },
      warmth: 15,
      tint: 'rgba(255, 140, 0, 0.05)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'upper-body',
        anchor: 'shoulders',
        scale: 1.2,
        opacity: 0.85,
        url: '/assets/cultural-filters/rajasthan-dupatta.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'wave',
      speed: 0.5
    },
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)',
      icon: '👘',
      thumbnail: '/assets/cultural-filters/thumbs/rajasthan.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'punjab-turban',
    name: 'Punjabi Turban & Kurta',
    category: 'regional',
    state: 'Punjab',
    stateCode: 'PB',
    description: 'Traditional turban with vibrant kurta colors',
    culturalNote: 'Punjab\'s iconic turban represents honor and respect',
    colorGrade: {
      brightness: 108,
      saturation: 115,
      contrast: 105,
      tint: 'rgba(255, 215, 0, 0.03)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'face',
        anchor: 'head',
        scale: 1.1,
        opacity: 0.9,
        url: '/assets/cultural-filters/punjab-turban.png'
      },
      {
        type: 'image',
        position: 'upper-body',
        anchor: 'shoulders',
        scale: 1.0,
        opacity: 0.8,
        url: '/assets/cultural-filters/punjab-kurta.png'
      }
    ],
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
  
  {
    id: 'maharashtra-nauvari',
    name: 'Nauvari Saree',
    category: 'regional',
    state: 'Maharashtra',
    stateCode: 'MH',
    description: 'Traditional 9-yard saree drape',
    culturalNote: 'Nauvari saree represents Marathi warrior women heritage',
    colorGrade: {
      brightness: 102,
      saturation: 110,
      contrast: 108,
      tint: 'rgba(139, 69, 19, 0.04)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'full-screen',
        anchor: 'center',
        scale: 1.0,
        opacity: 0.75,
        url: '/assets/cultural-filters/maharashtra-nauvari.png'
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
  
  {
    id: 'south-india-lungi',
    name: 'South Indian Lungi',
    category: 'regional',
    state: 'Tamil Nadu',
    stateCode: 'TN',
    description: 'Traditional lungi with angavastram',
    culturalNote: 'Comfortable traditional wear of South India',
    colorGrade: {
      brightness: 105,
      saturation: 108,
      contrast: 102,
      tint: 'rgba(255, 165, 0, 0.03)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'upper-body',
        anchor: 'shoulders',
        scale: 1.0,
        opacity: 0.8,
        url: '/assets/cultural-filters/south-angavastram.png'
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
  
  {
    id: 'south-kanjeevaram',
    name: 'Kanjeevaram Silk',
    category: 'regional',
    state: 'Tamil Nadu',
    stateCode: 'TN',
    description: 'Rich silk saree with golden borders',
    culturalNote: 'Temple town of Kanchipuram\'s legendary silk weaving',
    colorGrade: {
      brightness: 110,
      saturation: 125,
      contrast: 110,
      warmth: 20,
      tint: 'rgba(218, 165, 32, 0.06)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'full-screen',
        anchor: 'center',
        scale: 1.0,
        opacity: 0.8,
        url: '/assets/cultural-filters/kanjeevaram-saree.png'
      }
    ],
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
  
  {
    id: 'bengal-saree',
    name: 'Bengali Saree',
    category: 'regional',
    state: 'West Bengal',
    stateCode: 'WB',
    description: 'Red-white bordered saree with bindi',
    culturalNote: 'Iconic Bengali style representing purity and tradition',
    colorGrade: {
      brightness: 108,
      saturation: 112,
      contrast: 105,
      tint: 'rgba(220, 20, 60, 0.04)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'full-screen',
        anchor: 'center',
        scale: 1.0,
        opacity: 0.75,
        url: '/assets/cultural-filters/bengal-saree.png'
      },
      {
        type: 'image',
        position: 'face',
        anchor: 'head',
        scale: 0.3,
        opacity: 0.9,
        url: '/assets/cultural-filters/bindi.png'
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
  
  {
    id: 'gujarat-chaniya-choli',
    name: 'Chaniya Choli',
    category: 'regional',
    state: 'Gujarat',
    stateCode: 'GJ',
    description: 'Vibrant mirror-work Chaniya Choli',
    culturalNote: 'Traditional Gujarati dress famous for Navratri',
    colorGrade: {
      brightness: 112,
      saturation: 130,
      contrast: 108,
      tint: 'rgba(255, 20, 147, 0.05)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'full-screen',
        anchor: 'center',
        scale: 1.0,
        opacity: 0.8,
        url: '/assets/cultural-filters/gujarat-chaniya.png'
      }
    ],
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
      gradient: 'linear-gradient(135deg, #FF1493 0%, #FFD700 50%, #00CED1 100%)',
      icon: '💃',
      thumbnail: '/assets/cultural-filters/thumbs/gujarat.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'kashmir-pheran',
    name: 'Kashmiri Pheran',
    category: 'regional',
    state: 'Jammu & Kashmir',
    stateCode: 'JK',
    description: 'Traditional Pheran with embroidered shawl',
    culturalNote: 'Kashmir\'s warm traditional winter wear',
    colorGrade: {
      brightness: 100,
      saturation: 95,
      contrast: 110,
      tint: 'rgba(70, 130, 180, 0.04)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'full-screen',
        anchor: 'center',
        scale: 1.0,
        opacity: 0.75,
        url: '/assets/cultural-filters/kashmir-pheran.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'float',
      speed: 0.4
    },
    cameraMode: 'front',
    preview: {
      gradient: 'linear-gradient(135deg, #4682B4 0%, #E6E6FA 100%)',
      icon: '🧥',
      thumbnail: '/assets/cultural-filters/thumbs/kashmir.jpg'
    },
    isFavoritable: true
  }
];

// ============================================
// 🎉 FESTIVAL FILTERS
// ============================================

export const FESTIVAL_FILTERS: CulturalFilter[] = [
  {
    id: 'diwali-diyas',
    name: 'Diwali Glow',
    category: 'festival',
    description: 'Festival of Lights with floating diyas',
    culturalNote: 'Celebrating victory of light over darkness',
    colorGrade: {
      brightness: 115,
      saturation: 120,
      contrast: 105,
      warmth: 25,
      tint: 'rgba(255, 215, 0, 0.08)'
    },
    overlayAssets: [
      {
        type: 'animation',
        position: 'floating',
        scale: 1.0,
        opacity: 0.9,
        url: '/assets/cultural-filters/diwali-diyas-animated.png'
      },
      {
        type: 'overlay',
        position: 'bottom',
        scale: 1.0,
        opacity: 0.6,
        url: '/assets/cultural-filters/rangoli-overlay.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'sparkle',
      speed: 1.2,
      particles: {
        count: 30,
        emoji: '✨',
        size: 14,
        color: '#FFD700'
      }
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 50%, #FF4500 100%)',
      icon: '🪔',
      thumbnail: '/assets/cultural-filters/thumbs/diwali.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'holi-colors',
    name: 'Holi Splash',
    category: 'festival',
    description: 'Festival of Colors with powder bursts',
    culturalNote: 'Celebrating spring and colors of joy',
    colorGrade: {
      brightness: 110,
      saturation: 140,
      contrast: 108,
      tint: 'rgba(255, 105, 180, 0.06)'
    },
    overlayAssets: [
      {
        type: 'animation',
        position: 'full-screen',
        scale: 1.0,
        opacity: 0.7,
        blendMode: 'color-dodge',
        url: '/assets/cultural-filters/holi-colors-burst.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'burst',
      speed: 1.5,
      particles: {
        count: 50,
        size: 20,
        color: 'multi'
      }
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF1493 0%, #FFD700 25%, #00CED1 50%, #32CD32 75%, #FF6347 100%)',
      icon: '🎨',
      thumbnail: '/assets/cultural-filters/thumbs/holi.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'eid-crescent',
    name: 'Eid Mubarak',
    category: 'festival',
    description: 'Crescent moon with soft night tones',
    culturalNote: 'Celebrating Eid with peace and blessings',
    colorGrade: {
      brightness: 95,
      saturation: 105,
      contrast: 110,
      tint: 'rgba(72, 61, 139, 0.05)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'top',
        scale: 0.8,
        opacity: 0.8,
        url: '/assets/cultural-filters/eid-crescent.png'
      },
      {
        type: 'particle',
        position: 'floating',
        scale: 1.0,
        opacity: 0.6
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'float',
      speed: 0.6,
      particles: {
        count: 20,
        emoji: '⭐',
        size: 12,
        color: '#FFD700'
      }
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #483D8B 0%, #6A5ACD 50%, #FFD700 100%)',
      icon: '🌙',
      thumbnail: '/assets/cultural-filters/thumbs/eid.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'navratri-garba',
    name: 'Navratri Nights',
    category: 'festival',
    description: 'Garba motion lights and vibrant energy',
    culturalNote: 'Nine nights of dance celebrating Goddess Durga',
    colorGrade: {
      brightness: 115,
      saturation: 135,
      contrast: 112,
      tint: 'rgba(255, 0, 255, 0.06)'
    },
    overlayAssets: [
      {
        type: 'animation',
        position: 'full-screen',
        scale: 1.0,
        opacity: 0.5,
        blendMode: 'screen',
        url: '/assets/cultural-filters/navratri-lights.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'rotate',
      speed: 2.0,
      particles: {
        count: 40,
        emoji: '💫',
        size: 15,
        color: 'multi'
      }
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF00FF 0%, #FF1493 50%, #FFD700 100%)',
      icon: '🪘',
      thumbnail: '/assets/cultural-filters/thumbs/navratri.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'pongal-harvest',
    name: 'Pongal Harvest',
    category: 'festival',
    description: 'Sugarcane and harvest celebration colors',
    culturalNote: 'Tamil harvest festival thanking the Sun God',
    colorGrade: {
      brightness: 112,
      saturation: 115,
      contrast: 105,
      warmth: 15,
      tint: 'rgba(255, 215, 0, 0.05)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'bottom',
        scale: 1.0,
        opacity: 0.7,
        url: '/assets/cultural-filters/pongal-pot.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'float',
      speed: 0.8,
      particles: {
        count: 15,
        emoji: '🌾',
        size: 18,
        color: '#FFD700'
      }
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #8B4513 100%)',
      icon: '🍚',
      thumbnail: '/assets/cultural-filters/thumbs/pongal.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'durga-puja',
    name: 'Durga Puja',
    category: 'festival',
    description: 'Festive red tones with subtle motifs',
    culturalNote: 'Bengal\'s grandest celebration of Goddess Durga',
    colorGrade: {
      brightness: 108,
      saturation: 120,
      contrast: 110,
      tint: 'rgba(220, 20, 60, 0.06)'
    },
    overlayAssets: [
      {
        type: 'overlay',
        position: 'full-screen',
        scale: 1.0,
        opacity: 0.4,
        blendMode: 'overlay',
        url: '/assets/cultural-filters/durga-motif.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'pulse',
      speed: 1.0,
      particles: {
        count: 25,
        emoji: '🌺',
        size: 16,
        color: '#DC143C'
      }
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #DC143C 0%, #FF69B4 50%, #FFD700 100%)',
      icon: '🏵️',
      thumbnail: '/assets/cultural-filters/thumbs/durga-puja.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'onam-pookalam',
    name: 'Onam Pookalam',
    category: 'festival',
    description: 'Floral pookalam overlay with Kerala colors',
    culturalNote: 'Kerala\'s harvest festival with flower carpets',
    colorGrade: {
      brightness: 110,
      saturation: 125,
      contrast: 105,
      tint: 'rgba(255, 165, 0, 0.04)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'bottom',
        scale: 1.2,
        opacity: 0.8,
        url: '/assets/cultural-filters/onam-pookalam.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'float',
      speed: 0.7,
      particles: {
        count: 30,
        emoji: '🌸',
        size: 14,
        color: 'multi'
      }
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF69B4 0%, #FFD700 33%, #98FB98 66%, #87CEEB 100%)',
      icon: '🌼',
      thumbnail: '/assets/cultural-filters/thumbs/onam.jpg'
    },
    isFavoritable: true
  }
];

// ============================================
// 🏛️ STATE IDENTITY FILTERS
// ============================================

export const STATE_IDENTITY_FILTERS: CulturalFilter[] = [
  {
    id: 'rajasthan-hawa-mahal',
    name: 'Hawa Mahal Pride',
    category: 'identity',
    state: 'Rajasthan',
    stateCode: 'RJ',
    description: 'Jaipur\'s iconic Palace of Winds silhouette',
    culturalNote: 'Symbol of Rajasthan\'s royal architectural heritage',
    colorGrade: {
      brightness: 105,
      saturation: 110,
      contrast: 108,
      warmth: 10,
      tint: 'rgba(255, 140, 0, 0.04)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'bottom',
        scale: 1.0,
        opacity: 0.5,
        url: '/assets/cultural-filters/hawa-mahal-silhouette.png'
      }
    ],
    animationConfig: {
      enabled: false
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF8C00 0%, #FFD700 100%)',
      icon: '🏰',
      thumbnail: '/assets/cultural-filters/thumbs/hawa-mahal.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'hyderabad-charminar',
    name: 'Charminar Vibes',
    category: 'identity',
    state: 'Telangana',
    stateCode: 'TG',
    description: 'Hyderabad\'s iconic Charminar monument',
    culturalNote: 'Symbol of Hyderabad\'s rich cultural heritage',
    colorGrade: {
      brightness: 102,
      saturation: 108,
      contrast: 110,
      tint: 'rgba(139, 69, 19, 0.04)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'bottom',
        scale: 0.9,
        opacity: 0.6,
        url: '/assets/cultural-filters/charminar-silhouette.png'
      }
    ],
    animationConfig: {
      enabled: false
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)',
      icon: '🕌',
      thumbnail: '/assets/cultural-filters/thumbs/charminar.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'mumbai-gateway',
    name: 'Gateway of India',
    category: 'identity',
    state: 'Maharashtra',
    stateCode: 'MH',
    description: 'Mumbai\'s iconic Gateway monument',
    culturalNote: 'Mumbai\'s most recognized landmark',
    colorGrade: {
      brightness: 108,
      saturation: 105,
      contrast: 110,
      tint: 'rgba(105, 105, 105, 0.03)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'bottom',
        scale: 1.0,
        opacity: 0.55,
        url: '/assets/cultural-filters/gateway-silhouette.png'
      }
    ],
    animationConfig: {
      enabled: false
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #696969 0%, #A9A9A9 100%)',
      icon: '🏛️',
      thumbnail: '/assets/cultural-filters/thumbs/gateway.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'kerala-backwaters',
    name: 'Kerala Backwaters',
    category: 'identity',
    state: 'Kerala',
    stateCode: 'KL',
    description: 'God\'s Own Country with coconut palms',
    culturalNote: 'Kerala\'s serene backwater landscapes',
    colorGrade: {
      brightness: 105,
      saturation: 115,
      contrast: 102,
      tint: 'rgba(34, 139, 34, 0.04)'
    },
    overlayAssets: [
      {
        type: 'image',
        position: 'top',
        scale: 1.0,
        opacity: 0.5,
        url: '/assets/cultural-filters/palm-overlay.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'wave',
      speed: 0.4
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #228B22 0%, #32CD32 50%, #87CEEB 100%)',
      icon: '🌴',
      thumbnail: '/assets/cultural-filters/thumbs/kerala.jpg'
    },
    isFavoritable: true
  },
  
  {
    id: 'goa-beaches',
    name: 'Goa Vibes',
    category: 'identity',
    state: 'Goa',
    stateCode: 'GA',
    description: 'Beach paradise with sunset colors',
    culturalNote: 'India\'s beach capital and party destination',
    colorGrade: {
      brightness: 110,
      saturation: 120,
      contrast: 105,
      warmth: 20,
      tint: 'rgba(255, 127, 80, 0.05)'
    },
    overlayAssets: [
      {
        type: 'overlay',
        position: 'full-screen',
        scale: 1.0,
        opacity: 0.3,
        blendMode: 'overlay',
        url: '/assets/cultural-filters/sunset-overlay.png'
      }
    ],
    animationConfig: {
      enabled: true,
      type: 'float',
      speed: 0.5,
      particles: {
        count: 10,
        emoji: '🌊',
        size: 16,
        color: '#1E90FF'
      }
    },
    cameraMode: 'both',
    preview: {
      gradient: 'linear-gradient(135deg, #FF7F50 0%, #FFD700 50%, #1E90FF 100%)',
      icon: '🏖️',
      thumbnail: '/assets/cultural-filters/thumbs/goa.jpg'
    },
    isFavoritable: true
  }
];

// ============================================
// 📚 COMBINED CULTURAL FILTERS
// ============================================

export const INDIA_CULTURAL_FILTERS: CulturalFilter[] = [
  ...REGIONAL_DRESS_FILTERS,
  ...FESTIVAL_FILTERS,
  ...STATE_IDENTITY_FILTERS
];

// ============================================
// 🔧 UTILITY FUNCTIONS
// ============================================

export const getCulturalFiltersByCategory = (category: CulturalFilterCategory): CulturalFilter[] => {
  return INDIA_CULTURAL_FILTERS.filter(f => f.category === category);
};

export const getCulturalFiltersByState = (stateCode: string): CulturalFilter[] => {
  return INDIA_CULTURAL_FILTERS.filter(f => f.stateCode === stateCode);
};

export const getCulturalFilterById = (id: string): CulturalFilter | undefined => {
  return INDIA_CULTURAL_FILTERS.find(f => f.id === id);
};

export const getFavoritableFilters = (): CulturalFilter[] => {
  return INDIA_CULTURAL_FILTERS.filter(f => f.isFavoritable);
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
  'TG': 'Telangana',
  'KL': 'Kerala',
  'GA': 'Goa',
  'DL': 'Delhi',
  'KA': 'Karnataka',
  'UP': 'Uttar Pradesh',
  'BR': 'Bihar',
  'HR': 'Haryana',
  'AS': 'Assam',
  'OR': 'Odisha',
  'MP': 'Madhya Pradesh'
};
