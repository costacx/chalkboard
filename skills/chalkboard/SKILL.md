---
name: chalkboard
description: >-
  Builds chalkboard animations, videos and lettering in code: chalk lines with real grain, coloured chalk, drawings and
  words that are written stroke by stroke with the chalk in view, dust, and a duster that leaves smears, exported as
  MP4 (vertical 9:16 or any size). Use when something should look like chalk on a blackboard, a lesson, a cafe menu
  board or an explainer drawn by hand, or when the user asks for pizarra or tiza. Not for whiteboard markers, charcoal
  on paper, or slides with a chalk font.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Chalkboard

Chalk is **light on dark, quick and never perfect**. Somebody is there, writing, and what they write can disappear. `assets/chalk.js` has the board and the tools, `assets/stage.js` the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Lines, not stains.** Draw with the outline, and rub colour only in one or two places.
2. **White does the work.** Colour is for what matters: one idea, one colour.
3. **Everything is drawn in front of us,** in the order in which a person would draw it.
4. **The chalk is on the point of the line.** If the line grows alone, it is not a board.
5. **Leave board.** Half of it empty is a good board.
6. **Nothing goes away clean.** Use `erase`, and leave the ghost.
7. **Simple figures,** as those of a good teacher: circles, sticks, arrows.

## Steps

1. **Write the lesson in one sentence,** and divide it in three drawings.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the drawings, the words and the signature.
3. **Make each drawing a list of paths** in the order of the hand, with `k` for how much is done.
4. **Put the `stick`** where `tip` or `word` say.
5. **Clean** with `erase` before you use the same place again.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/menu.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **A stroke takes between 0.1 and 0.5 seconds.** Faster than in life, but one after another.
- **Finished drawings tremble** a little by themselves: the engine does it.
- **To bring a drawing to life,** give it eyes, wait, and move one part.
- **The duster is fast** and goes in zigzag, with dust below.
- **Small taps** for letters, dots and stars.

## Before rendering

- [ ] Every line grows with the chalk on its point.
- [ ] Words are at least 70 tall.
- [ ] There are no more than four colours at the same time, except in a signature.
- [ ] The place that was rubbed out keeps a ghost.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Fill large areas of colour. It becomes wax crayon.
- Put prices, dates or facts that the user has not given.
- Write long texts. A board has titles, lists and sums.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
