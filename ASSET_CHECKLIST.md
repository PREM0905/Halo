# Asset Creation Checklist

## 🎯 Quick Reference

**Directory**: `public/assets/cultural-filters/`  
**Format**: WebP or PNG with transparency  
**Size**: 1080×1920 pixels, < 300KB  

---

## ✅ Progress Tracker

### Priority 1: Test Set (Start Here!)

**Rajasthani Poshak** - Test filter for validating system
- [ ] `rajasthan-poshak-body.webp` - Pink/orange ghagra choli dress
  - [ ] Designed
  - [ ] Exported with transparency
  - [ ] Compressed to < 300KB
  - [ ] Placed in folder
  - [ ] Tested in camera
  - [ ] Positioning adjusted
- [ ] `rajasthan-dupatta-head.webp` - Orange dupatta over head/shoulders
  - [ ] Designed
  - [ ] Exported with transparency
  - [ ] Compressed to < 300KB
  - [ ] Placed in folder
  - [ ] Tested in camera
  - [ ] Positioning adjusted
- [ ] `rajasthan-jewelry.webp` - Gold necklace, earrings, maang tikka
  - [ ] Designed
  - [ ] Exported with transparency
  - [ ] Compressed to < 300KB
  - [ ] Placed in folder
  - [ ] Tested in camera
  - [ ] Positioning adjusted

**Status**: ⬜ Not Started | ⏳ In Progress | ✅ Complete

---

### Priority 2: South Indian Set

**Tamil Nadu Kanjeevaram**
- [ ] `kanjeevaram-saree-body.webp` - Silk saree body drape
- [ ] `kanjeevaram-pallu.webp` - Decorative pallu over shoulder
- [ ] `south-jewelry-set.webp` - Temple jewelry (necklace, earrings, nose ring)

**Status**: ⬜ Not Started

---

### Priority 3: Remaining States

**Punjab**
- [ ] `punjab-turban.webp` - Colorful turban with patterns
- [ ] `punjab-kurta.webp` - Traditional kurta (upper body)

**Maharashtra**
- [ ] `maharashtra-nauvari-full.webp` - 9-yard nauvari saree
- [ ] `maharashtra-nathni.webp` - Traditional nose ring (large)

**Tamil Nadu (Casual)**
- [ ] `south-lungi-lower.webp` - Lungi (lower body garment)
- [ ] `south-angavastram.webp` - Angavastram (shoulder cloth)

**West Bengal**
- [ ] `bengal-saree-full.webp` - Red-white border saree
- [ ] `bengal-bindi-large.webp` - Large red bindi
- [ ] `bengal-bangles.webp` - Red bangles (wrist/forearm)

**Gujarat**
- [ ] `gujarat-chaniya-skirt.webp` - Flared chaniya choli skirt
- [ ] `gujarat-choli-top.webp` - Embroidered choli top
- [ ] `gujarat-dupatta.webp` - Mirror-work dupatta

**Kashmir**
- [ ] `kashmir-pheran-body.webp` - Warm pheran outfit
- [ ] `kashmir-shawl.webp` - Pashmina shawl

**Status**: ⬜ Not Started

---

### Priority 4: Backgrounds

**State Identity Filters**
- [ ] `rajasthan-hawa-mahal-bg.webp` - Hawa Mahal palace (1920×1080 landscape)

**Status**: ⬜ Not Started

---

## 📊 Overall Progress

**Assets Created**: 0 / 21  
**Filters Ready**: 0 / 8 states  
**Estimated Time**: ~40-60 hours total (with designer)

---

## 🛠️ Tools Needed

### Design Tools (Choose One)
- [ ] Photoshop (Professional)
- [ ] GIMP (Free alternative)
- [ ] Illustrator (Vector graphics)
- [ ] Canva (Easiest, web-based)
- [ ] Figma (Collaborative)

### AI Tools (Optional)
- [ ] Midjourney (Subscription)
- [ ] DALL-E (Subscription)
- [ ] Stable Diffusion (Free, local)

### Utility Tools
- [ ] [Squoosh.app](https://squoosh.app/) - Compress to WebP
- [ ] [Remove.bg](https://www.remove.bg/) - Remove backgrounds
- [ ] [TinyPNG](https://tinypng.com/) - Compress PNG files

---

## 📝 Testing Checklist (Per Asset)

After creating each asset, verify:

- [ ] File has transparent background (no white/colored box)
- [ ] File size is < 300KB (ideally < 200KB)
- [ ] Dimensions are exactly 1080×1920 pixels
- [ ] File name matches exactly (lowercase, hyphens)
- [ ] File is placed in `public/assets/cultural-filters/`
- [ ] Browser can access file (check Network tab)
- [ ] Overlay appears in camera preview
- [ ] Overlay tracks body movement
- [ ] Overlay is properly aligned (adjust offsets if needed)
- [ ] Colors look good in different lighting
- [ ] Works on light, medium, and dark skin tones

---

## 🎨 Design Checklist (Per Asset)

Quality standards:

- [ ] Colors are culturally accurate (researched references)
- [ ] Patterns match regional styles (bandhani, ikat, etc.)
- [ ] Proportions look realistic (not stretched/squished)
- [ ] Edges are soft/feathered (2-3px blur)
- [ ] No hard cutouts or jagged edges
- [ ] Jewelry has proper metallic appearance (gold/silver)
- [ ] Fabric has slight texture/depth (not flat colors)
- [ ] Transparent areas are fully transparent (alpha = 0)
- [ ] No face coverage (leave 200-500px from top empty)
- [ ] Design is centered horizontally (540px = center)

---

## 🚀 Quick Start: 15-Minute Test

Want to validate the system works? Create a simple test overlay:

1. [ ] Open [Canva.com](https://canva.com)
2. [ ] Create 1080×1920 canvas
3. [ ] Add pink oval shape (dress body)
4. [ ] Add orange semicircle (dupatta)
5. [ ] Add small yellow circles (jewelry)
6. [ ] Download as PNG
7. [ ] Remove background at [Remove.bg](https://remove.bg)
8. [ ] Compress at [Squoosh.app](https://squoosh.app) (WebP, 85% quality)
9. [ ] Save as `rajasthan-poshak-body.webp`
10. [ ] Place in `public/assets/cultural-filters/`
11. [ ] Open camera, select "Rajasthani Poshak"
12. [ ] Verify overlay appears and tracks body!

This proves the pipeline works end-to-end. Then create proper, detailed designs.

---

## 🐛 Common Issues & Solutions

### Issue: "Filter Assets Not Available" error
**Solution**: File doesn't exist or wrong name
- Check exact spelling: `rajasthan-poshak-body.webp` (all lowercase)
- Verify file is in `public/assets/cultural-filters/`
- Hard refresh browser (Ctrl+Shift+R)

### Issue: Overlay has white background
**Solution**: Transparency not saved
- Re-export with "Transparent background" enabled
- Use PNG-24 format (not PNG-8 or JPEG)
- Use [Remove.bg](https://remove.bg) to remove background

### Issue: Overlay positioned incorrectly
**Solution**: Adjust offsets in filter config
1. Open `lib/config/filters/india.ts`
2. Find your filter (e.g., "rajasthan-dress")
3. Edit `offsetX` and `offsetY` values:
   ```typescript
   offsetX: 0,   // -50 to +50 (left/right)
   offsetY: 40,  // -100 to +100 (up/down)
   ```
4. Save and refresh camera

### Issue: Overlay too large/small
**Solution**: Adjust scale value
```typescript
scale: 1.3,  // Try 0.8 to 1.8
```

### Issue: File too large (> 300KB)
**Solution**: Compress more aggressively
- Use [Squoosh.app](https://squoosh.app)
- Lower WebP quality to 75-80%
- Or reduce canvas to 810×1440 (75% scale)

---

## 📅 Suggested Timeline

### Week 1: Foundation
- **Day 1-2**: Create Rajasthani Poshak (3 assets)
- **Day 3**: Test, adjust positioning, validate system works
- **Day 4-5**: Create Tamil Nadu Kanjeevaram (3 assets)

### Week 2: Core States
- **Day 6-7**: Punjab (2 assets)
- **Day 8-9**: Maharashtra (2 assets)
- **Day 10**: West Bengal (3 assets)

### Week 3: Completion
- **Day 11-12**: Gujarat (3 assets)
- **Day 13-14**: Kashmir (2 assets)
- **Day 15**: Tamil Nadu Lungi (2 assets)

### Week 4: Backgrounds & Polish
- **Day 16-17**: Create background images
- **Day 18-19**: Refinement based on testing
- **Day 20**: Cultural consultant review

**Total**: 20 days with dedicated designer (~4 hours/day)

---

## ✨ Success Criteria

You're ready to launch when:

- [ ] At least 2 complete filter sets work (6 assets minimum)
- [ ] Overlays position correctly on different body types
- [ ] All assets are < 300KB each
- [ ] Rendering maintains 30 FPS
- [ ] No visible artifacts or errors
- [ ] Cultural designs are authentic and respectful
- [ ] Tested on light, medium, and dark skin tones
- [ ] Community feedback is positive

---

## 🎓 Learning Resources

- **Design Tutorial**: Search YouTube for "Photoshop transparent overlay tutorial"
- **Regional Dress References**: Pinterest, Google Images, Museum archives
- **Pattern Resources**: Indian textile pattern libraries
- **Color Palettes**: Traditional Indian color combinations by region

---

## 💡 Tips for Success

1. **Start Simple**: Create basic shapes first, add details later
2. **Test Often**: Don't create all 21 assets before testing
3. **Iterate**: Expect to adjust positioning 3-5 times per filter
4. **Get Feedback**: Show designs to people from each state
5. **Be Patient**: Quality assets take time - don't rush
6. **Use References**: Look at authentic traditional dress photos
7. **Mind the Colors**: Use vibrant, culturally accurate colors
8. **Cultural Sensitivity**: Ensure designs are respectful and accurate

---

**Ready to start? Begin with the Rajasthani Poshak test set! 🎨**

See `ASSET_CREATION_GUIDE.md` for detailed step-by-step instructions.
