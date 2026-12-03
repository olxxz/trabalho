# Claude — Motion Designer Showreel (15s)

A 15-second, 1080p60 motion graphics showreel made entirely in code with [Remotion](https://remotion.dev) (React)
and a procedurally synthesized soundtrack. No footage, no plugins, no After Effects: every frame and every
sound is computed.

```
npm install
npm run render      # generates the soundtrack, then renders out/showreel.mp4 (master, ~85 MB)
npm run web         # compresses it to out/showreel-web.mp4 (~19 MB, fits an email)
npm run studio      # opens Remotion Studio to scrub and tweak
```

## Structure

| Time | Scene | Technique |
| --- | --- | --- |
| 0.0s | `Intro` | Loading dot → odometer counter → anticipation squash |
| 1.0s | `Title` | Iris match cut, masked letter springs, RGB split, echo stack, marquee, whip pan with directional blur |
| 3.0s | `Kinetic` | One word per beat: "EU / PENSO / EM / KEYFRAMES" with an After Effects-style timeline |
| 5.0s | `Shapes` | 16×9 grid driven by wavefronts, polar shape morphing, difference blending, hexagon match cut |
| 7.0s | `ThreeD` | Hand-rolled 3D on canvas: flat-shaded icosahedron, face explosion, orbit rings, tracking callout |
| 9.0s | `Particles` | ~7k particles: detonation, vortex, snap into "ORDEM", scan light, implosion |
| 11.0s | `Fluid` | Metaballs (SVG goo filter), liquid-displaced type, flood transition |
| 12.0s | `Montage` | 16th-note glitch cuts with slice displacement and chromatic aberration, pre-drop silence |
| 13.0s | `Finale` | Drop burst, name lockup, chapter callbacks, collapse into the dot (loops back to frame 0) |

Timing lives in `src/timeline.ts` (120 BPM at 60 fps: one beat = 30 frames, downbeat on frame 60).
`scripts/make-soundtrack.mjs` schedules every drum hit, riser and foley sound from the same frame numbers.
`scripts/stills.mjs 120 450 ...` renders preview stills to `out/stills/`.
