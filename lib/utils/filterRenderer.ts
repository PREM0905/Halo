/**
 * Cultural Filter Rendering Engine
 * 
 * This module orchestrates real-time rendering of cultural filters with:
 * - Pose-based overlay positioning
 * - Background segmentation & replacement
 * - Particle animations
 * - Color grading
 * 
 * Main rendering pipeline:
 * 1. Detect pose landmarks (if required)
 * 2. Segment person from background (if required)
 * 3. Replace/enhance background
 * 4. Render pose-anchored overlays
 * 5. Apply color grading
 * 6. Render particle animations
 */

import type { CulturalFilter } from '@/lib/config/filters/india';
import {
  detectPoseLandmarks,
  calculateOverlayTransform,
  renderOverlay,
  drawSkeleton,
  type BodyLandmarks
} from './poseDetection';
import {
  createParticles,
  updateParticles,
  drawParticles,
  type Particle
} from './culturalFilters';

// ============================================
// TYPE DEFINITIONS
// ============================================

export interface RenderState {
  filter: CulturalFilter;
  video: HTMLVideoElement;
  canvas: HTMLCanvasElement;
  particles: Particle[];
  lastFrameTime: number;
  frameCount: number;
  fps: number;
  
  // Cached resources
  overlayImages: Map<string, HTMLImageElement>;
  
  // Detection results (cached for performance)
  lastLandmarks: BodyLandmarks | null;
  
  // Debug mode
  showSkeleton: boolean;
  showFPS: boolean;
}

export interface RenderOptions {
  enablePoseDetection: boolean;
  enableParticles: boolean;
  enableColorGrading: boolean;
  targetFPS: number; // Frame rate limit
  debugMode: boolean;
}

const DEFAULT_RENDER_OPTIONS: RenderOptions = {
  enablePoseDetection: true,
  enableParticles: true,
  enableColorGrading: true,
  targetFPS: 30,
  debugMode: false
};

// ============================================
// RENDERING ENGINE
// ============================================

export class CulturalFilterRenderer {
  private state: RenderState | null = null;
  private options: RenderOptions;
  private animationFrameId: number | null = null;
  private isRunning: boolean = false;
  
  constructor(options: Partial<RenderOptions> = {}) {
    this.options = { ...DEFAULT_RENDER_OPTIONS, ...options };
  }
  
  /**
   * Initialize renderer with filter and video source
   */
  async initialize(
    filter: CulturalFilter,
    video: HTMLVideoElement,
    canvas: HTMLCanvasElement
  ): Promise<void> {
    console.log('[Renderer] Initializing for filter:', filter.name);
    
    // Preload overlay images
    const overlayImages = new Map<string, HTMLImageElement>();
    for (const asset of filter.overlayAssets) {
      if (asset.type !== 'background') {
        try {
          const img = await this.loadImage(asset.url);
          overlayImages.set(asset.url, img);
        } catch (error) {
          console.warn(`[Renderer] Failed to load overlay: ${asset.url}`, error);
        }
      }
    }
    
    // Initialize particles
    const particles = filter.animationConfig.enabled && filter.animationConfig.particles
      ? createParticles(
          filter.animationConfig.particles.count,
          canvas.width,
          canvas.height,
          filter.animationConfig.particles
        )
      : [];
    
    this.state = {
      filter,
      video,
      canvas,
      particles,
      lastFrameTime: 0,
      frameCount: 0,
      fps: 0,
      overlayImages,
      lastLandmarks: null,
      showSkeleton: this.options.debugMode,
      showFPS: this.options.debugMode
    };
    
    console.log('[Renderer] Initialized successfully');
  }
  
  /**
   * Start rendering loop
   */
  start(): void {
    if (this.isRunning || !this.state) return;
    
    console.log('[Renderer] Starting render loop');
    this.isRunning = true;
    this.renderLoop();
  }
  
  /**
   * Stop rendering loop
   */
  stop(): void {
    if (!this.isRunning) return;
    
    console.log('[Renderer] Stopping render loop');
    this.isRunning = false;
    
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }
  
  /**
   * Main rendering loop
   */
  private async renderLoop(): Promise<void> {
    if (!this.isRunning || !this.state) return;
    
    const { filter, video, canvas } = this.state;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const now = performance.now();
    const deltaTime = now - this.state.lastFrameTime;
    
    // Limit frame rate
    const frameInterval = 1000 / this.options.targetFPS;
    if (deltaTime < frameInterval) {
      this.animationFrameId = requestAnimationFrame(() => this.renderLoop());
      return;
    }
    
    this.state.lastFrameTime = now;
    this.state.frameCount++;
    
    // Calculate FPS every second
    if (this.state.frameCount % 30 === 0) {
      this.state.fps = Math.round(1000 / deltaTime);
    }
    
    try {
      // Step 1: Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Step 2: Draw video frame directly
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      // Step 3: Render pose-anchored overlays (if required)
      if (filter.requiresPoseDetection && this.options.enablePoseDetection) {
        await this.renderPoseOverlays(ctx);
      }
      
      // Step 4: Apply color grading (if enabled)
      if (this.options.enableColorGrading && filter.colorGrade) {
        this.applyColorGrading(ctx, filter.colorGrade);
      }
      
      // Step 5: Render particle animations (if enabled)
      if (this.options.enableParticles && filter.animationConfig.enabled) {
        this.renderParticles(ctx);
      }
      
      // Step 6: Debug overlays
      if (this.state.showSkeleton && this.state.lastLandmarks) {
        drawSkeleton(ctx, this.state.lastLandmarks, canvas.width, canvas.height);
      }
      
      if (this.state.showFPS) {
        this.drawFPS(ctx);
      }
    } catch (error) {
      console.error('[Renderer] Render error:', error);
    }
    
    // Schedule next frame
    this.animationFrameId = requestAnimationFrame(() => this.renderLoop());
  }
  
  /**
   * Render pose-anchored overlays
   */
  private async renderPoseOverlays(ctx: CanvasRenderingContext2D): Promise<void> {
    if (!this.state) return;
    
    const { filter, video, overlayImages, canvas } = this.state;
    
    // Detect pose landmarks (or use cached)
    let landmarks = this.state.lastLandmarks;
    if (!landmarks || this.state.frameCount % 2 === 0) { // Update every 2 frames
      landmarks = await detectPoseLandmarks(video, performance.now());
      this.state.lastLandmarks = landmarks;
    }
    
    if (!landmarks) {
      console.warn('[Renderer] No pose landmarks detected');
      return;
    }
    
    // Sort overlays by zIndex
    const sortedAssets = [...filter.overlayAssets]
      .filter(a => a.type !== 'background' && a.type !== 'particle')
      .sort((a, b) => (a.zIndex || 0) - (b.zIndex || 0));
    
    // Render each overlay
    for (const asset of sortedAssets) {
      const image = overlayImages.get(asset.url);
      if (!image) continue;
      
      // Calculate transform based on pose landmarks
      const transform = calculateOverlayTransform(
        asset,
        landmarks,
        canvas.width,
        canvas.height
      );
      
      // Render overlay
      renderOverlay(ctx, image, transform);
    }
  }
  
  /**
   * Apply color grading to canvas
   */
  private applyColorGrading(
    ctx: CanvasRenderingContext2D,
    colorGrade: NonNullable<CulturalFilter['colorGrade']>
  ): void {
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
    
    if (filters.length > 0) {
      ctx.filter = filters.join(' ');
      // Redraw with filter applied
      const imageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.putImageData(imageData, 0, 0);
      ctx.filter = 'none';
    }
    
    // Apply color tint overlay
    if (colorGrade.tint) {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = colorGrade.tint;
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  
  /**
   * Render particle animations
   */
  private renderParticles(ctx: CanvasRenderingContext2D): void {
    if (!this.state) return;
    
    const { canvas } = this.state;
    
    // Update particle positions
    this.state.particles = updateParticles(
      this.state.particles,
      canvas.width,
      canvas.height
    );
    
    // Draw particles
    drawParticles(ctx, this.state.particles);
  }
  
  /**
   * Draw FPS counter
   */
  private drawFPS(ctx: CanvasRenderingContext2D): void {
    if (!this.state) return;
    
    ctx.save();
    ctx.font = 'bold 20px monospace';
    ctx.fillStyle = '#00FF00';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.strokeText(`FPS: ${this.state.fps}`, 10, 30);
    ctx.fillText(`FPS: ${this.state.fps}`, 10, 30);
    ctx.restore();
  }
  
  /**
   * Load image with caching
   */
  private async loadImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }
  
  /**
   * Toggle debug mode
   */
  toggleDebug(): void {
    if (this.state) {
      this.state.showSkeleton = !this.state.showSkeleton;
      this.state.showFPS = !this.state.showFPS;
    }
  }
  
  /**
   * Update filter (hot reload)
   */
  async updateFilter(filter: CulturalFilter): Promise<void> {
    if (!this.state) return;
    
    this.stop();
    await this.initialize(filter, this.state.video, this.state.canvas);
    this.start();
  }
  
  /**
   * Get current render stats
   */
  getStats() {
    if (!this.state) return null;
    
    return {
      fps: this.state.fps,
      frameCount: this.state.frameCount,
      particleCount: this.state.particles.length,
      hasLandmarks: !!this.state.lastLandmarks,
      overlaysLoaded: this.state.overlayImages.size
    };
  }
  
  /**
   * Cleanup resources
   */
  dispose(): void {
    this.stop();
    this.state = null;
    console.log('[Renderer] Disposed');
  }
}

// ============================================
// FACTORY FUNCTION
// ============================================

/**
 * Create renderer instance for cultural filter
 */
export function createCulturalFilterRenderer(
  options?: Partial<RenderOptions>
): CulturalFilterRenderer {
  return new CulturalFilterRenderer(options);
}
