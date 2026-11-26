# Ambient sounds

Place seamlessly **loopable** `.mp3` files here (royalty-free / properly licensed):

| File           | Tier    |
| -------------- | ------- |
| `rain.mp3`     | Free    |
| `fireplace.mp3`| Free    |
| `wind.mp3`     | Free    |
| `cafe.mp3`     | Premium |
| `ocean.mp3`    | Premium |

Metro resolves these via `require` in `src/modules/sound-mixer/constants/sounds.ts`, so all five must exist before bundling the app. Recommended: 1–3 min loops, 128 kbps, with matching start/end for gapless looping.
