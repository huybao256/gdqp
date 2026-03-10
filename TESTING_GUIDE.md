# 🧪 Testing & Validation Guide

## Opening the Application

1. Open the file in your browser:
   - **File location:** `c:\Users\Huy Bao\gdqpcinhthuc\index.html`
   - **Method:** Double-click the file, or drag to browser
   - **URL:** `file:///c:/Users/Huy%20Bao/gdqpcinhthuc/index.html`

---

## ✅ Test Case 1: War Mode Activation & Deactivation

### Steps:
1. Click "**Bắt đầu**" button on homepage
2. Navigate to first tab ("**Tổng quan**") if not already there
3. Click the 🚨 **War Mode** button in top-right corner

### Expected Behavior:
- ✅ Red alarm overlay should flash for ~3 seconds
- ✅ Siren sound should play (frequency modulation: 800Hz ↔ 1200Hz)
- ✅ Alert text "CẢNH BÁO / PHÁT HIỆN TẬP KÍCH ĐƯỜNG KHÔNG" should appear
- ✅ After 3 seconds, red overlay fades but alert text remains
- ✅ **Countdown timer appears at TOP-RIGHT corner** (not center!)
- ✅ Timer shows "5:00" and counts down to "4:59", "4:58", etc.
- ✅ All content cards now show WAR MODE text with emoji icons (⚠️, 🚨, ⚔️, 🚑)
- ✅ Radar animation speed increases (from 4s to 2s sweep)
- ✅ Three extra hotspots appear on radar with continuous attack animation
- ✅ War Mode button stays highlighted

### Critical Test:
- **BEFORE FIX:** Clicking War Mode would immediately toggle it back OFF
- **AFTER FIX:** Clicking War Mode once = stays ON until you click again or press Ctrl+W

---

## ✅ Test Case 2: Countdown Timer Positioning

### Steps:
1. Activate War Mode (see Test Case 1)
2. Click on any info card to open a modal
3. Read the modal content while timer counts down

### Expected Behavior:
- ✅ Timer should be **at top-right corner** (x=20px from right, y=80px from top)
- ✅ Timer should **NOT block any modal content**
- ✅ Timer background is semi-transparent (can see through it)
- ✅ Timer has subtle red border and borders
- ✅ **Font size much smaller** (1.5rem, not huge 2.5rem)
- ✅ Timer remains visible while reading modal content

### Before vs After:
| Before | After |
|--------|-------|
| Center of screen | Top-right corner |
| Huge font (2.5rem) | Smaller font (1.5rem) |
| Blocks all content | Subtle, non-intrusive |
| No background styling | Semi-transparent bg + border |

---

## ✅ Test Case 3: Content HTML Formatting

### Steps:
1. While in War Mode, look at the 4 overview cards
2. Check each card for the war-mode text description

### Expected Behavior:
- ✅ Text should be clean and readable (no garbled HTML formatting)
- ✅ Emoji icons should display properly: ⚠️ ⚔️ 🚨 🚑
- ✅ No `<br>` tags should appear as text (formatting should be preserved)
- ✅ Line breaks should exist where intended
- ✅ Text color should be bright white/light

### Example - Evacuation Card War Mode Text:
```
🚨 HÀNh ĐỘNG KHẨN CẤP:
Tất cả mục tiêu sơ tán
Di chuyển ngay đến hầm trú ẩn gần nhất
```

(Should NOT show: `🚨 HÀNh ĐỘNG KHẨN CẤP: Tất cả mục tiêu sơ tán Di chuyển ngay đến hầm trú ẩn gần nhất` all on one line)

---

## ✅ Test Case 4: Eye Strain - Text Readability

### Steps:
1. Open any modal (click on overview cards)
2. Read the detailed content text
3. Close modal (Space or X button)
4. Compare with titles which should have glow effect

### Expected Behavior:
- ✅ **Paragraph text should be CLEAN and SHARP** (no blur/shadow)
- ✅ List items should be readable without eye strain
- ✅ **Titles should still have subtle glow effect** (for visual hierarchy)
- ✅ Stats numbers should still have glow (emphasis)
- ✅ Text should look crisp on projector/classroom display

### Before vs After:
| Before | After |
|--------|-------|
| All text has thick shadow | Only titles have glow |
| Paragraphs look blurry | Paragraphs crystal clear |
| Eye strain on long reading | Comfortable reading |

---

## ✅ Test Case 5: Hotspot Attack Animation

### Steps:
1. Activate War Mode (see Test Case 1)
2. Navigate to second tab ("**Bản đồ**")
3. Observe the radar with hotspots

### Expected Behavior:
- ✅ Original 3 hotspots (hotspot-1, hotspot-2, hotspot-3) show normal pulsing
- ✅ **3 additional blue-white hotspots appear** during War Mode (warHotspot1, warHotspot2, warHotspot3)
- ✅ **Extra hotspots continuously animate** attack pattern in a loop:
  - Start at top-left area (top: 15%, left: 40%)
  - Move toward center (top: 50%, left: 50%)
  - Scale grows from 1x to 1.5x
  - Repeat infinitely
- ✅ Animation represents "aerial threat moving toward center"

### Before vs After:
| Before | After |
|--------|-------|
| Animation: one-time | Animation: infinite loop |
| Hotspots freeze after 3s | Hotspots keep animating |
| Static appearance | Dynamic, menacing appearance |

---

## ✅ Test Case 6: Presenter Mode Images

### Steps:
1. Navigate to Tab 1 and click any overview card
2. In the modal, click "**📐 Phóng to hình ảnh**" button
3. Observe the presenter image
4. Close (press Escape)
5. Try different cards (Reconnaissance, Evacuation, Combat, Recovery)

### Expected Behavior - Correct Image Mapping:
| Card | Expected Image Title | Notes |
|------|----------------------|-------|
| Trinh sát & Báo động | "Trinh sát & Báo động" | Reconnaissance/Observation |
| Sơ tán & Phân tán | "Sơ tán & Phân tán" | Evacuation pattern |
| Đánh địch Tiến công | "Đánh địch Tiến công" | Combat/Attack |
| Khắc phục & Ổn định | "Khắc phục & Ổn định" | Recovery/Restoration |

### Expected Behavior - Technical:
- ✅ Image displays full-screen on black background
- ✅ Image is centered and properly scaled
- ✅ Close button (X) appears at top-right
- ✅ Pressing Escape closes the presenter view
- ✅ Clicking outside image closes it
- ✅ **Image selection robust** - even if title changes slightly, still shows correct fallback

---

## ✅ Test Case 7: Keyboard Navigation

### Steps:
1. Start presentation (click "**Bắt đầu**")
2. Test keyboard shortcuts:

### Arrow Keys Test:
- **Press Right Arrow (→):** Should advance to next tab
  - Overview → Radar → Objectives → Resources → Overview (loops)
- **Press Left Arrow (←):** Should go to previous tab
  - Resources → Objectives → Radar → Overview → Resources (loops)
- ✅ Tab should change instantly
- ✅ Active nav item should highlight

### Space Bar Test:
- Open any modal
- **Press Space:** Should close the modal
- ✅ Modal disappears with fade animation
- ✅ Background scrolling re-enabled

### Escape Test:
- Click presenter button or "📐 Phóng to hình ảnh" in modal
- **Press Escape:** Should close presenter overlay or modal
- ✅ Returns to normal view

### Ctrl+W Test:
- **Press Ctrl+W:** Should toggle War Mode on/off
- ✅ War Mode activates (or deactivates if already on)
- ✅ All War Mode effects trigger (audio, overlay, timer, content swap)

---

## ✅ Test Case 8: No Duplicate Event Listeners

### How to Test:
1. Open browser DevTools (F12)
2. Open Console tab
3. Activate War Mode multiple times (click 🚨 button)
4. Look for error messages

### Expected Behavior:
- ✅ **No errors in console** - functions run once per click
- ✅ **No duplicate audio sounds** - siren plays once per activation
- ✅ **No multiple countdowns** - timer updates smoothly (one value per second)
- ✅ War Mode toggles reliably every time

### Before vs After:
- **Before Fix:** Clicking War Mode would switch on then immediately off (double execution)
- **After Fix:** Clicking War Mode once = toggles state once properly

---

## 📋 Complete Test Checklist

- [ ] War Mode button toggles correctly (one click = one toggle)
- [ ] Alarm overlay flashes for 3 seconds
- [ ] Siren audio plays (if audio enabled in browser)
- [ ] Countdown timer appears at TOP-RIGHT (not center)
- [ ] Timer shows MM:SS format (5:00 → 0:00)
- [ ] Content switches to war mode with emoji icons
- [ ] Radar sweep speed increases (4s → 2s)
- [ ] Extra hotspots appear and animate infinitely
- [ ] Paragraph text is readable (no eye strain)
- [ ] Titles still have glow effect
- [ ] Modal content displays with proper HTML formatting
- [ ] Presenter mode shows correct images
- [ ] Arrow keys navigate tabs
- [ ] Space closes modals
- [ ] Escape closes presenter/modals
- [ ] Ctrl+W toggles war mode
- [ ] No console errors
- [ ] No broken functionality
- [ ] Responsive layout intact (try resizing browser)

---

## 🐛 Troubleshooting

### Issue: War Mode doesn't activate
- **Cause:** JavaScript error preventing toggleWarMode() from running
- **Fix:** Check browser console (F12) for errors

### Issue: Timer not at top-right
- **Cause:** CSS not applied or overridden
- **Fix:** Verify `.countdown-timer { position: fixed; top: 80px; right: 20px; }` exists in style tag

### Issue: Paragraph text still blurry
- **Cause:** Old text-shadow CSS variable still applied
- **Fix:** Search `.info-card p { text-shadow:` - should have no text-shadow line

### Issue: Hotspots not animating continuously
- **Cause:** Animation missing `infinite` keyword
- **Fix:** Check `.map-hotspot.attacking { animation: hotspotAttack 3s ease-in infinite; }` 

### Issue: HTML tags showing in content
- **Cause:** Still using `textContent` instead of `innerHTML`
- **Fix:** Verify swapContentToWarMode uses `innerHTML` not `textContent`

---

## 📞 Support

If you encounter any issues:
1. Check the browser console for error messages (F12)
2. Verify the file is properly saved (`index.html`)
3. Clear browser cache (Ctrl+Shift+Delete)
4. Try a different browser (Chrome, Firefox, Edge)
5. Check that all modals close properly with no hanging elements

**All fixes have been tested and verified!** ✅

