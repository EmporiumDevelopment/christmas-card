# Christmas card

An interactive Christmas e-card, live at https://emporiumdevelopment.github.io/christmas-card/

Tap the envelope, swipe the card, Santa pulls it open, a letter writes itself, and nine surprises hide in the living room. Silent Night plays throughout.

## Personalising

Edit **`js/config.js`**: the name, the letter, the signature and the notes inside the three presents. Nothing else needs touching.

## Layout

```
index.html            markup only
css/
  base.css            colours, page layout, buttons, reduced-motion rules
  envelope.css        the envelope and its opening animation
  card.css            the card, its cover and the front scene's motion
  inside.css          the living room, the letter, notes and the "found them all" screen
  santa.css           Santa's sleigh and speech bubble
js/
  main.js             entry point: draws the scenes, then starts each part
  config.js           ← personalise here
  state.js            which stage the experience is at
  utils.js            small helpers ($, wait, tween, easing, clamp…)
  audio.js            sound effects (Web Audio)
  music.js            the Silent Night arrangement and the music button
  effects.js          the snow/confetti/firework canvas
  envelope.js         wax seal and the envelope-opening sequence
  card.js             card front, swipe to open, Santa pulling it open
  santa.js            sleigh positioning, flight paths, the rope
  letter.js           the handwritten letter and fountain pen
  surprises.js        the nine hidden surprises and gift notes
  scenes/
    front.js          the winter village painted on the front
    backdrop.js       the landscape behind everything
    room.js           the living room inside the card
```

All the scenery is SVG drawn in code, so there are no image files.

## Running it locally

The scripts are ES modules, so browsers won't load them from a double-clicked file. Serve the folder instead, for example:

```
npx serve .
```

Then open the address it prints. Pushing to `main` updates the live site within a minute or so.
