# Learning world

A mermaid-themed learning website for a 3-year-old. Every activity is played by tapping, and the prompts are spoken aloud.

## Run it

Open `index.html` in any modern browser. There is nothing to install or build. Keep all the folders next to it.

## Files

```
index.html            The page itself
activities/           One folder per activity, each with its own .js and .css
  mermaid/            Dress up the mermaid
  sea-friends/        Meet and find sea animals
  count/              Count one to five fish
  colors/             Pop the right color bubble
  shapes/             Match a shape to its outline
  letters/            Spell the child's name
  big-and-small/      Find the big or small one
  farm/               Meet and find farm animals
  music/              Xylophone
  birthday/           Candles on a cake
pictures/             The drawings: sea animals, farm animals, small items
css/                  Shared styles: base, home page, activity frame, grown-ups section
js/
  settings.js         The child's name and birthday
  data.js             Animals and sounds, colors, shapes, numbers
  core.js             Voice, sounds, hints, rewards, saving
  home.js             Title, birthday countdown, shells
  main.js             Starts the site and opens activities
```

## Change it

- Name or birthday: `js/settings.js`
- Animals, sounds or colors: `js/data.js`
- One activity: its folder in `activities/`

## Add an activity

1. Make a folder in `activities/` with a `.js` file that sets `G.myactivity = function () { ... }`. Use `activities/count/count.js` as a model.
2. Link its files in `index.html`, beside the other activities.
3. Add a button for it in the `doors` section of `index.html`, linking to `#myactivity`.

## Notes

- The voice comes from the device's own text-to-speech, so it sounds different on each device.
- The fonts load from Google Fonts. Without internet, a standard font is used instead.
- Shells, mermaid colors and settings are saved only in the browser.
