// Camera filters configuration for HALO
// Each filter can be applied in real-time using CSS filters or Canvas

import { INDIA_CULTURAL_FILTERS, type CulturalFilter } from './filters/india';

export interface CameraFilter {
  id: string;
  name: string;
  category: 'aesthetic' | 'vibe' | 'night' | 'campus' | 'signature' | 'india';
  
  // CSS filter values for real-time preview
  cssFilter: string;
  
  // Canvas processing values (for more advanced effects)
  canvasSettings?: {
    brightness?: number;      // 0-200 (100 = normal)
    contrast?: number;        // 0-200 (100 = normal)
    saturation?: number;      // 0-200 (100 = normal)
    temperature?: number;     // -100 to 100 (0 = normal, positive = warm, negative = cool)
    tint?: number;           // -100 to 100 (0 = normal, positive = magenta, negative = green)
    vignette?: number;       // 0-100 (0 = none, 100 = strong)
    grain?: number;          // 0-100 (0 = none, 100 = heavy grain)
  };
  
  // Preview thumbnail settings
  preview: {
    gradient?: string;       // CSS gradient for preview chip
    icon?: string;          // Emoji or icon for preview
  };
}

export const CAMERA_FILTERS: CameraFilter[] = [
  // No filter (original)
  {
    id: 'none',
    name: 'Original',
    category: 'aesthetic',
    cssFilter: 'none',
    preview: {
      icon: '✨',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }
  },
  
  // Warm / Golden Hour
  {
    id: 'golden',
    name: 'Golden Hour',
    category: 'aesthetic',
    cssFilter: 'sepia(30%) saturate(130%) brightness(105%) contrast(105%)',
    canvasSettings: {
      brightness: 105,
      contrast: 105,
      saturation: 130,
      temperature: 20,
      tint: 5
    },
    preview: {
      icon: '🌅',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  },
  
  // Neon Night
  {
    id: 'neon',
    name: 'Neon Night',
    category: 'night',
    cssFilter: 'saturate(180%) brightness(90%) contrast(120%) hue-rotate(330deg)',
    canvasSettings: {
      brightness: 90,
      contrast: 120,
      saturation: 180,
      temperature: -10,
      vignette: 30
    },
    preview: {
      icon: '🌃',
      gradient: 'linear-gradient(135deg, #FA8BFF 0%, #2BD2FF 52%, #2BFF88 90%)'
    }
  },
  
  // Soft Grain (Film)
  {
    id: 'grain',
    name: 'Soft Grain',
    category: 'aesthetic',
    cssFilter: 'contrast(110%) brightness(95%) saturate(85%)',
    canvasSettings: {
      brightness: 95,
      contrast: 110,
      saturation: 85,
      grain: 45,
      temperature: 5
    },
    preview: {
      icon: '📷',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    }
  },
  
  // Noir (Black & White)
  {
    id: 'noir',
    name: 'Noir',
    category: 'aesthetic',
    cssFilter: 'grayscale(100%) contrast(130%) brightness(95%)',
    canvasSettings: {
      brightness: 95,
      contrast: 130,
      saturation: 0,
      vignette: 40
    },
    preview: {
      icon: '🎬',
      gradient: 'linear-gradient(135deg, #434343 0%, #000000 100%)'
    }
  },
  
  // Halo Glow (Signature)
  {
    id: 'halo',
    name: 'Halo Glow',
    category: 'signature',
    cssFilter: 'brightness(110%) saturate(120%) contrast(105%) blur(0.3px)',
    canvasSettings: {
      brightness: 110,
      contrast: 105,
      saturation: 120,
      temperature: 10,
      vignette: 20
    },
    preview: {
      icon: '✨',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    }
  },
  
  // Campus Vibes
  {
    id: 'campus',
    name: 'Campus',
    category: 'campus',
    cssFilter: 'saturate(110%) brightness(105%) contrast(100%)',
    canvasSettings: {
      brightness: 105,
      contrast: 100,
      saturation: 110,
      temperature: 5
    },
    preview: {
      icon: '🎓',
      gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)'
    }
  },
  
  // Cool Tone
  {
    id: 'cool',
    name: 'Cool Tone',
    category: 'vibe',
    cssFilter: 'saturate(90%) brightness(100%) contrast(105%) hue-rotate(10deg)',
    canvasSettings: {
      brightness: 100,
      contrast: 105,
      saturation: 90,
      temperature: -15,
      tint: -5
    },
    preview: {
      icon: '❄️',
      gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)'
    }
  },
  
  // Vintage
  {
    id: 'vintage',
    name: 'Vintage',
    category: 'aesthetic',
    cssFilter: 'sepia(50%) saturate(80%) brightness(105%) contrast(90%)',
    canvasSettings: {
      brightness: 105,
      contrast: 90,
      saturation: 80,
      temperature: 15,
      grain: 30,
      vignette: 35
    },
    preview: {
      icon: '📼',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    }
  },
  
  // Vivid
  {
    id: 'vivid',
    name: 'Vivid',
    category: 'vibe',
    cssFilter: 'saturate(150%) brightness(105%) contrast(110%)',
    canvasSettings: {
      brightness: 105,
      contrast: 110,
      saturation: 150,
      temperature: 5
    },
    preview: {
      icon: '🌈',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  },
  
  // Moody
  {
    id: 'moody',
    name: 'Moody',
    category: 'night',
    cssFilter: 'saturate(70%) brightness(85%) contrast(120%)',
    canvasSettings: {
      brightness: 85,
      contrast: 120,
      saturation: 70,
      temperature: -5,
      vignette: 45
    },
    preview: {
      icon: '🌙',
      gradient: 'linear-gradient(135deg, #434343 0%, #000000 100%)'
    }
  },
  
  // Pastel
  {
    id: 'pastel',
    name: 'Pastel',
    category: 'aesthetic',
    cssFilter: 'saturate(80%) brightness(115%) contrast(90%)',
    canvasSettings: {
      brightness: 115,
      contrast: 90,
      saturation: 80,
      temperature: 10,
      tint: 5
    },
    preview: {
      icon: '🦄',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    }
  }
];

// Helper functions
export const getFilterById = (id: string): CameraFilter | CulturalFilter | undefined => {
  const standardFilter = CAMERA_FILTERS.find(f => f.id === id);
  if (standardFilter) return standardFilter;
  
  const culturalFilter = INDIA_CULTURAL_FILTERS.find(f => f.id === id);
  return culturalFilter;
};

export const getFiltersByCategory = (category: CameraFilter['category']): CameraFilter[] => {
  if (category === 'india') {
    return CAMERA_FILTERS.filter(f => f.category === 'india');
  }
  return CAMERA_FILTERS.filter(f => f.category === category);
};

export const getDefaultFilter = (): CameraFilter => {
  return CAMERA_FILTERS[0]; // Original/None
};

// Export cultural filters for specialized handling
export { INDIA_CULTURAL_FILTERS, type CulturalFilter } from './filters/india';
export * from './filters/india';
