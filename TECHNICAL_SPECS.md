# 🔧 Đặc tả Kỹ Thuật - Technical Specifications

## 📋 Danh sách các thay đổi được thực hiện

### 1. CSS Enhancements
✅ **War Mode Color Scheme**
- Added `.war-mode` class to body
- CSS variables override for red color scheme
- Animation keyframes for war alarm effects

✅ **War Mode UI Components**
- `.war-mode-switch` button styling (emergency button design)
- `.war-alarm-overlay` with red flashing effect
- `.war-alert-text` with pulsing animation
- `.radar-sweep` war speed animation (4s → 2s)

✅ **Presenter Mode**
- `.presenter-mode-btn` styling
- `.presenter-overlay` full-screen image viewer
- `.presenter-image` responsive image
- `.presenter-close-btn` close button

✅ **Typography Improvements**
- `.info-card p` font-size: 0.95rem → 1.05rem
- `.resource-card p` font-size: 0.95rem → 1.05rem
- `.objective-details p` font-size: 1.05rem
- All text uses bright colors: #ffffff, #cbd5e0

✅ **Animations**
- `@keyframes warPulse` - Pulse effect for war mode button
- `@keyframes alarmFlash` - Red overlay flashing (0.5s)
- `@keyframes warAlertPulse` - Alert text pulsing (0.3s)
- `@keyframes radarSweepWar` - Fast radar rotation (2s)

---

### 2. HTML Structure
✅ **New Elements Added**
- War Mode Switch Button (`.war-mode-switch`)
  - ID: `warModeSwitch`
  - Icon: `fa-siren`
  - Title: "Chuyển đổi chế độ thời chiến"

- Presenter Mode Button (`.presenter-mode-btn`)
  - ID: `presenterModeBtn`
  - Icon: `fa-expand`
  - Title: "Chế độ thuyết trình"

- War Alarm Overlay (`.war-alarm-overlay`)
  - ID: `warAlarmOverlay`
  - Displays during war mode activation

- War Alert Text (`.war-alert-text`)
  - ID: `warAlertText`
  - Content: "CẢNH BÁO\nPHÁT HIỆN TẬP KÍCH ĐƯỜNG KHÔNG"

- Presenter Overlay (`.presenter-overlay`)
  - ID: `presenterOverlay`
  - Contains full-screen image
  - Close button with ID: `presenterCloseBtn`

---

### 3. JavaScript Features

#### 3.1 Audio Context & Siren
```javascript
- initAudioContext() - Initialize Web Audio API
- playSiren(duration = 3) - Generate siren sound
- stopSiren() - Stop siren playback
- Frequency modulation: 800Hz ↔ 1200Hz
- Duration: 3-5 seconds with fade out
```

#### 3.2 War Mode System
```javascript
- isWarMode - Global state
- warModeState.isActive - War mode flag
- toggleWarMode() - Main war mode toggle function
  * Play siren
  * Show alarm overlay
  * Display alert text
  * Change color scheme (CSS variables)
  * Speed up radar animation
  * Add extra hotspots
  * Swap content (peace ↔ war)
  * Auto-hide effects after 3 seconds

- swapContentToWarMode() - Change text using data attributes
- swapContentToPeaceMode() - Restore original text
- addExtraHotspots() - Add 3 additional radar targets
- removeExtraHotspots() - Remove war mode targets
```

#### 3.3 Keyboard Navigation
```javascript
- initKeyboardNavigation()
  * Arrow Left (←) - Previous tab
  * Arrow Right (→) - Next tab
  * Space Bar - Close modals
  * Escape - Exit presenter mode or modals
  * Ctrl+W - Toggle war mode
```

#### 3.4 Presenter Mode
```javascript
- initPresenterMode()
  * Click button to open overlay
  * Full-screen image display
  * Click close button or Escape to exit
  * Black overlay (95% opacity)
  * Image scales to 95vw/95vh
```

#### 3.5 Module Functions
```javascript
- initHomepage() - Homepage section navigation
- initTabSwitching() - Tab switching with nav items
- initClock() - Real-time clock display (update every 1s)
- initWarModeSwitch() - War mode button event listener
- initKeyboardNavigation() - Keyboard shortcuts
- initPresenterMode() - Presenter overlay functionality
- initModal() - Sector modal functionality
- initContentCards() - Content card click handlers
- updateModalContent() - Update modal with sector data
```

---

### 4. Event Listeners Added

| Event | Target | Callback |
|-------|--------|----------|
| `click` | `warModeSwitch` | `toggleWarMode()` |
| `click` | `presenterModeBtn` | Open presenter overlay |
| `click` | `presenterCloseBtn` | Close presenter overlay |
| `keydown` | document | Keyboard navigation |
| `click` | hotspots | Open sector modal |
| `click` | content cards | Open content modal |
| `DOMContentLoaded` | document | Initialize all functions |

---

### 5. Data Structures

#### War Mode State
```javascript
warModeState = {
  isActive: false,
  radarSpeedMultiplier: 1  // 1 for peace, 2 for war
}
```

#### Sector Data (unchanged)
```javascript
sectorData[1-3] = {
  title, status, statusClass, sectorId, statusText,
  shelters, capacity, description, facilities[]
}
```

#### Content Data (enhanced with bullet points)
```javascript
contentData[id] = {
  title, description (bullet points), fullText (full content)
}
```

---

### 6. Animation Timings

| Animation | Duration | Effect |
|-----------|----------|--------|
| War Pulse | 2s infinite | Button glow |
| Alarm Flash | 0.5s infinite | Red overlay flash |
| War Alert Pulse | 0.3s infinite | Text pulsing |
| Radar Sweep (Peace) | 4s | Normal rotation |
| Radar Sweep (War) | 2s | Fast rotation |
| Tab Fade In | 0.3s | Tab transition |

---

### 7. CSS Variables Used

**Peace Mode (Default):**
- `--accent-green: #10b981` (Green)
- `--military-green: #2d4a2b` (Dark green)
- `--military-green-dark: #1a2f19` (Darker green)
- `--military-green-light: #3d5f3b` (Lighter green)

**War Mode (Override):**
- `--accent-green: #dc2626` (Red)
- `--military-green: #7f1d1d` (Dark red)
- `--military-green-dark: #450a0a` (Very dark red)
- `--military-green-light: #991b1b` (Red variant)

---

### 8. Responsive Breakpoints

| Breakpoint | Device | Changes |
|------------|--------|---------|
| 1400px | Laptop | Radar panel full width |
| 1024px | Tablet | Reduced radar size |
| 768px | Mobile | Single column layout |

---

### 9. Browser Compatibility

✅ **Fully Supported:**
- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

✅ **Features Requiring Modern Browser:**
- Web Audio API (siren sound)
- CSS Grid & Flexbox
- CSS animations & transforms
- ES6 JavaScript (arrow functions, const, let)

---

### 10. Performance Optimizations

✅ **Memory Efficient:**
- Audio context reused
- DOM elements created only when needed (extra hotspots)
- Event delegation where possible

✅ **Animation Performance:**
- Hardware-accelerated transforms
- Will-change hints on animated elements
- RequestAnimationFrame for smooth updates

---

### 11. File Size

- `index.html`: ~110KB (including CSS & JS)
- No external assets required (SVG placeholders used)
- Google Fonts: Loaded from CDN
- Font Awesome: Loaded from CDN

---

### 12. Testing Checklist

- [ ] War Mode toggle (on/off)
- [ ] Siren audio plays (3-5 secs)
- [ ] Overlay flashes and disappears
- [ ] Alert text displays and pulsates
- [ ] Color scheme changes
- [ ] Radar speed doubles
- [ ] Extra hotspots appear
- [ ] Content swaps correctly
- [ ] Keyboard navigation works (← → arrows)
- [ ] Space bar closes modals
- [ ] Escape key works
- [ ] Presenter mode opens/closes
- [ ] Modals open/close correctly
- [ ] All tabs switchable
- [ ] Clock updates every second
- [ ] Responsive on mobile/tablet
- [ ] No console errors
- [ ] No memory leaks (DevTools)

---

### 13. Known Limitations

⚠️ **Audio Context:**
- Requires user interaction first (click)
- May not work on older browsers
- Volume depends on system settings

⚠️ **Presenter Mode:**
- Uses placeholder SVG image
- Can be replaced with actual images

⚠️ **Mobile:**
- War mode audio may not auto-play (security restriction)
- Smaller screen may limit readability

---

### 14. Future Enhancements

💡 **Could Add:**
- Actual audio file (.mp3) upload support
- More interactive quiz elements
- Screen recording integration
- Offline mode support
- Dark mode toggle
- Language switching (Vietnamese/English)
- Accessibility improvements (ARIA labels)
- PWA (Progressive Web App) conversion

---

### 15. Code Statistics

- **Total Lines**: ~2,700 lines
- **CSS**: ~1,200 lines (including responsive)
- **JavaScript**: ~1,000 lines
- **HTML**: ~500 lines
- **Functions**: 20+ utility functions
- **KeyFrames**: 8 animations

---

**Technical documentation complete. Ready for deployment and presentation!** ✨
