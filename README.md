# Portfolio city

My portfolio as a robotics city built on a giant circuit board. Drive a rescue rover between buildings, each one a project of mine, or steer it with your hand through the webcam.

**Live:** https://rishabh.trgcodes.workers.dev · **Plain resume:** https://rishabh.trgcodes.workers.dev/resume

## What is real here

| In the city | How it works |
|---|---|
| The rover | The actual ARROW Lite chassis, converted from the STL that was 3D printed |
| Autopilot | A* on a 70 × 70 grid of the city, roads cost less than grass |
| Robot arm by the plaza | Two-joint inverse kinematics, tracking the rover |
| Hand driving | MediaPipe hand landmarks turned into throttle and steering. Video never leaves the browser |
| You against the Random Forest | 25 small trees trained in the browser when the panel opens |
| Dodge the collision | Gradient ascent to a safe miss distance, then descent to save fuel |

## Built with

Three.js, Vite, MediaPipe, Cloudflare Workers and D1.

## Run it

```bash
npm install
npm run build
npx wrangler d1 execute portfolio-city --local --file worker/schema.sql
npx wrangler dev
```

`npm test` checks the planner, arm, forest and hand-reading code.

## Change the content

Projects, skills and experience live in `src/content.js`. Profile links live in the `links` table of the database, so they can change without a new deploy.

## License

MIT for the code. Project content and the ARROW Lite chassis belong to their authors.
