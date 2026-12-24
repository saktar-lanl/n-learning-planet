# Learning world

A mermaid-themed learning website for a 3-year-old. Every activity is played by tapping, and the prompts are spoken aloud.

## Run it

Open `index.html` in any modern browser. There is nothing to install or build. Keep all the files together in the same place.

## Files

All files sit together, with no folders. The start of each name shows what it is for.

| File | What it does |
| --- | --- |
| `index.html` | The page itself |
| `settings.js` | The child's name and birthday |
| `activity-mermaid` | Dress up the mermaid |
| `activity-sea-friends` | Meet and find sea animals |
| `activity-count` | Count one to five fish |
| `activity-colors` | Pop the right color bubble |
| `activity-shapes` | Match a shape to its outline |
| `activity-alphabet` | A to Z with pictures and words |
| `activity-find-letters` | Find the letter that is called |
| `activity-trace`, `trace-paths.js` | Trace letters, numbers and shapes |
| `activity-paint` | Finger painting |
| `activity-fruit` | Meet and find fruit |
| `activity-feelings` | Meet and find feelings |
| `activity-babies`, `pictures-babies.js` | Look after a baby or a stuffie |
| `activity-body` | Touch the nose, hands, feet and more |
| `activity-matching` | Find two the same |
| `activity-shadows` | Match an animal to its shadow |
| `activity-whats-next` | Finish the pattern |
| `activity-big-and-small` | Find the big or small one |
| `activity-farm` | Meet and find farm animals |
| `activity-music` | Xylophone |
| `activity-birthday` | Candles on a cake |
| `pictures-sea.js`, `pictures-farm.js`, `pictures-items.js`, `pictures-words.js`, `pictures-people.js` | The drawings |
| `data.js` | Animals and sounds, colors, shapes, numbers |
| `core.js` | Voice, sounds, hints, rewards, saving |
| `home.js`, `home.css` | The home page |
| `main.js` | Starts the site and opens activities |
| `base.css`, `player.css`, `grownups.css` | Shared styles |

Each activity has two files: `.js` for how it works and `.css` for how it looks.

## Change it

- Name or birthday: `settings.js`
- Animals, sounds or colors: `data.js`
- One activity: its `activity-` files

To change the name on one device only, open the site with `#name` at the end of the address.

## Add an activity

1. Make `activity-myactivity.js` with `G.myactivity = function () { ... }` in it. Use `activity-count.js` as a model.
2. Link it in `index.html`, beside the other activities.
3. Add a button for it in the right group of buttons in `index.html`, linking to `#myactivity`.

## Notes

- The voice comes from the device's own text-to-speech, so it sounds different on each device.
- The fonts load from Google Fonts. Without internet, a standard font is used instead.
- Shells, mermaid colors and settings are saved only in the browser.
