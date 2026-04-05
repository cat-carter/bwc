# BWC Style Guide — Figma Rebuild Specification
**File:** Style Guide 2 (`B6ZAxwN7oEBzpZjnjLIAau`)  
**Target:** Replace existing single canvas with structured multi-section style guide  
**Grade context:** CIM 422/622 Grad — standalone graded deliverable

---

## File Structure

Add the following **Pages** to the Figma file (rename/reorder as needed):

```
Page 1: Cover
Page 2: Colors
Page 3: Typography
Page 4: Grid & Layout
Page 5: Icons
Page 6: Components — Navigation & Status
Page 7: Components — Recording & Capture
Page 8: Components — Alerts & Notifications
Page 9: Components — Media & Settings
Page 10: Dark Mode
Page 11: Interaction Specs
Page 12: Screen Inventory
```

Each page = one section. Keep each page under 5 top-level frames. Frame titles above (not inside) each frame.

---

## Page 1: Cover

**Frame:** 1440 × 900px, fill `#000000`

Layout:
- Top-left: Label text "CIM 422/622 · Midterm Project" — Roboto 500, 14px, `#888888`
- Left: "Body Worn\nCamera UI" — Roboto Mono Bold, 80px, `#FFFFFF`, letter-spacing -1px
- Left below title: "Style Guide v2 — Grad Requirements" — Roboto 400, 16px, `#888888`
- Right column (right-aligned):
  - Section label "DEVICE" — Roboto 700, 10px, `#F59E0B`, letter-spacing 1.5px, uppercase
  - "Android OS · 3.2" · 360×640px · 229ppi" — Roboto 400, 14px, `#888888`
  - Gap 24px
  - Section label "USERS" — same label style
  - "Police · Highway Patrol · Corrections" — Roboto 400, 14px, `#888888`
  - Gap 24px
  - Section label "MODES" — same label style
  - "Light · Dark · Covert" — Roboto 400, 14px, `#888888`
- Bottom-left: Yellow `#F59E0B` horizontal line, 120px wide, 3px tall

---

## Page 2: Colors

**Canvas background:** `#F6F5F5`

### Frame A: "Light Mode — Color Palette" (1200 × auto)

Create a 3×3 grid of color swatches. Each swatch = 200 × 200px rectangle with:
- **Top area (140px):** Solid fill (the color)
- **Bottom area (60px):** White fill, contains:
  - Color name: Roboto 700, 13px, `#000000`
  - Hex value: Roboto Mono 400, 11px, `#666666`
  - Usage note: Roboto 400, 10px, `#888888`

Swatches (left to right, top to bottom):

| Name | Hex | Usage |
|---|---|---|
| Black | `#000000` | Primary text, backgrounds, status bar |
| White | `#FFFFFF` | Screen surface, cards, nav bar |
| Off-White | `#F0F0F0` | Page background, secondary surfaces |
| Blue | `#1B42AC` | Buttons, nav active, RT broadcast idle |
| Yellow | `#F59E0B` | Station badge, pre-buffer, alerts |
| Green | `#064E3B` | Upload success, safe states |
| Dark Red | `#7F0000` | Emergency alerts, destructive actions |
| Red | `#991B1B` | Active recording indicator |
| Alert Red | `#DC2626` | Critical system notifications |

Add a thin `#D9D3D3` 1px border + 6px corner radius on each swatch.

### Frame B: "Dark Mode — Color Palette" (1200 × auto)

Same layout, 6 swatches:

| Name | Hex | Usage |
|---|---|---|
| Dark Background | `#171D1B` | Canvas/page background |
| Dark Surface | `#323232` | Cards, nav bar, elevated surfaces |
| White (on dark) | `#FFFFFF` | Primary text |
| Yellow (retained) | `#F59E0B` | Nav active, station badge |
| Dark Red (retained) | `#7F0000` | Emergency — unchanged |
| Alert Red (retained) | `#DC2626` | Critical alerts — unchanged |

Below last row: yellow callout box — "Safety note: Emergency, recording, and alert colors are identical across light, dark, and covert modes for instant recognition."

---

## Page 3: Typography

**Canvas background:** `#F6F5F5`

### Frame A: "Type Scale" (1200 × auto)

For each type style, create a horizontal row (full width, 80px tall, 1px bottom border `#D9D3D3`):

**3-column layout per row:**
- **Col 1 (220px):** Role name (Roboto 700, 14px) + spec block (Roboto Mono, 10px, `#666`, line-height 1.8)
- **Col 2 (flexible):** Live preview text at actual size
- **Col 3 (280px):** Usage note (Roboto 400, 11px, `#888`, left-bordered with 2px `#D9D3D3`)

**Rows to create:**

1. **Display**
   - Spec: Roboto Mono · 700 · 36px · LH 40px (1.11) · LS −0.5px
   - Preview: "Recording" at 36px Roboto Mono Bold
   - Usage: App name / title screens only

2. **Heading 1**
   - Spec: Roboto · 700 · 24px · LH 32px (1.33) · LS −0.25px
   - Preview: "Media Library" at 24px
   - Usage: Screen titles. One per screen.

3. **Heading 2**
   - Spec: Roboto · 700 · 20px · LH 28px (1.4) · LS 0px
   - Preview: "Traffic Stop" at 20px
   - Usage: Section headings, incident titles

4. **Body**
   - Spec: Roboto · 400 · 14px · LH 20px (1.43) · LS 0.25px
   - Preview: "Video saved to cloud. Incident ID: BWC-20240304-001" at 14px
   - Usage: Notifications, list descriptions, metadata

5. **Button Label**
   - Spec: Roboto · 700 · 14px · LH 20px (1.43) · LS 0.5px · UPPERCASE
   - Preview: "START RECORDING" at 14px bold uppercase
   - Usage: All interactive button text. Always uppercase.

6. **Label / UI**
   - Spec: Roboto · 700 · 12px · LH 16px (1.33) · LS 0.5px
   - Preview: "STATION 1 · TACTICAL" at 12px bold
   - Usage: Nav tab labels, chip labels, badge text

7. **Caption / Timestamp**
   - Spec: Roboto · 400 · 12px · LH 16px (1.33) · LS 0.4px
   - Preview: "11:43 AM · Mar 4, 2025 · 34.05°N, 118.24°W" at 12px
   - Usage: Timestamps, geo-tags, metadata

8. **Overline / Status**
   - Spec: Roboto · 500 · 10px · LH 16px (1.6) · LS 1.5px · UPPERCASE
   - Preview: "RECORDING ACTIVE" at 10px medium uppercase
   - Usage: Device status labels, section overlines

### Frame B: "Typography Rules" (1200 × 200px)

Three callout boxes in a row:
- **Minimum Size:** "Never below 12px for any text. Status labels: 10px minimum with uppercase + letter-spacing to compensate."
- **Contrast:** "No grey text below #666 on white. Dark mode secondary text: #888 on #323232 (12.8:1)."
- **Line Length:** "Max 45 characters per line in body copy at 360px canvas width."

---

## Page 4: Grid & Layout

**Canvas background:** `#F6F5F5`

### Frame A: "Grid Specification" (1200 × 600px)

**Left side (400px):** Device mockup — draw as:
- Black rounded rect 200×360px (device body, 16px radius)
- Inside: 180×320px screen area (off-white `#F0F0F0`, 8px radius)
- Top 14px of screen: status bar `#000000`
- Bottom 28px: nav bar `#FFFFFF` with 1px top border
- Overlay 4 dashed blue vertical lines (1px, `rgba(27,66,172,0.4)`) at column positions
- Label each zone with an annotation line

**Right side (720px):** Spec table

| Spec | Value | Note |
|---|---|---|
| Canvas Size | 360 × 640 px | 3.2" · 229 ppi |
| Columns | 4 | 8px gutter · 16px margin · 76px column |
| Baseline Grid | 8px | All vertical spacing in 8px increments |
| Status Bar | 24px | Always visible — never obscure |
| Bottom Nav | 56px | Always visible except full-screen video |
| Content Area | 360 × 560 px | Canvas minus status bar and nav |
| Touch Target Min | 48 × 48 dp | Glove-safe — all interactive elements |
| Touch Target Rec | 56 × 56 dp | Primary actions (Record, Emergency, RT) |
| FAB Position | Bottom-right, 16px | Persists on scroll |
| Card Padding | 16px H · 12px V | |
| Screen Padding | 16px sides | |
| Corner Radius | Cards 12px · Chips 100px · Buttons 8px | |

### Frame B: "Touch Target Comparison" (800 × 300px)

Show 3 side-by-side squares:
- 48×48dp (minimum) — labeled, blue border
- 56×56dp (recommended for primary) — labeled, blue fill
- 24×24dp (icon-only, insufficient) — labeled, red border with ✕

Include annotation: "All icons rendered at 24px but wrapped in minimum 48×48dp tap target."

---

## Page 5: Icons

**Canvas background:** `#F6F5F5`

### Frame A–D: Icon Groups

For each icon, create a card: 140 × 180px, white fill, 1px border `#D9D3D3`, 8px radius.

Card layout (top to bottom):
- 48px icon area (centered, 24×24px icon from Material Symbols — outlined style)
- 12px gap
- Icon label: Roboto 700, 12px, centered
- Icon name: Roboto Mono, 9px, `#888`, centered (e.g. `more_vert`)
- Usage note: Roboto 400, 9px, `#aaa`, centered, 2px line-height

**Frame A — Navigation Icons** (4 icons in a row):
| Label | Material Name | Usage |
|---|---|---|
| Home | `home` / `home_filled` | Nav tab 1 |
| Media | `perm_media` | Nav tab 2 |
| Alerts | `notifications` / `notifications_active` | Nav tab 3 |
| Settings | `settings` | Via overflow |

**Frame B — Recording & Capture** (8 icons, 4×2):
| Label | Material Name | Usage |
|---|---|---|
| Record | `fiber_manual_record` | Red fill when active |
| Pause | `pause` | Pause recording/playback |
| Play | `play_arrow` | Toggle with Pause |
| Video | `videocam` | Video file type |
| Photo | `photo_camera` | Photo file type |
| Mic | `mic` / `mic_none` | Audio recording |
| RT Broadcast | `broadcast_on_home` | Blue idle · Red streaming |
| Upload | `cloud_upload` | Min 32×32px in use |

**Frame C — System Indicators** (8 icons, 4×2):
| Label | Material Name | Usage |
|---|---|---|
| WiFi | `signal_wifi_4_bar` (+ variants) | 4 signal states |
| Battery | `battery_full` / `battery_low` / `battery_alert` | Show % when <20% |
| No Signal | `signal_wifi_off` | Warning color |
| Uploaded | `check_circle` | Green — min 32px |
| Warning | `warning_amber` | Yellow — always with text |
| Critical | `error` | Dark Red |
| More (Android) | `more_vert` | Vertical kebab — NOT horizontal |
| GPS | `gps_fixed` / `location_on` | Animate when acquiring |

**Frame D — Icon Rules Callout** (full width, 100px tall):
- Yellow left border callout: "Use Material Symbols (outlined default, filled for active). Do NOT use iOS SF Symbols. Every icon must have a visible text label in context."
- Red left border callout: "more_vert (vertical 3-dot) is the Android overflow standard. Never use horizontal dots or hamburger menu for item-level overflow."

---

## Page 6: Components — Navigation & Status

**Canvas background:** `#F6F5F5`

### Frame A: "Bottom Navigation Bar" (1200 × 500px)

Show 4 states side by side, each in a 280px wide phone-chrome container (360×80px bar, scaled to fit):

1. **Home Selected** — Home icon filled blue `#1B42AC`, blue label, 3px top bar
2. **Media Selected** — Media icon filled blue, same treatment
3. **Alerts + Badge** — Alerts icon with red dot badge showing "3"
4. **Disabled** — all icons grey `#D9D3D3`, no interaction

Below: behavior table (3 cols: State · Appearance · Behavior)

### Frame B: "Device Status Bar" (1200 × 400px)

Show 3 status bar states, each 360px wide:

1. **Normal** — `#000000` bg, white text, yellow station badge "CH 1 · TAC", time "11:43", WiFi + battery icons
2. **Warning** — `#78350F` (dark amber) bg, "⚠ Signal" + "🔋 12%" in yellow
3. **Critical** — `#7F0000` bg, white badge "⚠ EMERGENCY" text

Below each: annotation text at 11px explaining when this state appears.

### Frame C: "Recording Indicator" (1200 × 300px)

Show 4 pill components side by side:
1. **Standby** — `#E8E8E8` bg, grey text "Standby", grey dot
2. **Pre-Buffer** — `#F59E0B` bg, black text "Pre-Buffer", black dot
3. **Recording** — `#991B1B` bg, white text "Recording", white dot (annotation: "dot blinks 1s interval")
4. **Paused** — `#1B42AC` bg, white text "Paused", white dot

Pill spec: 100px min-width, 36px height, 100px border-radius, Roboto 700 12px text

---

## Page 7: Components — Recording & Capture

### Frame A: "Buttons — All States" (1200 × 400px)

5 button states in a row + spec table:
1. **Enabled Primary** — 48px height, 8px radius, `#1B42AC` fill, white Roboto 700 14px uppercase label
2. **Pressed** — `#0E347A` (15% darken), same dimensions
3. **Disabled** — `#D5D5D5` fill, `#9E9E9E` text
4. **Secondary** — transparent fill, `#1B42AC` 2px border + text
5. **Destructive** — `#7F0000` fill, white text, "always requires confirmation" annotation

### Frame B: "FAB — States" (1200 × 300px)

4 FAB states:
1. **Default** — 56×56dp, 16px radius, `#1B42AC`, white camera icon, 4px 12px shadow
2. **Recording Active** — `#991B1B`, white record icon
3. **Focused** — `#1B42AC`, 4px blue ring at 4px offset
4. **Disabled** — `#D5D5D5`, no shadow, `#9E9E9E` icon

### Frame C: "RT Broadcast Button — States" (1200 × 200px)

3 RT button states:
1. **Idle** — `#1B42AC` fill, white "📡 Start Broadcast", 56px height, 12px radius
2. **Streaming** — `#7F0000` fill, blinking dot + "Live · Stop"
3. **Error** — `#F0F0F0` bg, `#991B1B` 2px border, "⚠ No Connection"

### Frame D: "Programmable Buttons" (1200 × 400px)

Two button config cards + spec table:
- Card 1 (Button 1): Label "BUTTON 1", Action "📷 Take Photo", description, "Change Action" secondary btn
- Card 2 (Button 2): Label "BUTTON 2", Action "📡 RT Broadcast", shows "recording + LAD status"

Info callout: "Single press = immediate action. No second screen or confirmation required."

Available actions list: Take Photo · Start/Stop Video · Start/Stop RT Broadcast · Toggle Voice Note · Emergency Alert

---

## Page 8: Components — Alerts & Notifications

### Frame A: "Emergency Alert — States" (1200 × 600px)

Show 3 states:
1. **Triggered** — dark red card `#7F0000`, icon + title + officer meta + Acknowledge/Dismiss buttons
2. **Acknowledged** — status bar badge "⚠ EMS Dispatched", returns to previous screen
3. **Covert + Emergency** — darkened screen, no overlay, subtle status bar dot only

State table below (4 cols: State · Trigger · Behavior · Dismissal)

### Frame B: "Notification Criticality System" (1200 × 500px)

4 notification item rows (360px wide each), with left accent border:
1. **Info** — Blue `#1B42AC` border, blue icon, "Real-Time Broadcasting Begun"
2. **Success** — Green `#064E3B` border, green icon, "Video Saved to Cloud"
3. **Warning** — Yellow `#F59E0B` border, amber icon, "Storage 80% Full"
4. **Critical** — Dark Red `#7F0000` border, red icon, "Emergency Alert Active"

Criticality legend table below.

### Frame C: "Covert Mode" (1200 × 500px)

Two toggle states + full behavior table:
1. **Off** — light grey bar, "Covert Mode" label, toggle off
2. **On** — dark `#1A1A1A` bar, subdued label, toggle on

Behavior table (3 cols: Behavior · Normal Mode · Covert Mode) — 9 rows covering: screen brightness, recording LED, recording indicator, audible feedback, emergency alert, RT broadcast, notification banner, status bar, home screen.

---

## Page 9: Components — Media & Settings

### Frame A: "Pre-Defined Tags" (1200 × 300px)

Tag chip row showing:
- 3 unselected: outline `#1B42AC`, blue text
- 2 selected: filled `#1B42AC`, white text
- 1 disabled: `#cccccc` outline, grey text

Spec:
- Height: 32px
- Padding: 0 12px
- Border: 1.5px
- Radius: 100px
- Font: Roboto 700, 12px

Tag list to include: Traffic Stop · Robbery · DUI · Foot Pursuit · Tactical · Accident · Welfare Check · Emergency

### Frame B: "Audio Transcription Component" (1200 × 400px)

Show transcription card:
- Header: "Audio Note · 2:34" (overline style)
- White inner card: transcript text (Roboto 400, 12px, `#333`)
- Below text: "Auto-transcribed · Tap to edit" (10px, `#aaa`)
- Below card: tag chips

Feature table below (2 cols: Feature · Behavior)

### Frame C: "Delete Confirmation Modal" (1200 × 300px)

Modal overlay (240px wide, white, 12px radius, shadow):
- Title: "Delete Video?" Roboto 700 16px
- Body: "This cannot be undone." Roboto 400 14px
- 2 buttons: "Cancel" (secondary) + "Delete" (destructive `#7F0000`)

Annotation: "Required for all destructive actions. Never allow swipe-to-delete without this confirmation."

---

## Page 10: Dark Mode

### Frame A: "Dark Mode Tokens" (1200 × 500px)

Token mapping table (4 cols: Token · Light Mode · Dark Mode · Notes):

| Token | Light | Dark | Notes |
|---|---|---|---|
| background | `#FFFFFF` | `#171D1B` | |
| surface | `#F0F0F0` | `#323232` | |
| surface-elevated | `#FFFFFF` | `#3A3A3A` | Cards, modals |
| on-background | `#000000` | `#FFFFFF` | Primary text |
| on-surface | `#000000` | `#F0F0F0` | Secondary text |
| on-surface-variant | `#666666` | `#888888` | Captions |
| primary | `#1B42AC` | `#F59E0B` | Nav active, accent |
| error | `#DC2626` | `#DC2626` | Unchanged |
| emergency | `#7F0000` | `#7F0000` | Unchanged |
| recording | `#991B1B` | `#991B1B` | Unchanged |
| border | `#D9D3D3` | `#444444` | |
| status-bar | `#000000` | `#0D1210` | |

### Frame B: "Dark Mode Preview" (1200 × 600px)

Replicate 3 components in dark mode for visual comparison:
1. Status bar (dark version)
2. Bottom nav (dark version, yellow active)
3. Media list item card (dark surface, white text)

Side-by-side light vs dark for each.

---

## Page 11: Interaction Specifications

### Frame A: "Interaction Table" (1200 × auto)

Full-width table with these columns:
- Screen / Element
- Gesture (tag chip style)
- From State
- To State
- Transition Type
- Timing
- Notes

Rows to include (see HTML style guide Section 8 for full 18-row table).

Key rows to highlight in yellow (most critical to fix per feedback):
- Video Slider → Recording Active (immediate, 0ms)
- Emergency Button → Emergency Overlay (immediate, 0ms)
- Programmable Button → Action (immediate, 0ms, no second screen)
- Play/Pause toggle (single element, not two buttons)
- More Menu (more_vert, Android standard)

### Frame B: "Gesture Legend" (1200 × 100px)

Show gesture tag chips in a row:
- TAP · LONG PRESS · SWIPE RIGHT · SWIPE LEFT · SLIDE · PRESS (hold)

Each chip: `#EEF2FF` bg, `#1B42AC` text, 9px Roboto 700, 100px radius.

---

## Page 12: Screen Inventory

### One frame per section (6 frames):

**Frame A: Authentication** — Device Off · Lock Screen · PIN Login · Lock Screen Light

**Frame B: Home & Status** — Home/Unlocked · Device Indicators · Covert Home ⚠ · PTT Talking · PTT Receiving

**Frame C: Recording** — Record Active · Record Idle · Video Upload Prompt ⚠ · Upload Notification

**Frame D: Media Library** — Video List · Video Player ⚠ · Photo Grid · Single Photo ⚠ · Audio List · Audio Player ⚠ · Multi-select · Delete Confirm

**Frame E: Notifications & Emergency** — System Notifications · Emergency 1 (Triggered) · Emergency 2 (Acknowledged) · Contacting EMS · Shutting Down

**Frame F: Settings** — Settings Main · Prog Button 1 ⚠ · Prog Button 2 ⚠ · RT/Emergency Settings · Dark Mode Toggle · Text Size · Brightness

Each screen card: 200 × 240px, white bg, 1px border `#D9D3D3`, 8px radius.  
Card contains:
- Screen name: Roboto 700, 13px
- State tag: Roboto Mono, 10px, `#1B42AC`
- Flow summary: Roboto 400, 10px, `#888888`, 1.5 line-height

Screens marked ⚠ get yellow `#F59E0B` border — indicates incomplete prototype flow to resolve.

**Add at top of this page:** Yellow callout — "Screens marked ⚠ have incomplete prototype connections. Resolve these before submission."

---

## Contrast Results — Add to Page 2

After both color palette frames, add a **Contrast Test Results Frame** (1200 × auto):

Table with columns: Foreground · Background · Color Preview · Ratio · Normal Text · Large Text · Usage

All ratios to document (already verified):

| Pair | Ratio | Normal | Large |
|---|---|---|---|
| Black on White | 21.0 | AAA | AAA |
| Black on Off-White | 18.43 | AAA | AAA |
| Black on Yellow | 9.78 | AAA | AAA |
| White on Blue | 8.67 | AAA | AAA |
| White on Green | 9.72 | AAA | AAA |
| White on Dark Red | 11.04 | AAA | AAA |
| White on Red | 8.31 | AAA | AAA |
| White on Alert Red | 4.83 | AA | AA |
| Black on Alert Red | 4.35 | AA Large only | AA |
| White on Dark BG | 17.1 | AAA | AAA |
| White on Dark Surface | 12.82 | AAA | AAA |
| Yellow on Dark BG | 7.96 | AAA | AAA |
| Yellow on Dark Surface | 5.97 | AA | AA |

Badge colors to use:
- AAA: `#064E3B` fill, white text
- AA: `#1B42AC` fill, white text
- AA Large: `#F59E0B` fill, black text
- FAIL: `#7F0000` fill, white text

**Add annotation:** "White on Alert Red (#DC2626) passes AA (4.83:1) but not AAA. Use bold/large text only on this background. Avoid black text on Alert Red for normal body copy."

---

## General Figma Tips for Rebuild

1. **Frame naming:** Use `/` convention: e.g. `Components/Button/Primary-Enabled`
2. **Section labels:** Use Figma Sections (the yellow region tool) to group related frames
3. **Annotation style:** Use a dedicated annotation layer (separate from design layer). Roboto 400, 11px, `#888888`, with connector lines at 1px `#D9D3D3`
4. **Component set organization:** Each component should be a Figma Component Set with variants for each state
5. **Image size:** No frame or image smaller than 200px wide that contains text intended to be read. For small UI elements, pair with a zoomed callout.
6. **Auto-layout:** Use auto-layout for all rows and grids so spacing is consistent
7. **Styles:** Create Figma Color Styles for all 13 tokens (light + dark mapped), Text Styles for all 8 type roles
