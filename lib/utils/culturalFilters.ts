// Simple face detection and overlay positioning utilities
// V1: Basic detection using browser APIs
// V2: Can be upgraded to TensorFlow.js or MediaPipe for advanced pose detection

export interface FacePosition {
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
}

export interface BodyPosition {
  shoulders: { x: number; y: number; width: number };
  torso: { x: number; y: number; width: number; height: number };
  head: { x: number; y: number; width: number; height: number };
}

/**
 * Detect face position using browser's Face Detection API (if available)
 * Falls back to estimated positioning based on canvas dimensions
 */
export async function detectFacePosition(
  video: HTMLVideoElement
): Promise<FacePosition | null> {
  try {
    // Check if Face Detection API is available (Chrome/Edge)
    if ('FaceDetector' in window) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const faceDetector = new (window as any).FaceDetector({
        fastMode: true,
        maxDetectedFaces: 1
      });
      
      const faces = await faceDetector.detect(video);
      
      if (faces && faces.length > 0) {
        const face = faces[0];
        return {
          x: face.boundingBox.x,
          y: face.boundingBox.y,
          width: face.boundingBox.width,
          height: face.boundingBox.height,
          confidence: face.confidence || 1
        };
      }
    }
    
    // Fallback: Estimate face position (upper-center of frame)
    return {
      x: video.videoWidth * 0.3,
      y: video.videoHeight * 0.15,
      width: video.videoWidth * 0.4,
      height: video.videoHeight * 0.35,
      confidence: 0.5
    };
  } catch (error) {
    console.error('Face detection error:', error);
    return null;
  }
}

/**
 * Estimate body position based on face detection
 * Used for upper-body overlays like clothing
 */
export function estimateBodyPosition(
  facePosition: FacePosition,
  videoWidth: number,
  videoHeight: number
): BodyPosition {
  const faceBottomY = facePosition.y + facePosition.height;
  const faceCenterX = facePosition.x + facePosition.width / 2;
  
  // Shoulders typically start just below the face
  const shoulderY = faceBottomY + (facePosition.height * 0.1);
  const shoulderWidth = facePosition.width * 1.8;
  
  // Torso extends from shoulders downward
  const torsoHeight = videoHeight * 0.4;
  
  return {
    shoulders: {
      x: faceCenterX - shoulderWidth / 2,
      y: shoulderY,
      width: shoulderWidth
    },
    torso: {
      x: faceCenterX - shoulderWidth / 2,
      y: shoulderY,
      width: shoulderWidth,
      height: torsoHeight
    },
    head: {
      x: facePosition.x,
      y: facePosition.y,
      width: facePosition.width,
      height: facePosition.height
    }
  };
}

/**
 * Draw overlay image on canvas at specified position
 */
export function drawOverlay(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  position: { x: number; y: number; width: number; height: number },
  opacity: number = 1,
  blendMode: string = 'normal'
): void {
  const previousAlpha = ctx.globalAlpha;
  const previousCompositeOp = ctx.globalCompositeOperation;
  
  ctx.globalAlpha = opacity;
  ctx.globalCompositeOperation = blendMode as GlobalCompositeOperation;
  
  ctx.drawImage(
    image,
    position.x,
    position.y,
    position.width,
    position.height
  );
  
  ctx.globalAlpha = previousAlpha;
  ctx.globalCompositeOperation = previousCompositeOp;
}

/**
 * Create animated particles for festival filters
 */
export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  emoji?: string;
  color?: string;
  life: number;
  maxLife: number;
}

export function createParticles(
  count: number,
  width: number,
  height: number,
  config: {
    emoji?: string;
    color?: string;
    size: number;
    speed?: number;
  }
): Particle[] {
  const particles: Particle[] = [];
  
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (config.speed || 2),
      vy: (Math.random() - 0.5) * (config.speed || 2),
      size: config.size + Math.random() * 5,
      emoji: config.emoji,
      color: config.color,
      life: Math.random() * 100,
      maxLife: 100
    });
  }
  
  return particles;
}

/**
 * Update particle positions and lifespans
 */
export function updateParticles(
  particles: Particle[],
  width: number,
  height: number
): Particle[] {
  return particles
    .map(p => {
      // Update position
      p.x += p.vx;
      p.y += p.vy;
      
      // Bounce off edges
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
      
      // Update life
      p.life -= 1;
      
      return p;
    })
    .filter(p => p.life > 0); // Remove dead particles
}

/**
 * Draw particles on canvas
 */
export function drawParticles(
  ctx: CanvasRenderingContext2D,
  particles: Particle[]
): void {
  particles.forEach(p => {
    const opacity = p.life / p.maxLife;
    ctx.globalAlpha = opacity;
    
    if (p.emoji) {
      ctx.font = `${p.size}px Arial`;
      ctx.fillText(p.emoji, p.x, p.y);
    } else if (p.color) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  
  ctx.globalAlpha = 1;
}

/**
 * Apply color grading to canvas
 */
export function applyColorGrade(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  colorGrade: {
    brightness?: number;
    contrast?: number;
    saturation?: number;
    warmth?: number;
    tint?: string;
  }
): void {
  // Build CSS filter string
  const filters: string[] = [];
  
  if (colorGrade.brightness) {
    filters.push(`brightness(${colorGrade.brightness}%)`);
  }
  if (colorGrade.contrast) {
    filters.push(`contrast(${colorGrade.contrast}%)`);
  }
  if (colorGrade.saturation) {
    filters.push(`saturate(${colorGrade.saturation}%)`);
  }
  
  // Apply CSS filters
  if (filters.length > 0) {
    ctx.filter = filters.join(' ');
  }
  
  // Apply tint overlay
  if (colorGrade.tint) {
    ctx.fillStyle = colorGrade.tint;
    ctx.fillRect(0, 0, width, height);
  }
  
  // Reset filter
  ctx.filter = 'none';
}

/**
 * Load image from URL with caching
 */
const imageCache = new Map<string, HTMLImageElement>();

export async function loadImage(url: string): Promise<HTMLImageElement> {
  // Check cache
  if (imageCache.has(url)) {
    return imageCache.get(url)!;
  }
  
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      imageCache.set(url, img);
      resolve(img);
    };
    
    img.onerror = () => {
      reject(new Error(`Failed to load image: ${url}`));
    };
    
    img.src = url;
  });
}

/**
 * Preload all filter assets for smooth switching
 */
export async function preloadFilterAssets(
  assetUrls: string[]
): Promise<Map<string, HTMLImageElement>> {
  const loadPromises = assetUrls
    .filter(url => url && url !== '')
    .map(url => loadImage(url).catch(err => {
      console.warn(`Failed to preload ${url}:`, err);
      return null;
    }));
  
  const images = await Promise.all(loadPromises);
  
  const assetMap = new Map<string, HTMLImageElement>();
  assetUrls.forEach((url, index) => {
    if (images[index]) {
      assetMap.set(url, images[index]!);
    }
  });
  
  return assetMap;
}

/**
 * Get anchor position for overlay based on body detection
 */
export function getAnchorPosition(
  anchor: 'shoulders' | 'head' | 'torso' | 'center',
  bodyPosition: BodyPosition,
  videoWidth: number,
  videoHeight: number
): { x: number; y: number; width: number; height: number } {
  switch (anchor) {
    case 'head':
      return {
        x: bodyPosition.head.x,
        y: bodyPosition.head.y,
        width: bodyPosition.head.width,
        height: bodyPosition.head.height
      };
    case 'shoulders':
      return {
        x: bodyPosition.shoulders.x,
        y: bodyPosition.shoulders.y,
        width: bodyPosition.shoulders.width,
        height: bodyPosition.shoulders.width * 0.4 // Aspect ratio
      };
    case 'torso':
      return {
        x: bodyPosition.torso.x,
        y: bodyPosition.torso.y,
        width: bodyPosition.torso.width,
        height: bodyPosition.torso.height
      };
    case 'center':
    default:
      return {
        x: 0,
        y: 0,
        width: videoWidth,
        height: videoHeight
      };
  }
}

/**
 * Check if browser supports face detection
 */
export function supportsFaceDetection(): boolean {
  return 'FaceDetector' in window;
}

/**
 * Get user's location-based state suggestion (requires permission)
 */
export async function getLocationBasedState(): Promise<string | null> {
  try {
    // Check if geolocation is available
    if (!navigator.geolocation) {
      return null;
    }
    
    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          // In production, you'd call a geocoding API here
          // For now, return null (can be extended with actual geocoding)
          console.log('Location:', position.coords);
          resolve(null);
        },
        (error) => {
          console.warn('Location permission denied:', error);
          resolve(null);
        },
        { timeout: 5000 }
      );
    });
  } catch (error) {
    console.error('Geolocation error:', error);
    return null;
  }
}
