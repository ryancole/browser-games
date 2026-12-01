# Browser Games

A collection of small games for the browser. Each game is a self-contained folder under `src/` that runs as-is: open its `index.html`, no build needed. Each folder also has an `icon.svg`, shown next to the game on the index page. Most have no dependencies at all; Powder Run and Riptide Run load Three.js from a CDN.

To play them from a local web server instead, run `npm run serve` and go to http://localhost:8137/. It serves `src/` with caching off, so a reload always picks up your latest edit; `npm run serve:dist` serves the minified build on port 8140.

When the site is published to GitHub Pages, each page is minified first to make it smaller to download, and stamped with the build date and commit (shown at the bottom of Powder Run's title screen; any element with a `data-build` attribute gets it, and says "Development build" when run straight from `src/`). To build the minified copy locally, into `dist/`:

```
npm install
npm run build
```

Play them at https://rycole.com/browser-games/.

## Games

| Game | Description |
| ---- | ----------- |
| [Catch It](src/catch-it/) | Catch the green blocks, dodge the red ones. |
| [Brick Breaker](src/brick-breaker/) | Bounce the ball off your paddle and smash every brick. |
| [Sky Hop](src/sky-hop/) | Tap to flap through the gaps between the pillars. |
| [Powder Run](src/powder-run/) | Snowboard down ten 3D courses, from a neon city at night and an icy gorge to a lava flow, a snowed-in mountain highway, a sleeping town at midnight, the face of Everest and the Moon, spinning and grabbing off kickers, cliffs and rooftops. |
| [Riptide Run](src/riptide-run/) | Race jet skis round five 3D water courses, from a tropical lagoon and a harbour at sunset to big ocean swells, a night storm and an icy fjord, on a simulated sea where every wake is real. Clear buoy gates for power and launch off ramps and wave crests for flips, barrel rolls and dives. |
| [Footbag Jam](src/footbag-jam/) | Keep the footbag in the air on an 8-bit beach with heads, knees, toes and back kicks. |
