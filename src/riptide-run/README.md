# Riptide Run

A 3D jet ski racing game for the browser. Race computer rivals or your friends round three laps of a buoy-marked course on open water, ride between the gates to build up power, and launch off ramps and wave crests for stunts. Your final score is your trick points plus your gate points plus a time bonus for finishing under par.

It's a single HTML file with no build step or asset files. The 3D graphics use [Three.js](https://threejs.org/) (r170), loaded from the jsDelivr CDN through an import map, so the page needs an internet connection the first time it loads. The courses, scenery, craft and riders are generated in code, and the sound effects are made with the Web Audio API. The music is played from the artists' YouTube videos. Multiplayer uses [PeerJS](https://peerjs.com/) 1.5.4, which is loaded from jsDelivr only when you host or join a lobby.

## Play

Serve the `src/` folder from any static web server and open `riptide-run/`. Opening `index.html` straight from disk also works in most browsers.

The game opens on a title screen: your rider, in your outfit for this visit, flies high off a wave in a Superman with water streaming off the hull. Press any key, or tap, to go to the main menu. Invite links skip the title screen and go straight to the join screen with the code filled in.

The menus work like Powder Run's: full-screen, with chrome lettering over the course, while you and the bots race it on autopilot behind them and the camera cuts between shots like a TV broadcast. The main menu offers **Single Player**, **Multiplayer** and **High Scores**. Courses are picked from a row of race passes, each showing the course's loop, and the highlighted course is built behind the menu as you browse. Use the arrow keys (or WASD) to move, **Enter** to pick and **Esc** to go back, or click and tap. In the lobby the host can also use **← →** to change the course and **↑ ↓** to change the number of bots.

## The water

The sea is a real simulation, not a picture. Its height everywhere is the sum of two things, and the physics and the graphics both use the same numbers:

- **Swell:** a handful of long travelling waves per course, from a glassy lagoon to big rolling ocean swells. Each one moves at the speed real deep-water waves of its length do.
- **Ripples:** a wave-equation simulation on a 192 m square grid of 1 m cells that follows you round the course. Every craft presses the water down under its hull, and the dent spreads out as real waves at 7.5 m/s. A fast craft outruns its own waves, so it leaves a V-shaped wake behind it, the same way a boat does. Landings and wipeouts send out rings of waves, and rain dimples the surface. Foam is laid down in the same grid along the wakes and fades over a second or two.

Each craft floats on four points (bow, stern and either side). Each point is pushed up by how deep it's under the surface, damped against how fast the water there is rising, so the hull bobs, pitches and rolls with the swell and with everyone's wakes. Ride up the face of a wave at speed and you fly off the top of it; cross another rider's wake and it kicks you up. The water's slope also pulls you along it, so you can surf down the face of a swell. Your jet only pushes while its intake is under the water, so the engine revs freely in the air. Stuff the nose into a wave and it slows you down.

The ripple grid follows you, so wakes are only simulated within about 100 m of you. Other racers further away still race; their wakes just aren't drawn.

## Courses

There are five, each three laps of its own loop (about 0.7 miles a lap). Every course has its own sea, light, weather, music and scenery, and its own gates and ramps.

| Course | What it's like |
| ------ | -------------- |
| **Coral Lagoon** | A calm turquoise lagoon on a sunny day, round sandy islets with palms, a row of overwater bungalows on stilts and boats at anchor, with green volcanic islands on the horizon. Small, gentle swell. |
| **Harbor Lights** | A working harbour at sunset, the water golden and choppy. Container quays with stacked boxes and gantry cranes, moored fishing boats, a breakwater with a lighthouse, and a city of lit towers on the far shore. Two lines of old pier pilings stand right in the lane to weave through. |
| **Big Swell** | Open ocean under huge rolling swells (up to about 18 ft from trough to crest). Ride the faces and launch off the crests. Tall sea cliffs with a lighthouse along one side, seabirds wheeling overhead, and rock sea stacks out by the course, three of them right in the lane. |
| **Storm Front** | A night storm out at sea: heavy rain, big rough waves with foam on their crests, lightning that lights up the sky and the sea and thunder that rolls in after it. A lighthouse on a rock sweeps the dark, a cargo ship rides it out at anchor, navigation buoys blink red and green, and there's a coast of lights in the distance. Two big marker pillars stand in the lane. |
| **Glacier Fjord** | A still, icy fjord under steep mountain walls with waterfalls down them and a glacier at its head, in light snow. Ice floats everywhere, and plenty of it is in the lane. |

## How to play

- Solo, you race three bots: Marina, Kai and Reef, from easiest to hardest. Your place is shown on the race screen, and the results screen lists the finishing order, filling in live as other riders cross the line. Riders pass through each other, but not through each other's wakes.
- **Throttle:** hold **Space** to go. Let go and the hull drops off the plane and slows quickly. The jet is what steers a jet ski, so you need the throttle to turn well: coasting, it barely answers the bars.
- **Steer** with **← →**. The hull has weight: it takes a moment to start turning and to straighten up again.
- **Your weight:** lean forward (**↑**) for a little more top speed and a flatter launch; lean back (**↓**) to turn tighter and launch higher off a ramp.
- **Slide** (**Shift**): a looser turn. The grip goes, the tail swings out, and you turn much harder, but you lose more speed doing it.
- **Dig in** (**Z**): pushes the hull down into the water. It soaks up the bounce on rough water, keeps you lower off waves, cuts a ramp jump short and brings you down sooner in the air. It costs a little speed.
- **Gates:** pairs of buoys across the course, one every hundred metres or so. The next one's buoys glow yellow for you. Ride between them and your power goes up a pip; there are five, each worth 5% more top speed. Miss a gate and you lose two pips. Each gate is worth 50 points, or 100 at full power.
- **Booms:** lines of floats down both sides keep you on the course. Ride into one and you're turned along it and slowed a little. You can't jump over them.
- **Ramps:** floating ramps out on the course. Ride up one lined up with it and it launches you. How high and far depends on your speed, the ramp's angle and your weight at the lip: lean back for more height, forward for a flatter jump, or dig in to keep it short. Waves and wakes launch you too, the same way.
- **In the air** you're not on rails. **↑** tips the nose down and **↓** lifts it (the nose stops where you let go), and **← →** swing the craft round a little, so you can line up your landing.
- **Landing:** come down flat or a little nose up and you keep nearly all your speed. Nose down and you dig in and lose a lot; tail first or tipped over costs some and rocks the hull. Land too far off (upside down, on your side, nose or tail way up, or facing sideways) and you're thrown off.
- Anything solid (islands, boats, quays, rocks, pilings, ice) throws you off if you hit it fast; slower, you bounce off. Buoys just knock you aside.
- When you wipe out you're thrown off and land in the water beside your craft. A couple of seconds later you're back on, in the middle of the course where you came off, a little slower and a pip of power down.
- Go the wrong way round for a moment and **WRONG WAY** flashes up.

## Tricks

Stunts are gestures on the arrow keys: what counts is the order you press them in. Most of them slow you down a little, so in a race they're a trade between points and time.

**In the air.** Make the gesture as you go off the lip of a ramp or the top of a wave (you can start it in the last moment before you leave the water), or once you're up. The stunt keeps turning while you hold the last key, so how long you hold it decides how many turns you do, and letting go stops it.

| Gesture | Stunt | Points |
| ------- | ----- | ------ |
| ↑, then hold ↓ | Flip. Hold longer for a Double or Triple Flip. | 1,100 · 2,300 · 3,200 |
| Tap ← or →, then hold the other way | Barrel Roll toward the side you hold. Hold longer for a Double. | 1,300 · 2,800 |
| ↑ together with ← or →, then hold ↓ | Helicopter: a sideways spinning flip. | 1,600 · 3,400 |
| ↓, then hold ↑ | Dive: the nose drops and you go in nose first, plunging right under the water for a moment before the hull bobs back up. | 1,000 |

You can chain stunts in one jump: let go of one and make the next gesture. Bigger air scores more (up to ×1.6 for a long jump), and mixing different stunts in one jump adds ×1.25 for each kind after the first. A long jump with no stunt is a **Big Air** (250).

Let go at the right moment. To land you have to be the right way up and pointing roughly the way you're going: land upside down, on your side, partway through a flip or roll, nose up or facing sideways and you're thrown off, and the stunt is lost. (A dive is the one stunt that's meant to land nose first.) There's only a gentle nudge back toward level once you let go, so it won't finish a flip or roll for you.

Each course has one big, steep ramp, which gives enough air for a Double Flip; a Triple needs top speed and a big ramp or a big wave.

**On the water.** Let go of the throttle, then:

| Gesture (off the throttle) | Stunt | Points |
| ----------------------- | ----- | ------ |
| ↓, then hold ↑ | Handstand on the handlebars | 300 after a second, then 200 a second more, up to 1,500 |
| A clockwise sweep round the arrow keys (↑ → ↓, or any three in a row that way) | Riding Backwards: turned round on the seat, arms out | 400, rising to 750 |
| A counterclockwise sweep (↑ ← ↓…), then hold ↑ | Ride Standing | 400, rising to 700 |
| A counterclockwise sweep, then hold ↓ | Somersault: up off the seat, over backwards and back onto your feet | 550 |

A surface stunt lasts until you open the throttle again (or let go of ↑, for a handstand or riding standing), and scores when it ends. You can't steer while you're doing one, and you coast.

The stunt builds up in a list under your craft as you complete each part, with what it's worth if you land it now. Land it and the list turns green with your points; wipe out and it turns red and is struck out. An announcer calls out each stunt as you complete it and reacts to your landings and wipeouts, using the browser's built-in text-to-speech. Turn it off with the **Voice** button or `V`.

Bots throw air stunts too, sized to the air they've got: the better ones go for doubles and triples.

## Race screen

- **Top left:** your race time, with your trick points and gate points underneath.
- **Left, under the time (keyboard only):** the controls. Each line says what its key does right now, on the water or in the air, and lights up while you hold it. `H` folds it away.
- **Top right:** your speed in mph, the lap, and your power.
- **Bottom right:** your place above a map of the course from above, with the start line, a dot for each rider and an orange marker with your place in it for you.

## Music

The music is real songs, played from the artists' official YouTube videos (or their official audio uploads) so the plays and ads count for them.

| Where | Song | Video |
| ----- | ---- | ----- |
| **Title screen and menus** | Sugar Ray – Every Morning | [youtube.com/watch?v=3cqU1pFRqYE](https://www.youtube.com/watch?v=3cqU1pFRqYE) |
| **Coral Lagoon** | The Beach Boys – Kokomo | [youtube.com/watch?v=xmr8bEuyQjA](https://www.youtube.com/watch?v=xmr8bEuyQjA) |
| **Harbor Lights** | Third Eye Blind – Semi-Charmed Life | [youtube.com/watch?v=beINamVRGy4](https://www.youtube.com/watch?v=beINamVRGy4) |
| **Big Swell** | Red Hot Chili Peppers – Can't Stop | [youtube.com/watch?v=8DyziWtkfBw](https://www.youtube.com/watch?v=8DyziWtkfBw) |
| **Storm Front** | The Doors – Riders On The Storm | [youtube.com/watch?v=W1hn1pF-ilQ](https://www.youtube.com/watch?v=W1hn1pF-ilQ) |
| **Glacier Fjord** | Of Monsters and Men – Little Talks | [youtube.com/watch?v=ghb6eDopW8I](https://www.youtube.com/watch?v=ghb6eDopW8I) |

The video plays in a small player in the bottom left, under a credit with a **Watch on YouTube** link. A course's song plays during the countdown, the race and the results; the menu song plays on the title screen and menus. The **Music** button (or `N`) and the **Sound** button (or `M`) pause and hide it. YouTube's embed rules ask for a visible player at least 200 × 200 pixels, so it isn't hidden or shrunk further.

To change a course's song, set its entry in `LEVELS` to `music: { artist, title, video }`, where `video` is the YouTube video ID; for the title screen and menus, set `MENU_TRACK`. Check the video allows embedding first: `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>` returns 200 if it does.

## Multiplayer

Up to 8 riders can race in a lobby, with the host's choice of 0 to 3 bots filling spare places. It works the same way as Powder Run's:

- **Host:** choose **Multiplayer**, enter a name, choose **Host Lobby** and pick a course, then **Create lobby**. You get a 5-character code and a **Copy invite link** button.
- **Join:** choose **Multiplayer**, enter a name, choose **Join Lobby**, type the code and choose **Join**, or open the invite link. If a race is already on, you join the next one.
- The host picks the course and starts each race, and only the host can restart. If the host leaves, the lobby closes for everyone.
- Browsers connect directly to each other over WebRTC; PeerJS's free public server is only used to find the host by lobby code. Each browser runs the physics for its own craft and sends its state about 15 times a second, and the host runs the bots. The swell's clock restarts with each race, so everyone rides the same waves; each browser simulates the wakes around its own rider.
- Some strict networks block direct connections; those players see "Couldn't connect to the lobby" after 15 seconds. A browser tab in the background pauses its own game, so keep the game tab in front while racing.

## Controls

| Action | Keyboard | Touch |
| ------ | -------- | ----- |
| Steer | `←` `→` or `A` `D` | ◀ ▶ |
| Lean forward | `↑` or `W` | FWD |
| Lean back | `↓` or `S` | BACK |
| Stunts in the air | Gestures on the arrow keys (see [Tricks](#tricks)) | The same on ◀ ▶ FWD BACK |
| Throttle (hold) | `Space` or `K` | GAS |
| Slide | `Shift` or `L` | SLIDE |
| Dig in | `Z` or `J` | DIG |
| Start / race again | `Enter` | Start button |
| Restart (host only in a lobby) | `R` | Restart button |
| Toggle sound · music · announcer | `M` · `N` · `V` | Sound, Music and Voice buttons |
| Hide / show the controls list | `H` | (not shown on touch) |

## High scores and sharing

Each time you finish a race, solo or in a lobby, it's saved to your high scores. **High Scores** on the main menu lists your 10 best across all courses, with score, time, place, course and date. Each course also keeps its own best score, which the course picker shows. **Clear history** empties the list after a second click to confirm.

**Share score** on the results screen shares a score card image (course, score, place, time, trick and gate points, time bonus, the date and the course from above) along with a line of text and a link to the game. Where there's no share sheet, it copies the text and link and offers the image to save.

The time bonus is 50 points for each second under par. Par is set from each course's length: a little over three minutes for three laps.

## Saved settings

Your high scores, best scores, chosen course, the sound, music and announcer settings, whether the controls list is folded and your multiplayer name are kept in the browser's `localStorage` under keys starting `riptiderun-`.
