# Portfolio city

My portfolio as a robotics city built on a giant circuit board. Drive GESTRO, my gesture rover, between buildings, each one a project of mine, or steer it with your hand through the webcam.

**Live:** https://trgcodes.github.io (also at https://rishabh.trgcodes.workers.dev)

**Resume:** https://rishabh.trgcodes.workers.dev/resume

## What is real here

| In the city | How it works |
|---|---|
| The rover | The GESTRO v1.2 body, converted from the CAD parts that go to the 3D printer |
| Autopilot | Click the road: A* plans a route that stays on the road, and the rover follows it |
| The board | Buses, matched wiggles, pads and vias are laid out by a small router, so no trace crosses another |
| The parts on stands | ESP32, ESP32-CAM, HC-SR04, MPU6050, MQ-6 and twelve more, modelled from their real sizes in millimetres |
| Physics | Fixed 120 steps a second: grip and slip, gravity, ramps, free flips and spins, and a loop you fall off if v² / r is too small |
| Live circuit | Every copper trace carries moving current. Press Q to send a pulse; robots jump as it passes |
| Board scope | Plots your real speed and steering while you drive |
| Robot arm by the plaza | Two-joint inverse kinematics, tracking the rover |
| Hand driving | MediaPipe hand landmarks turned into throttle and steering. Video never leaves the browser |
| Robots that answer | Ask any of the 57 working robots about me. One plain answer is found in a fact sheet built from `src/content.js`, then the robot retells it in its own voice; a retelling that changes a number or a name is thrown away. Runs on Cloudflare Workers AI, with plain answers as a backup |
| You against the Random Forest | 25 small trees trained in the browser when the panel opens |
| Dodge the collision | Gradient ascent to a safe miss distance, then descent to save fuel |

## Controls

Click the road, a building or the map and the rover drives there. Or use W A S D: 1, 2 and 3 set the speed, Shift boosts, Space drifts, J jumps, C turns you into a robot that can dance (1 to 8), E opens a building, T talks to the robot beside you, Q sends a pulse, H shows just the city, R goes back to the start. Drag to look around.

By hand: palm forward, back of the hand to reverse, fingers for speed, tilt to steer, fist to stop.

On a phone, turn it sideways for the roomy layout.

NVIDIA and Anthropic appear as companies I hope to work for. The buildings are my own designs and neither company is connected with this project.

## Built with

Blender (modelled from Python), Three.js, Vite, MediaPipe, Cloudflare Workers and D1.

## Run it

```bash
npm install
npm run build
npx wrangler d1 execute portfolio-city --local --file worker/schema.sql
npx wrangler dev
```

`npm test` checks the planner, arm, forest and hand-reading code.

## Rebuild the 3D models

`cd blender && python3 export.py` needs the `bpy`, `embreex`, `scipy`, `numpy` and `Pillow` packages. It models every building and robot, bakes soft shadows and writes `public/city.kit`.

## Change the content

Projects, skills and experience live in `src/content.js`. Profile links live in the `links` table of the database, so they can change without a new deploy.

## License

MIT for the code. Project content belongs to its authors.
