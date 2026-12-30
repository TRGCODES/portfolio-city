# Graphics techniques and where they live

Levels: Low 0, Medium 1, High 2, Ultra 3 (`LEVELS` in `src/main.js`, value `q`). If a graphics card cannot build a shader, the page reloads once with every level at 0 (`plain` in browser storage).

| Technique | Where | From level |
|---|---|---|
| Procedural modelling and geometry | coast, forests, robot boats: `nature.js`; circuit board: `pcb.js` | Low |
| Procedural textures | waves, trees, rock: `nature.js`; board: `world.js`; puddle map: `gfx.js` | Low |
| GPU instancing | `Crowd` in `kit3d.js`, towers, parts | Low |
| Emissive materials | windows, traces, screens: `kit3d.js` | Low |
| Baked lighting | shade stored in the models and `ao*.webp` | Low |
| Leaf translucency | `cityMaterial`, `fol` | Low |
| Exponential fog | `scene.fog` in `main.js` | Low |
| Colour grade | `CustomToneMapping` in `gfx.js` | Low |
| Ripple simulation | `makeRipples` | Medium |
| Puddles | `liveBoard`, `wetMap` (sky colour only on Medium) | Medium |
| Cascaded shadows | `makeShadows`: wide map without moving things, sharp map around the visitor | Medium on strong cards, High for all |
| Bloom | `makeComp` in `main.js` | High |
| Planar reflection | `makeMirror`, read by the puddles | High |
| Parallax occlusion | `cut` in `liveBoard`: road joints, plates in the blue board | High |
| PBR materials (normal, roughness, wear) | `pbr.js`, one texture array, read by `cityMaterial` | Medium close up, High everywhere |
| Emissive map (rooms behind lit windows) | `pbr.js` `uRoom` | Low |
| Rigged character | `figure` in `life.js`: joints, two-bone leg IK with planted feet, separate ankle; `makeSleeves` in `pbr.js` skins the rubber joints between two bones | Low |
| Volumetric fog | `FilmPass` in `gfx.js`: cut by the sun's shadow map, lit by headlights at night; thickness by time of day in `main.js` | High |
| Clearcoat flake paint | `flakePaint` | High |
| Dynamic reflections | `makeProbe`: one cube face a frame, for the paint | High |
| Volumetric smoke | `makeSteam`, places in `STEAM` | High |
| Motion blur, per-object motion blur | `FilmPass`: from depth, with own matrices for the rover and carts | High |
| Heat haze | `FilmPass`: boost flames, power core, cooling tower | High |
| God rays | `FilmPass`, strongest when the sun is low | High |

Medium must cost about the same as before any change: most laptops and phones get it.
