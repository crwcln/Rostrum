# Rostrum Promo: Agent Brief

You are building a 42-second promo video for **Rostrum**, a single-file debate club web app (`../Rostrum-main/index.html`). Work inside this Remotion project. Follow this file exactly; if something here conflicts with `src/Video.tsx`, this file wins.

## Hard rules
- 1920×1080, 30 fps, **1260 frames** total. Register one composition: `RostrumPromo`.
- Only Remotion APIs for animation (`useCurrentFrame`, `spring`, `interpolate`). No CSS transitions, no `setTimeout`.
- Font: Inter. No other fonts, no external images.
- Logo: `public/rostrum-mark.svg`. Never redraw or recolor it.
- Do not invent features. Every on-screen claim must exist in `index.html`. If unsure, grep it first.
- Prefer real UI recordings over mockups when a screen capture exists in `public/captures/`. Otherwise use React mockups matching the site's CSS variables.

## Palette (from the site's `:root`)
Cream `#f7f2e6` · Surface `#fffdf7` · Ink `#111827` · Gold `#c19a3f` / `#d3af57` · Navy `#0b1120` · Pro `#2f9e6e` · Con `#d2563f` · Undecided `#8a94a6`

## Copy (the loader in `src/Video.tsx` reads this block; edit values here)

```copy
club: Lincoln Debate Society
motion: THW abolish homework for all students.
tangent: Stay focused on today's motion.
tagline: Debate Club Command Center
hook1: A stopwatch.
hook2: A clipboard.
hook3: A group chat.
hookTurn: Every debate runs on all three.
hookFix: Or on one screen.
cta: Run the room, not the clock.
url: your-site.edgeone.app
```

## Scenes

### 1. Intro (frames 0–120, navy)
Mark springs in (scale 0.6→1). Wordmark "Rostrum" rises 25 frames later. Gold uppercase tagline beneath.

### 2. Hook (120–300, navy)
`hook1`, `hook2`, `hook3` rise 18 frames apart. `hookTurn` fades in at +70. At +90 a gold strike-through wipes across each line over 20 frames. At +110 hard swap to `hookFix`, large gold, centered.

### 3. Control room (300–540, cream)
Caption: "Control room — One live floor. Zero juggling."
Left card "Now speaking": speaker name, stance dot, countdown 1:30 → 0:22 between local frames 30–200, progress bar. Bar and digits turn `Con` red under 0:30. Right card "Up next": 4 queue rows with stance pills, staggered 14 frames.

### 4. Stance board (540–690, cream)
Caption: "Stance board — See where the room stands." Three columns (Pro, Con, Undecided), colored 10px top border, name chips stagger in.

### 5. Tangent alert (690–810, navy)
Pulsing red inset vignette (`sin(frame/4)`). "TANGENT ALERT" label, `tangent` as the headline at 104px, hint: "One key press (T) to pull the room back." Verify the T shortcut in `index.html`; if it differs, fix the hint.

### 6. Every screen in sync (810–990, cream)
Three cards stagger 20 frames apart: Slideshow studio, Phone remote, Member screen. A "● Live" badge and "Cross-device sync via Firestore" fade in at +90.

### 7. Setup (990–1140, cream)
Left: dark code panel typing the JSON (`content.club`, `content.motion`, `content.secs`, `theme.colors`). Right: four accent swatches cycling every 22 frames from +60; a button recolors to match.

### 8. Outro (1140–1260, navy)
Mark, `cta` at 92px, `url` in gold.

## Voiceover (optional, `public/vo.mp3`, play from frame 0)
1. "Meet Rostrum, the command center for your debate club."
2. "A stopwatch. A clipboard. A group chat. Every debate runs on all three. Or on one screen."
3. "See who's speaking, who's next, and exactly how much time is left, live."
4. "Watch where the room stands: Pro, Con, or still undecided."
5. "When a speaker drifts, one key press pulls everyone back to the motion."
6. "Slides, a phone remote, and a member screen, all in sync."
7. "Paste a JSON setup, pick a theme, and you're running."
8. "Rostrum. Run the room, not the clock."

## Done when
- [ ] `npx tsc -p .` passes
- [ ] `npm run still` renders frame 330 without errors
- [ ] `npm run render` outputs `out/rostrum.mp4` at 1260 frames
- [ ] Every scene boundary has a 12-frame fade, no black flashes
- [ ] No text overflows at 1920×1080

## Open items for the human
- Replace `url` with the real deployed address.
- Swap sample names in `src/Video.tsx` for real members if wanted.
- Add `public/music.mp3` and wire it with `<Audio>`.
