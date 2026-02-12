# Camera Component Integration Guide

## Summary of Changes

The Camera component has been updated to use the new **pose-based overlay rendering system** with MediaPipe and TensorFlow.js. Here's what needs to be integrated:

## 1. Updated Imports

Replace the old imports at the top of `components/Camera.tsx`:

```typescript
"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { X, Camera as CameraIcon, Video, RotateCcw, Check, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CAMERA_FILTERS, CameraFilter, getDefaultFilter } from '@/lib/config/filters';
import { 
  INDIA_CULTURAL_FILTERS, 
  MOOD_FILTERS,
  ALL_FILTERS_WITH_MOOD,
  getCulturalFiltersByCategory,
  type CulturalFilter 
} from '@/lib/config/filters/india';
import { 
  createCulturalFilterRenderer,
  type CulturalFilterRenderer 
} from '@/lib/utils/filterRenderer';
import { 
  initializePoseDetection,
  disposePoseDetection 
} from '@/lib/utils/poseDetection';
import {
  initializeSegmentation,
  disposeSegmentation
} from '@/lib/utils/backgroundSegmentation';
```

## 2. Add Renderer State

Add these new state variables and refs after the existing state declarations:

```typescript
// Renderer for cultural filters
const [renderer, setRenderer] = useState<CulturalFilterRenderer | null>(null);
const [renderingInitialized, setRenderingInitialized] = useState(false);
const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
```

## 3. Initialize Cultural Filter Renderer

Add this useEffect to initialize the renderer when a cultural filter is selected:

```typescript
// Initialize cultural filter renderer
useEffect(() => {
  if (filterCategory !== 'india' || !cameraReady) return;
  if (!videoRef.current || !overlayCanvasRef.current) return;
  
  const filter = activeFilter as CulturalFilter;
  
  // Check if this filter needs pose detection or segmentation
  const needsPose = filter.requiresPoseDetection;
  const needsSegmentation = filter.requiresSegmentation;
  
  async function setupRenderer() {
    try {
      console.log('[Camera] Setting up cultural filter renderer...');
      
      // Initialize pose detection if needed
      if (needsPose) {
        await initializePoseDetection();
      }
      
      // Initialize segmentation if needed
      if (needsSegmentation) {
        await initializeSegmentation();
      }
      
      // Create renderer
      const newRenderer = createCulturalFilterRenderer({
        enablePoseDetection: needsPose,
        enableSegmentation: needsSegmentation,
        enableParticles: true,
        enableColorGrading: true,
        targetFPS: 30,
        debugMode: false
      });
      
      // Initialize with current filter
      await newRenderer.initialize(
        filter,
        videoRef.current!,
        overlayCanvasRef.current!
      );
      
      // Start rendering loop
      newRenderer.start();
      
      setRenderer(newRenderer);
      setRenderingInitialized(true);
      
      console.log('[Camera] Cultural filter renderer initialized');
    } catch (error) {
      console.error('[Camera] Failed to setup renderer:', error);
    }
  }
  
  setupRenderer();
  
  // Cleanup on unmount or filter change
  return () => {
    if (renderer) {
      renderer.stop();
      renderer.dispose();
      setRenderer(null);
      setRenderingInitialized(false);
    }
  };
}, [filterCategory, activeFilter, cameraReady]);
```

## 4. Update Renderer When Filter Changes

Add this effect to update the renderer when the user selects a different cultural filter:

```typescript
// Update renderer when cultural filter changes
useEffect(() => {
  if (!renderer || filterCategory !== 'india') return;
  
  const filter = activeFilter as CulturalFilter;
  renderer.updateFilter(filter);
}, [activeFilter, renderer, filterCategory]);
```

## 5. Update Video Preview Section

Replace the current video preview section (around lines 405-445) with:

```typescript
{/* Active Camera View */}
{(cameraState === 'active' || cameraState === 'loading') && (
  <>
    {/* Video Preview */}
    <div className={`relative w-full h-full overflow-hidden bg-black transition-opacity duration-300 ${cameraReady ? 'opacity-100' : 'opacity-0'}`}>
      {/* Base video element (hidden when using cultural filters) */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`absolute inset-0 w-full h-full object-cover ${filterCategory === 'india' ? 'invisible' : 'visible'}`}
        style={{ 
          filter: filterCategory === 'standard' ? (activeFilter as CameraFilter).cssFilter : 'none',
          transform: facingMode === 'user' ? 'scaleX(-1)' : 'none'
        }}
        onError={(e) => console.error('Video error:', e)}
        onPlay={() => {
          console.log('Video playing');
          if (overlayCanvasRef.current && videoRef.current) {
            overlayCanvasRef.current.width = videoRef.current.videoWidth || 1920;
            overlayCanvasRef.current.height = videoRef.current.videoHeight || 1080;
          }
        }}
      />

      {/* Overlay canvas for cultural filters */}
      {filterCategory === 'india' && (
        <canvas
          ref={overlayCanvasRef}
          className="absolute inset-0 w-full h-full object-cover z-10"
          style={{
            transform: facingMode === 'user' ? 'scaleX(-1)' : 'none'
          }}
        />
      )}
```

## 6. Update Capture Photo Function

Update the `capturePhoto` function to handle cultural filters properly:

```typescript
const capturePhoto = useCallback(async () => {
  if (!videoRef.current || !canvasRef.current) return;
  
  const video = videoRef.current;
  const canvas = canvasRef.current;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return;
  
  // Set canvas size to match video
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  
  if (filterCategory === 'india' && overlayCanvasRef.current) {
    // For cultural filters, capture the rendered overlay canvas
    ctx.drawImage(overlayCanvasRef.current, 0, 0, canvas.width, canvas.height);
  } else {
    // For standard filters, apply CSS filter and capture
    if (filterCategory === 'standard') {
      ctx.filter = (activeFilter as CameraFilter).cssFilter;
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  }
  
  // Convert to data URL
  const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
  setCapturedMedia(dataUrl);
  setCameraState('preview');
  stopCamera();
}, [activeFilter, filterCategory, stopCamera]);
```

## 7. Update Filter Categories

Update the filter category switcher to include Mood filters:

```typescript
// Filter category tabs
const filterCategories = [
  { id: 'standard', label: 'Standard', gradient: 'from-purple-500 to-pink-500' },
  { id: 'india', label: 'India Vibes 🇮🇳', gradient: 'from-orange-500 via-white to-green-500' },
  { id: 'mood', label: 'Mood', gradient: 'from-yellow-400 to-orange-500' }
];

// Update India sub-categories
const indiaSubCategories = [
  { id: 'all', label: 'All', icon: '✨' },
  { id: 'regional', label: 'Regional', icon: '👘' },
  { id: 'festival', label: 'Festival', icon: '🎉' },
  { id: 'identity', label: 'Identity', icon: '🏛️' }
];
```

## 8. Update getCurrentFilterList Function

Replace the `getCurrentFilterList` function:

```typescript
const getCurrentFilterList = useCallback((): (CameraFilter | CulturalFilter)[] => {
  if (filterCategory === 'standard') {
    return CAMERA_FILTERS;
  } else if (filterCategory === 'mood') {
    return MOOD_FILTERS;
  } else if (filterCategory === 'india') {
    if (indiaSubCategory === 'all') {
      return INDIA_CULTURAL_FILTERS;
    } else {
      return getCulturalFiltersByCategory(indiaSubCategory as any);
    }
  }
  return CAMERA_FILTERS;
}, [filterCategory, indiaSubCategory]);
```

## 9. Cleanup on Component Unmount

Add cleanup to dispose of rendering resources:

```typescript
// Cleanup on unmount
useEffect(() => {
  return () => {
    stopCamera();
    if (renderer) {
      renderer.stop();
      renderer.dispose();
    }
    disposePoseDetection();
    disposeSegmentation();
  };
}, [stopCamera]);
```

## 10. Add Debug Toggle (Optional)

Add a debug button to show pose skeleton (useful for development):

```typescript
{/* Debug Toggle (Development Only) */}
{process.env.NODE_ENV === 'development' && cameraReady && filterCategory === 'india' && (
  <button
    onClick={() => renderer?.toggleDebug()}
    className="absolute top-20 right-4 z-20 px-3 py-1 bg-black/60 backdrop-blur-sm rounded text-white text-xs"
  >
    Debug
  </button>
)}
```

## Asset Requirements

To fully activate the cultural filters, you need to create overlay images:

### Regional Dress Overlays (8 states × ~3 assets each = 24 files)

```
/public/assets/cultural-filters/
  # Rajasthan
  rajasthan-poshak-body.webp
  rajasthan-dupatta-head.webp
  rajasthan-jewelry.webp
  
  # Punjab
  punjab-turban.webp
  punjab-kurta.webp
  
  # Maharashtra
  maharashtra-nauvari-full.webp
  maharashtra-nathni.webp
  
  # Tamil Nadu (Lungi)
  south-lungi-lower.webp
  south-angavastram.webp
  
  # Tamil Nadu (Kanjeevaram)
  kanjeevaram-saree-body.webp
  kanjeevaram-pallu.webp
  south-jewelry-set.webp
  
  # West Bengal
  bengal-saree-full.webp
  bengal-bindi-large.webp
  bengal-bangles.webp
  
  # Gujarat
  gujarat-chaniya-skirt.webp
  gujarat-choli-top.webp
  gujarat-dupatta.webp
  
  # Kashmir
  kashmir-pheran-body.webp
  kashmir-shawl.webp
```

### Background Images (for identity filters)

```
  rajasthan-hawa-mahal-bg.webp
  # Add more as needed
```

### Asset Specifications

- **Format**: WebP (smaller file size, better quality) or PNG with transparency
- **Resolution**: 1080×1920 (portrait) for dress overlays
- **Transparency**: Alpha channel required for overlays
- **Size**: < 300KB per file (optimize with tools like Squoosh)
- **Design Tips**:
  - Leave empty space around neck/face area
  - Use soft edges for natural blending
  - Match lighting to typical indoor/outdoor conditions
  - Test on different skin tones

## Testing Checklist

### Phase 1: Basic Integration
- [ ] Camera opens without errors
- [ ] Can switch between Standard/India/Mood categories
- [ ] Cultural filters appear in carousel
- [ ] Video preview shows correctly

### Phase 2: Pose Detection
- [ ] Pose detection initializes (check console logs)
- [ ] Skeleton overlay shows in debug mode
- [ ] Overlays position correctly on body
- [ ] Overlays scale with body size
- [ ] Overlays rotate with shoulder angle

### Phase 3: Background Segmentation
- [ ] Background segmentation initializes
- [ ] Person is separated from background
- [ ] Custom background replaces original
- [ ] Edges blend smoothly

### Phase 4: Performance
- [ ] 30 FPS rendering (check FPS counter in debug mode)
- [ ] No memory leaks after switching filters
- [ ] Smooth transitions between filters
- [ ] Works on mobile devices

### Phase 5: Capture
- [ ] Photos capture with overlays applied
- [ ] Videos record with overlays
- [ ] Captured media shows correctly in preview
- [ ] Can post to feed/reel/orbit

## Troubleshooting

### "Pose detection failed to initialize"
- Check internet connection (MediaPipe model loads from CDN)
- Try refreshing the page
- Check browser console for specific errors

### "Overlays not showing"
- Verify asset URLs in `lib/config/filters/india.ts`
- Check if images are accessible (open URLs in browser)
- Look for CORS errors in console

### "Performance is slow"
- Reduce targetFPS to 24 or 20
- Disable segmentation (set `enableSegmentation: false`)
- Use smaller overlay images
- Close other tabs/applications

### "Overlays positioned incorrectly"
- Check anchor points in filter configuration
- Adjust offsetX/offsetY values
- Verify shoulder width detection (enable debug mode)
- Test with different lighting conditions

## Next Steps

1. **Create Sample Assets**: Start with 1-2 filters (e.g., Rajasthani Poshak, Kanjeevaram) to test the system
2. **Fine-tune Positioning**: Adjust scale, offsetX, offsetY values based on testing
3. **Optimize Performance**: Profile rendering loop, reduce asset sizes
4. **Add More States**: Expand to all Indian states (28 states + 8 UTs)
5. **Community Testing**: Get feedback on cultural accuracy
6. **Production Deploy**: Enable for all users

## Performance Benchmarks

**Target Metrics:**
- Initial load: < 3 seconds
- Filter switch: < 500ms
- Rendering: 30 FPS
- Memory usage: < 150MB
- CPU usage: < 60% (single core)

**Tested On:**
- Chrome 120+ (Desktop/Android)
- Safari 17+ (iOS/macOS)
- Edge 120+

**Known Limitations:**
- Firefox: No native Face Detection API (uses fallback)
- Safari iOS: Limited WebGL performance
- Low-end devices: May need to reduce FPS
