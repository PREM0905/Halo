# India Cultural Filters 🇮🇳

## Overview

The **India Vibes** cultural filter system allows users to visually experience regional Indian attire, festivals, and state identity in real-time through the HALO camera feature. This system is built with cultural authenticity, ethical representation, and Snapchat-level delight in mind.

## Features

### 1. **Regional Dress Filters** (8 States)

Experience traditional attire from different regions of India:

| Filter | State | Description | Animation |
|--------|-------|-------------|-----------|
| 🧥 Rajasthani Poshak | Rajasthan | Bandhani dupatta with vibrant colors and mirror work | Wave |
| 🪭 Punjabi Turban & Kurta | Punjab | Traditional pagdi turban and kurta | - |
| 🎎 Nauvari Saree | Maharashtra | Traditional 9-yard saree drape | Wave |
| 🧵 South Indian Lungi | Tamil Nadu | Lungi with traditional angavastram | - |
| 👗 Kanjeevaram Silk | Tamil Nadu | Luxurious temple silk with gold zari | Sparkle ✨ |
| 💃 Bengali Saree | West Bengal | Red-white saree with traditional bindi | - |
| 💃 Chaniya Choli | Gujarat | Navratri-style with mirror work | Sparkle 💫 |
| 🧥 Kashmiri Pheran | Kashmir | Embroidered warm winter shawl | Float |

**Cultural Notes:**
- No skin tone alteration - celebrating India as-is
- Authentic color palettes from each region
- Respectful representation (not costume-like)
- Educational cultural notes on each filter

### 2. **Festival Filters** (7 Major Celebrations)

Immersive festival experiences with dynamic animations:

| Filter | Festival | Description | Particles |
|--------|----------|-------------|-----------|
| 🪔 Diwali Glow | Diwali | Floating diyas, rangoli patterns, warm golden glow | 30 sparkles ✨ |
| 🎨 Holi Splash | Holi | Vibrant color bursts, rainbow explosions | 50 color bursts |
| 🌙 Eid Mubarak | Eid | Crescent moon, soft night tones | 40 stars ⭐ |
| 🪘 Navratri Nights | Navratri | Garba lights, rotating dandiya | 40 sparkles 💫 |
| 🍚 Pongal Harvest | Pongal | Sugarcane, harvest colors, celebration | Float 🌾 |
| 🏵️ Durga Puja | Durga Puja | Festive red tones, floral elements | 35 flowers 🌺 |
| 🌼 Onam Pookalam | Onam | Floral pookalam rangoli | 30 flowers 🌸 |

**Animation Types:**
- **Sparkle**: Twinkling particles that fade in/out
- **Float**: Gentle upward floating motion
- **Burst**: Explosive outward particle motion
- **Rotate**: Circular rotating animations
- **Wave**: Gentle wave/ripple effects

### 3. **State Identity Filters** (5 Landmarks)

Celebrate state pride with iconic monuments and landscapes:

| Filter | State | Landmark | Description |
|--------|-------|----------|-------------|
| 🏰 Hawa Mahal Pride | Rajasthan | Hawa Mahal | Jaipur's Palace of Winds silhouette |
| 🕌 Charminar Vibes | Telangana | Charminar | Hyderabad's iconic monument |
| 🏛️ Gateway of India | Maharashtra | Gateway | Mumbai's colonial-era landmark |
| 🌴 Kerala Backwaters | Kerala | Backwaters | Coconut palms, serene waters |
| 🏖️ Goa Vibes | Goa | Beach Paradise | Sunset overlay, beach waves |

## Technical Architecture

### Filter Data Structure

```typescript
interface CulturalFilter {
  id: string;                    // Unique identifier
  name: string;                  // Display name
  category: 'regional' | 'festival' | 'identity';
  state?: string;                // State name (if applicable)
  stateCode?: string;            // 2-letter code (RJ, PB, MH, etc.)
  description: string;           // User-facing description
  culturalNote?: string;         // Educational context
  colorGrade: {                  // Color adjustments
    brightness: number;          // 100 = normal
    contrast: number;
    saturation: number;
    warmth: number;              // Yellow/orange tint
    tint: string;                // RGBA color overlay
  };
  overlayAssets: CulturalFilterAsset[];  // Image overlays
  animationConfig: AnimationConfig;      // Particle animations
  cameraMode: 'front' | 'rear' | 'both';
  preview: {
    gradient: string;            // CSS gradient for thumbnail
    icon: string;                // Emoji icon
  };
  isFavoritable: boolean;        // Can be favorited
}
```

### Face Detection & Overlay System

The system uses **browser-native Face Detection API** (Chrome/Edge) with fallback to estimated positioning:

```typescript
// Detect face position
const facePosition = await detectFacePosition(videoElement);

// Estimate body parts from face
const bodyPosition = estimateBodyPosition(facePosition, width, height);

// Position overlays using anchors
const position = getAnchorPosition('shoulders', bodyPosition, width, height);

// Render overlay with blend modes
drawOverlay(ctx, image, position, opacity, blendMode);
```

**Anchor Points:**
- `shoulders`: Upper body clothing (sarees, dupattas)
- `head`: Headwear (turbans, bindis)
- `torso`: Full body overlays
- `center`: Screen-center elements

**Blend Modes:**
- `normal`: Standard overlay
- `multiply`: Darken effect
- `screen`: Lighten effect
- `overlay`: Enhanced contrast
- `color-dodge`: Bright highlights

### Particle Animation System

Real-time particle rendering for festival effects:

```typescript
// Create particles
const particles = createParticles(count, width, height, {
  emoji: '✨',           // or image URL
  size: 14,
  color: '#FFD700'
});

// Animation loop
requestAnimationFrame(() => {
  updateParticles(particles, width, height);  // Update positions
  drawParticles(ctx, particles);              // Render to canvas
});
```

**Particle Properties:**
- Position (x, y) with velocity (vx, vy)
- Size and color
- Life cycle (fade out over time)
- Physics (gravity, bounce on edges)

## User Experience

### Navigation

1. **Filter Category Switcher**
   - [Standard] [India Vibes 🇮🇳]
   - Tricolor gradient on India selection

2. **India Sub-Categories**
   - ✨ All (default)
   - 👘 Regional (8 filters)
   - 🎉 Festival (7 filters)
   - 🏛️ Identity (5 filters)

3. **Filter Carousel**
   - Horizontal scrolling
   - Emoji icons with gradient backgrounds
   - Active filter has white ring
   - Cultural notes on hover

4. **Favorite Filters**
   - ❤️ Heart icon on favoritable filters
   - Persists in localStorage
   - Quick access to loved filters

### Ethical Guidelines

✅ **DO:**
- Celebrate authentic regional diversity
- Educate users with cultural notes
- Use vibrant, joyful color palettes
- Make filters feel celebratory
- Respect cultural significance

❌ **DON'T:**
- Alter skin tones or facial features
- Make filters feel costume-like
- Appropriate sacred symbols
- Stereotype or caricature
- Use culturally insensitive imagery

## Assets Required

To fully activate the cultural filters, create PNG overlay images:

### Regional Dress Overlays
```
/public/assets/cultural-filters/
  ├── rajasthan-dupatta.png        (1080x1920, transparent)
  ├── punjab-turban.png
  ├── punjab-kurta.png
  ├── maharashtra-nauvari.png
  ├── south-india-lungi.png
  ├── south-india-angavastram.png
  ├── kanjeevaram-silk.png
  ├── bengal-saree.png
  ├── bengal-bindi.png
  ├── gujarat-chaniya-choli.png
  ├── kashmir-pheran.png
```

### Festival Animation Assets
```
  ├── diwali-diyas-animated.png
  ├── diwali-rangoli.png
  ├── holi-colors-spray.png
  ├── eid-crescent.png
  ├── navratri-garba-lights.png
  ├── pongal-sugarcane.png
  ├── durga-puja-dhunuchi.png
  ├── onam-pookalam.png
```

### State Identity Overlays
```
  ├── rajasthan-hawa-mahal-silhouette.png
  ├── telangana-charminar.png
  ├── maharashtra-gateway.png
  ├── kerala-palms.png
  ├── goa-beach-sunset.png
```

**Asset Specifications:**
- Resolution: 1080x1920 (portrait) or 1920x1080 (landscape)
- Format: PNG with transparency
- Size: < 500KB per image (optimize with TinyPNG)
- Blend-friendly: Design for overlay/multiply blend modes

## Location-Based Suggestions

Coming soon: **"Try your State 🇮🇳"** feature

When user grants location permission:
1. Detect user's state via geolocation
2. Show banner: "You're in Rajasthan! Try these filters: [Poshak] [Hawa Mahal]"
3. Auto-filter suggestions based on state

## Browser Compatibility

| Feature | Chrome | Edge | Safari | Firefox |
|---------|--------|------|--------|---------|
| Camera API | ✅ | ✅ | ✅ | ✅ |
| Face Detection | ✅ | ✅ | ❌ (fallback) | ❌ (fallback) |
| Canvas Overlays | ✅ | ✅ | ✅ | ✅ |
| Particle Animations | ✅ | ✅ | ✅ | ✅ |
| Color Grading | ✅ | ✅ | ✅ | ✅ |

**Fallback Strategy:**
- Face Detection: Uses estimated upper-center positioning
- Performance: Reduces particle count on low-end devices
- Assets: Progressive loading with placeholders

## Performance Optimizations

1. **Image Caching**: All filter assets cached in `Map<string, HTMLImageElement>`
2. **Lazy Loading**: Assets loaded only when filter selected
3. **Canvas Rendering**: 30 FPS cap for particle animations
4. **Memory Management**: Cleanup on filter switch/unmount
5. **Particle Pooling**: Reuse particle objects instead of creating new ones

## Future Enhancements

### V2 Features (Roadmap)
- [ ] **More States**: Add all 28 states + 8 UTs
- [ ] **Custom Filters**: User-generated cultural filters
- [ ] **AR Effects**: 3D face mesh overlays (MediaPipe)
- [ ] **Music Integration**: Background festival music
- [ ] **Sticker Packs**: Cultural stickers (bindis, jewelry, flowers)
- [ ] **Dance Filters**: Bharatanatyam, Kathak mudras
- [ ] **Food Filters**: Regional cuisine overlays
- [ ] **Language Text**: Multi-language captions (Hindi, Tamil, Bengali, etc.)

### Community Contributions
- Submit your state's filter designs
- Suggest new festivals to celebrate
- Provide cultural accuracy feedback
- Report insensitive content

## Usage Example

```typescript
import { Camera } from '@/components/Camera';

// In your component
<Camera
  isOpen={showCamera}
  onClose={() => setShowCamera(false)}
  destination="feed"
/>

// Camera will automatically include India Vibes filters
// User can toggle between Standard and India categories
```

## Credits

**Designed with love for India 🇮🇳**

This feature celebrates the incredible cultural diversity of India. Filters are created with research and respect for regional traditions. We acknowledge that this is V1 and welcome community feedback to improve cultural authenticity.

**Special Thanks:**
- Cultural consultants for regional authenticity
- HALO community for testing and feedback
- Open-source community for Canvas/WebRTC tools

---

**Built with:**
- Next.js 14 + React 19 + TypeScript
- Canvas API + WebRTC
- Face Detection API (Chrome/Edge)
- Framer Motion for animations

**License:** MIT (HALO project)

**Contact:** For cultural accuracy concerns or filter requests, open an issue on GitHub.
