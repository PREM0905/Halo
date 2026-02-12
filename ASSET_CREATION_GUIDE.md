# Step-by-Step Guide: Creating Cultural Filter Overlay Assets

## Overview
This guide shows you how to create the PNG/WebP overlay images that will appear on users when they select regional filters.

---

## 🎨 Option 1: Design Using Photoshop/Illustrator (Recommended)

### Step 1: Set Up Your Canvas
```
Dimensions: 1080 × 1920 pixels
Resolution: 72 DPI (web)
Color Mode: RGB
Background: Transparent
```

### Step 2: Research Authentic Designs
1. Google search: "Rajasthani poshak traditional dress"
2. Look at museum references (e.g., National Museum India)
3. Study colors, patterns, draping styles
4. Note jewelry placement

### Step 3: Create the Overlay
**For Dress Overlays (e.g., rajasthan-poshak-body.webp):**
1. Draw/trace the dress shape
2. Position it CENTER-aligned
3. Leave space around neck/face (don't cover face)
4. Add traditional patterns (bandhani, block prints)
5. Use vibrant authentic colors (pink, orange, red for Rajasthan)

**For Headwear (e.g., rajasthan-dupatta-head.webp):**
1. Design the dupatta/turban
2. Position over head/shoulders area
3. Show natural draping
4. Semi-transparent fabric effect

**For Jewelry (e.g., rajasthan-jewelry.webp):**
1. Design necklace, earrings, maang tikka
2. Position on face/neck area
3. Use gold colors with detail
4. Set blend mode to "Screen" for glowing effect

### Step 4: Add Soft Edges
1. Select all layers
2. Apply feather: 2-3px
3. This prevents harsh cutouts

### Step 5: Export
**Photoshop:**
- File → Export → Export As
- Format: PNG-24 (with transparency)
- Check "Transparency" box
- Quality: 100%

**Illustrator:**
- File → Export → Export for Screens
- Format: PNG
- Check "Transparent" background

### Step 6: Compress to WebP
1. Go to [Squoosh.app](https://squoosh.app/)
2. Drag your PNG file
3. Select "WebP" on right side
4. Quality: 85-90%
5. Check file size < 300KB
6. Download

---

## 🤖 Option 2: Use AI Generation (Faster but Less Control)

### Using Midjourney / DALL-E / Stable Diffusion

**Prompt Template:**
```
Traditional [STATE] regional dress overlay, transparent background, 
front view, centered, [SPECIFIC GARMENT], vibrant authentic colors,
cultural patterns, no person, clothing only, high detail, 
digital illustration, PNG overlay --ar 9:16
```

**Example for Rajasthani Poshak:**
```
Traditional Rajasthani poshak dress overlay, transparent background,
front view, centered, ghagra choli with bandhani patterns, 
vibrant pink orange red colors, mirror work details, no person,
clothing only, high detail, digital illustration, PNG overlay --ar 9:16
```

**Post-Processing:**
1. Generate image with AI
2. Open in Photoshop/GIMP
3. Remove background (use Magic Eraser or Remove.bg)
4. Clean up edges
5. Adjust colors if needed
6. Export as PNG → Convert to WebP

---

## 🆓 Option 3: Free Tools (No Photoshop)

### Using GIMP (Free Photoshop Alternative)

1. **Download GIMP**: https://www.gimp.org/downloads/
2. **Create New Image**:
   - Image → New
   - Width: 1080px, Height: 1920px
   - Fill with: Transparency
3. **Design Overlay**:
   - Use Paintbrush/Pencil tools
   - Use Patterns (Filters → Render → Noise → Add patterns)
   - Add layers for dress, jewelry, etc.
4. **Export**:
   - File → Export As
   - Name: rajasthan-poshak-body.png
   - Select "PNG" format
   - Check "Save background color" is OFF
5. **Convert to WebP**:
   - Use [Squoosh.app](https://squoosh.app/) as described above

### Using Canva (Easiest for Beginners)

1. **Create Design**:
   - Go to Canva.com
   - Create custom size: 1080 × 1920px
2. **Design the Overlay**:
   - Use shapes, illustrations from Canva library
   - Search "traditional dress", "jewelry", etc.
   - Arrange elements to look like regional attire
3. **Export**:
   - Download → PNG
   - Check "Transparent background" (Pro feature required)
4. **If No Pro**:
   - Download as PNG with white background
   - Use [Remove.bg](https://www.remove.bg/) to make background transparent

---

## 📐 Template Positioning Guide

Here's where each overlay should be positioned on the 1080×1920 canvas:

### Dress/Body Overlays
```
Canvas: 1080 × 1920
┌─────────────────┐
│                 │ Top: 0px (leave empty for face)
│      FACE       │ 
│     (empty)     │ Face area: ~200-400px from top
│                 │
├─────────────────┤
│   SHOULDERS     │ Shoulders: ~400-500px from top
│                 │
│     TORSO       │ Torso/Chest: ~500-900px from top
│   (DRESS HERE)  │
│                 │ Waist: ~900-1100px from top
│      WAIST      │
│                 │
│      HIPS       │ Hips: ~1100-1400px from top
│   (SKIRT HERE)  │
│                 │
└─────────────────┘ Bottom: 1920px
```

### Headwear Overlays
```
Position: Top 0-600px
Cover: Head + Upper shoulders
Leave empty: Face center (300-500px from top)
```

### Jewelry Overlays
```
Necklace: 450-650px from top
Earrings: 350-400px from top (left & right)
Maang Tikka: 200-350px from top (center)
Nose Ring: 380-400px from top (center-left or center-right)
```

---

## 🧪 Testing Your Assets

### Step 1: Place Files
Copy your created WebP/PNG files to:
```
public/assets/cultural-filters/
```

### Step 2: Verify File Names
Ensure exact naming (case-sensitive):
```
✅ rajasthan-poshak-body.webp
❌ Rajasthan-Poshak-Body.webp
❌ rajasthan_poshak_body.webp
```

### Step 3: Test in Browser
1. Open HALO app in browser
2. Open Camera
3. Tap "India Vibes 🇮🇳" tab
4. Tap "Regional" category
5. Select "Rajasthani Poshak"
6. **Expected**: Asset loads, renderer shows "✅ Active"
7. **If Error**: Check browser console for file not found errors

### Step 4: Test Positioning
1. Stand in front of camera
2. Verify overlay appears on your body
3. Check alignment:
   - Dress should cover torso/hips
   - Dupatta should drape over shoulders/head
   - Jewelry should appear on face/neck
4. **If Misaligned**: Adjust offsets in `lib/config/filters/india.ts`:

```typescript
{
  type: 'dress',
  url: '/assets/cultural-filters/rajasthan-poshak-body.webp',
  anchorPoints: ['shoulders', 'torso', 'hips'],
  scale: 1.3,
  offsetX: 0,   // Adjust left/right: -50 to +50
  offsetY: 40,  // Adjust up/down: -100 to +100
  opacity: 0.92,
  zIndex: 1
}
```

### Step 5: Test Movement
1. Move left/right → Overlay should follow
2. Move closer/farther → Overlay should scale
3. Tilt head → Overlay should rotate slightly
4. Turn sideways → Overlay should adjust

---

## 🎯 Quick Start: Create Your First Asset (15 minutes)

### Minimal Viable Overlay

If you just want to test the system quickly:

1. **Open Canva** (free account)
2. **Create 1080×1920 canvas**
3. **Add simple shapes**:
   - Large pink rectangle for dress body
   - Orange semicircle for dupatta
   - Small yellow circle for jewelry
4. **Download as PNG** (with white background if no Pro)
5. **Remove background**:
   - Go to [Remove.bg](https://www.remove.bg/)
   - Upload PNG
   - Download transparent PNG
6. **Convert to WebP**:
   - Go to [Squoosh.app](https://squoosh.app/)
   - Upload PNG
   - Select WebP format (Quality: 85)
   - Download
7. **Rename**: `rajasthan-poshak-body.webp`
8. **Place in**: `public/assets/cultural-filters/`
9. **Test in camera!**

This gives you a **working prototype** to see the pose detection in action. Then you can create proper, detailed designs.

---

## 🔧 Troubleshooting

### Overlay Not Appearing
**Problem**: Filter selected but no overlay shows  
**Solution**:
1. Check browser console for errors
2. Verify file exists: `public/assets/cultural-filters/rajasthan-poshak-body.webp`
3. Check file name spelling (exact match)
4. Ensure file has transparency (alpha channel)
5. Try hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

### Overlay Misaligned
**Problem**: Dress appears too high/low/left/right  
**Solution**:
Edit `lib/config/filters/india.ts`:
```typescript
offsetX: 0,   // Positive = right, Negative = left
offsetY: 40,  // Positive = down, Negative = up
```
Adjust in increments of 10-20px until aligned.

### Overlay Too Big/Small
**Problem**: Dress doesn't fit body properly  
**Solution**:
Edit `lib/config/filters/india.ts`:
```typescript
scale: 1.3,  // Try values between 0.8 and 1.8
```

### Overlay Has White Background
**Problem**: White box appears around overlay  
**Solution**:
- Your image doesn't have transparency
- Re-export from design tool with "Transparent background" enabled
- Or use [Remove.bg](https://www.remove.bg/) to remove background

### File Too Large (> 300KB)
**Problem**: Slow loading, high bandwidth usage  
**Solution**:
1. Use [Squoosh.app](https://squoosh.app/)
2. Set WebP quality to 75-85%
3. Or reduce canvas size to 810×1440 (75% scale)

---

## 📚 Design Resources

### Reference Images
- **Pinterest**: Search "traditional [state] dress India"
- **Google Images**: "Rajasthani poshak", "Kanjeevaram saree"
- **Museums**: National Museum India digital collection
- **Books**: Traditional Indian Costumes by Rta Kapur Chishti

### Design Elements
- **Patterns**: Indian textile patterns (bandhani, kalamkari, ikat)
- **Colors**: Regional color palettes
- **Jewelry**: Traditional jewelry styles per state

### Tools
- **Design**: Photoshop, Illustrator, GIMP, Canva, Figma
- **AI Generation**: Midjourney, DALL-E, Stable Diffusion
- **Background Removal**: Remove.bg, Photoshop Remove Background
- **Compression**: Squoosh.app, TinyPNG
- **WebP Conversion**: Squoosh.app, CloudConvert

---

## ✅ Success Checklist

Before considering an asset "complete":

- [ ] Transparent background (alpha channel)
- [ ] Correct dimensions (1080×1920)
- [ ] File size < 300KB
- [ ] Soft edges (feathered 2-3px)
- [ ] Culturally accurate colors/patterns
- [ ] Doesn't cover face area
- [ ] Tested on light, medium, dark skin tones
- [ ] File named correctly (matches config)
- [ ] Placed in correct directory
- [ ] Tested in camera (renders correctly)
- [ ] Aligned properly on body
- [ ] Follows movement naturally

---

## 🚀 Next Steps

1. **Start with Priority 1** (Rajasthani Poshak - 3 assets)
2. **Test thoroughly** before creating more
3. **Iterate on positioning** using offsetX/offsetY
4. **Create remaining states** (Priority 2-3)
5. **Get cultural feedback** from community
6. **Refine designs** based on user testing

Once you have 1-2 complete filter sets working, the system will be fully functional and you can expand from there!
