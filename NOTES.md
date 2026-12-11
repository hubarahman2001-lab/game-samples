# Notes
- 11 Dec 2026: first four games built (Paper Tower, Orbit Catch, Lantern Memory, Jelly Drop) plus the landing page.
- How to test: run `python3 -m http.server` in this folder and open `http://localhost:8000/` on a laptop or phone.
- Tested only in headless Chromium at phone size (screenshots, simulated taps). Real touch feel and sound not yet checked on a phone.
- 11 Dec 2026 (evening): added Ember Fist (fighting) and Hollow Lantern (adventure). Test: open each with `?touch=1` to see the phone buttons on a laptop. Bot-tested in headless Chromium (full fight ladder; shards, key, door, gate, boss, win screen). Not tested on a real phone: touch feel, sound, difficulty balance.
- 11 Dec 2026 (night): motion rework of all six games with a shared `shared/juice.js` (screen shake, hit-stop, glow particles, rings, floating text, springs). Test: play each game; hits, merges, captures and shard pickups now punch. Headless-tested, no page errors. Not tested: real phone feel, sound, and whether shake feels comfortable on a phone.
- 11 Dec 2026 (late): added a glow (bloom) pass to all six games and made the Ember Fist fighters about 40% bigger. Headless-tested only.
- 11 Dec 2026 (night): Paper Tower rebuilt in real 3D with three.js (lit glossy blocks, soft shadows, bloom, sky that shifts with height). Headless-tested (software 3D, slow); real phone speed not tested.
- 11 Dec 2026 (night): Orbit Catch rebuilt in 3D (textured planets with atmosphere, glowing ball and trail, shockwaves, star layers). Headless-tested only.

## 11 Dec 2026 — Ember Fist is now real 3D
Knight vs Barbarian/Mage/Skeleton fighters (KayKit, CC0) with sword, block, hit and death animations, in a torch-lit dungeon (KayKit props), shadows and bloom. Test: open ember-fist/, press Fight, move and hit.

## 11 Dec 2026 — Lantern Memory, Jelly Drop and Hollow Lantern are real 3D
Lantern Memory: glowing paper lanterns over a night lake. Jelly Drop: glossy jellies in a glass box (RoomEnvironment lighting). Hollow Lantern: tile map built into a 3D world (instanced trees and grass, shimmering water, KayKit hero, elder, skeleton boss). Test: open each game and play a few seconds.

## 11 Dec 2026 — Pomo (living character)
Our own original layered character: springs move the ears, tail and scarf; eyes follow your finger; tap, drag, Hello, Dance, Sleep. Idea from the LangCore Live2D reel (AGPL, non-commercial art), but no code or art copied. Reduced-motion setting calms it (from jakubkrehel/skills, MIT). Test: open living-character/, move the finger, tap the head.

## 11 Dec 2026 — refinement pass using the visual scorecard (threejs-game-skills)
Paper Tower: stone base, cloud sea, floating islands, paper cranes, trimmed blocks. Orbit Catch: planets with cloud layers, rings, moons, asteroid belt, shooting stars. Jelly Drop: jelly cores and floating candy backdrop. Hollow Lantern: lighter darkness so the world shows. Still weak (honest): Ember Fist hit effects and HUD, Lantern Memory HUD, no real-phone speed test.

- 11 Dec 2026: Ember Fist combat effects (3D slash crescent, spin ring, hit star with shards, block spark) and a new authored HUD (slanted bars, damage ghost, 2-segment super meter, diamond win pips, octagon timer). Test: punch, kick, block and watch the effects and bars.

- 11 Dec 2026: Hollow Lantern motion layer: grass bends away from the hero, dust puffs on steps, lean/bob/squash-stretch, sword slash arc, dash trail dust, sparkling bobbing pickups, drifting light motes. Test: run through grass, swing, dash.

- 11 Dec 2026: Hollow Lantern new look: bright daytime sky and haze, cel-shaded (toon) terrain and trees with 3-step lighting, dark outlines on trees and bushes, warmer sun, lighter darkness overlay.

- 11 Dec 2026: Paper Tower dreamy anime look: pastel pink-to-lilac sky, cel-shaded blocks with dark outlines, brighter warm sun.

- 11 Dec 2026: Ember Fist special move cut-in (dim, speed lines, slanted EMBER BURST banner, hit-stop).

- 11 Dec 2026: Ember Fist story: Ren relights her dojo flame by beating the keepers of three hearths; a dialogue card before each fight and an ending line. Test: start a fight, tap to skip.

- 11 Dec 2026: Ember Fist anime look: cel-shaded characters (3-step toon), bolder ink outline, floating embers, soft light shafts.

- 11 Dec 2026: Ember Fist new fantasy arena: painted sky per fight (blossom dusk, jade mist, ember storm), floating islands, clouds, glowing rune floor, red gate with lanterns, drifting petals. Replaces the dungeon.

- 11 Dec 2026: Ember Fist fighters are now real anime VRM characters (pixiv three-vrm sample, free licence) driven by the KayKit fight animations retargeted at load. Hair and outfit tinted per fighter. Test: start a fight and watch punch, kick, block.

- 11 Dec 2026: Ember Fist fighters are four different CC0 VRoid anime characters with their own outfits (Vita, Sakurada Fumiriya, Sendagaya Shino, Darkness Shibu), textures shrunk to 1024 px.
- 11 Dec 2026: Ren now wears original cat-ear headphones (drawn in code), a blue-white take on the look she liked.
- 11 Dec 2026: Ember Fist sword hits now leave cyan swirl arcs, and the last arena is a stormy sky with ruined pillars and an arch (from her Gemini pictures). Test: play to fight 3.
- 11 Dec 2026: Ember Fist camera is closer and follows the fight; sword slash is a glowing ribbon arc; special hits flash a manga-style ink frame. Test: fight, press Fire with a full meter.
- 12 Dec 2026: Ember Fist arenas got a big sun glow, and the first two arenas got blossom trees framing the fight.
- 12 Dec 2026: Ember Fist arenas: painted floor tiles with grass and flowers, stone lanterns, low mist, fireflies, painted mountain backdrop; removed the floating cones, spikes and diamonds (she did not like them). Used the sky-background notes from MengTo/Skills 3d.
- 12 Dec 2026: floating islands are back as soft lumpy rock with grass, round trees and waterfalls (no cones); camera closer. A fight-stance pose edit was tried and removed (it bent the fighters backwards).
- 12 Dec 2026: anime fighters now use the pack Idle_Combat crouch as their standing pose (retargeted from Skeleton_Warrior.glb); sky colours deeper.
- 12 Dec 2026: removed the crouch idle (it looked wrong); fighters use the normal Idle again. Better animation source found: Quaternius Universal Animation Library 2 (CC0), but quaternius.com, opengameart.org and quaternius.itch.io are blocked here.
- 12 Dec 2026: anime fighters now move with Quaternius Universal Animation Library clips (CC0): guard stance, jab, hit, knockout, walk, dance win, spell shot. KayKit clips still used for kick, block. File assets/chars/UAL1.glb is 6.6 MB.
