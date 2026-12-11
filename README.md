**Play it live: https://hubarahman2001-lab.github.io/game-samples/** (works once GitHub Pages is switched on for this repo)

# Game Samples

Six games in plain HTML, CSS and JavaScript. No build step, no accounts, no ads. Open `index.html` or serve the folder.

| Game | What you do |
|---|---|
| Ember Fist | Fighting game: beat three rivals in best-of-three bouts. Punch, kick, block, build the ember bar and throw a fireball. Touch buttons or keyboard. |
| Hollow Lantern | Action adventure: explore the vale, fight slimes, bats and skeletons, find three shards, open the temple and beat the Hollow Warden. Touch stick or keyboard. |
| Paper Tower | Tap to drop sliding slabs and stack them. Perfect drops keep the tower wide. |
| Orbit Catch | Orbit a planet, tap to fly off straight, land inside the next planet's ring. |
| Lantern Memory | Watch the lanterns light up in order, then repeat the pattern. |
| Jelly Drop | Drop jellies; two of the same colour merge into a bigger one. Stay under the line. |

Best scores are saved in the browser on your own device only. Nothing is sent anywhere.

## Design resources used (11 Dec 2026)
- Fonts, all SIL Open Font License (licence files in `fonts/`): Fraunces, Instrument Serif, Nunito, Bungee, Cinzel.
- Game-feel rules, opened and followed for the 11 Dec 2026 motion rework: gamedev-skills `game-feel` (Apache-2.0: trauma shake, hit-stop, tiered feedback) and `emilkowalski/skills` STANDARDS.md (MIT: ease-out entrances, no scale(0), springs). Both are advice only; the code in `shared/juice.js` is written here.
- three.js r170 (MIT, `vendor/three/LICENSE`) for the 3D games, with its bloom and rounded-box add-ons. KayKit Adventurers, Skeletons and Dungeon Remastered (CC0, notices in `assets/chars/` and `assets/props/`) for the Ember Fist characters and dungeon. Guidance from MengTo/Skills (MIT, mobile three.js games) and threejs-game-skills graphics builder (MIT, instancing and RoomEnvironment lighting) was read and applied; no code was copied. jakubkrehel/skills (MIT) motion rules were read for Pomo's reduced-motion handling. Everything else (drawing, physics, sound) is written in this repo. Also read for motion rules: taste-skill (MIT) and ui-ux-pro-max-skill motion data (MIT). Anime fighters use VRoid Studio CC0 sample models (via madjin/vrm-samples) and three-vrm (MIT). Fighter animations: Quaternius Universal Animation Library (CC0).

## Copyright
© 2026 Huba Rahman. All rights reserved. Do not copy, reuse or sell.
