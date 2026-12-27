# Mini manual

## 1. Write your first board

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/menu.js`:

```js
import { run, ease, ramp, pop, sway } from './stage.js';
import { line, rub, word, tip, at, dust, stick, erase, duster, WHITE, YELLOW, PINK, GREEN, ORANGE, BLUE } from './chalk.js';

// 1. small drawings, round (0, 0). Each one has a list of lines: [path, colour, width]
const SOUP = [['M-54 -10H54Q50 42 14 46H-14Q-50 42 -54 -10Z', WHITE, 6], ['M-24 -26Q-34 -42 -22 -54T-24 -78M4 -26Q-6 -42 6 -54T4 -78M30 -26Q20 -42 32 -54T30 -78', BLUE, 5]];
const PASTA = [['M-60 34Q0 52 60 34', WHITE, 6], ['M-44 30Q-50 -10 -10 -14Q34 -20 44 30M-30 28Q-30 4 -4 2Q22 0 28 28M-14 26Q-10 14 2 14Q14 16 14 28', YELLOW, 6], ['M-10 -18Q-26 -34 -8 -40Q12 -44 10 -22Q4 -12 -10 -18Z', PINK, 6]];
const CAKE = [['M-54 40V2L34 -26Q56 -12 54 6V40Z', PINK, 6], ['M-54 2H54M-54 20H54', WHITE, 5], ['M20 -28Q14 -44 28 -44Q40 -42 32 -28', ORANGE, 6]];
const draw1 = (icon, k) => icon.forEach(([d, c, w], i) => line(d, c, w, { k: k * icon.length - i }));

// 2. the menu: [second, words, drawing, height]
const MENU = [[1.2, 'tomato soup', SOUP, 520], [2.0, 'fresh pasta', PASTA, 700], [2.8, 'carrot cake', CAKE, 880]];
const FRAME = 'M80 330Q220 316 360 332T640 326M84 1010Q240 996 380 1012T636 1006', SWEEP = 'M-80 160Q360 60 800 230Q360 300 -60 420Q360 520 800 640Q300 760 -60 860Q360 980 820 1090';

// 3. the story: a dirty board, one pass of the duster, and the hand that writes
function draw(t) {
  if (t < 0.9) { word('yesterday', 360, 560, 150, WHITE); word('closed', 360, 740, 150, WHITE); const k = ramp(t, 0.1, 0.75); erase(SWEEP, 260, k); const [x, y] = tip(SWEEP, k); duster(x, y, { s: 1.3 }); dust(x, y + 50, (t * 3) % 1); return; }
  word('yesterday', 360, 560, 150, WHITE); word('closed', 360, 740, 150, WHITE); erase(SWEEP, 300, 1, { left: 0.05, smear: 0.8 });
  let hand = null, color = YELLOW; const say = (s, x, y, size, c, start, dur, o) => { const k = ramp(t, start, dur), p = word(s, x, y, size, c, { k, ...o }); if (k > 0 && k < 1) { hand = p; color = c; } };
  say("today's menu", 360, 260, 138, YELLOW, 0.9, 0.3, { fat: 0.05 }); line(FRAME, WHITE, 6, { k: ramp(t, 1.05, 0.2) });
  for (const [s, words, icon, y] of MENU) { say(words, 250, y, 96, WHITE, s, 0.45, { align: 'left' }); const k = ramp(t, s + 0.4, 0.35); at(150, y - 26, () => draw1(icon, k), { s: 1.1, r: 0.04 * sway(t, 1.6, y / 300) }); }
  say('see you at one!', 360, 1130, 92, GREEN, 3.8, 0.5);
  if (hand) stick(hand[0], hand[1], color);
}
run({ draw, dur: 5.2, board: { color: '#24272b' }, sounds: [[0.1, 'duster', 0.9, 0.75], [0.9, 'chalk', 0.6, 0.35], ...MENU.flatMap(([s]) => [[s, 'chalk', 0.6, 0.45], [s + 0.45, 'chalk', 0.5, 0.3]]), [3.8, 'chalk', 0.6, 0.5], ...[72, 74, 76, 79, 76, 74, 72, 69, 72, 76, 79, 84].map((n, i) => [1 + i * 0.28, 'whistle', 0.6, n]), [4.4, 'bell', 0.5]] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.5 1.8 2.6 3.4 4.8`. Render it: `python3 scripts/capture.py FOLDER video`.

The picture is always 720 wide and 1280 tall, with (0, 0) at the top left. Lines are SVG paths, such as `'M10 10H200V90'`. Angles are in radians.

## 2. The tools

| Tool | What it does |
|---|---|
| `line(d, color, width, {k, shake, a})` | a line of chalk. `k`: how much is drawn. `shake`: how nervous the hand is |
| `rub(d, color, {a, gap, angle, k})` | colour rubbed inside a closed shape |
| `word(text, x, y, size, color, {k, align, fat})` | handwriting. It tells you where the chalk is |
| `tip(d, k)` | the point of a line where the chalk must be |
| `stick(x, y, color, {r, s})` | the piece of chalk, with its point at (x, y) |
| `erase(d, width, k, {left, smear})` | the duster passes along a line. `left`: how much of the drawing stays |
| `duster(x, y, {r, s})` | the duster itself. Put it at `tip(d, k)` |
| `dust(x, y, k)` | powder that falls. `k`: its life, 0 to 1 |
| `behind(d)` | hides what is behind a shape |
| `at(x, y, () => { … }, {r, s, sx, sy})` | everything inside goes around (x, y), turned and sized |

**Colours:** `WHITE` `YELLOW` `PINK` `BLUE` `GREEN` `ORANGE` `RED`

**The board:** `run({ draw, dur, sounds, board: { color: '#24272b', frame: false } })`. Green `#23483c`, black `#24272b`, blue `#1f3a5c`

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. One stroke after another

```js
const STROKES = [['M0 0V-120', WHITE, 6], ['M0 -120Q-60 -160 -40 -200', GREEN, 6], ['M0 -120Q60 -160 40 -200', GREEN, 6]];
const k = ramp(t, 1, 0.9) * STROKES.length;
STROKES.forEach(([d, color, w], i) => line(d, color, w, { k: k - i }));
const now = Math.floor(k); if (k > 0 && now < STROKES.length) stick(...tip(STROKES[now][0], k - now), STROKES[now][1]);
```

The same line gets a number under 0 when its turn has not come, and over 1 when it is finished. You do not need anything else.

## 4. An order that explains

1. The title, small, at the top.
2. The hero of the lesson in the middle, in white.
3. What acts on it, in one colour, with an arrow.
4. The result, in another colour.
5. Circle the word that they must remember.

## 5. The sounds

Each sound is `[second, type, volume, more]`: `chalk`, `duster` and `rocket` with their seconds, `tap` for dots and letters, `whistle` and `pluck` with their note, `bell`, `pop`, `thud`, `whoosh`. Give each stroke its `chalk` with the same length. Note 72 is a C.

## Prompts to copy

**A restaurant**
> Use the chalkboard skill. Vertical 5-second video on a black board: a duster cleans yesterday's notes, and a hand writes "today's menu": tomato soup, fresh pasta and carrot cake, each with its small drawing. No prices.

**A teacher**
> Use the chalkboard skill. Explain the water cycle on a green board in 15 seconds: sun, sea, vapour, cloud, rain and river. Each word is written when its drawing appears, and arrows join them.

**A coach**
> Use the chalkboard skill. A football board: circles and crosses, and the arrows of one play that move step by step. At the end the ball goes in and somebody writes "GOAL".

**A nursery**
> Use the chalkboard skill. Letters A, B and C become an apple, a bear and a car. The duster turns each one into the next. End with our name in colours.

**A still**
> Use the chalkboard skill. One vertical board for a book fair: a pile of books that is a city, with lights in its windows, and "BOOK FAIR" above.

To correct a result, name the piece and the change: "draw the cloud before the rain", "less colour", "write slower", "leave more of the old drawing".

## If it does not look right

| You see | Do this |
|---|---|
| It looks like a white font on green|Smaller `fat`, and write it with `k` and the `stick` |
| Lines are too clean|They are too wide. Chalk is between 4 and 9 |
| The chalk is far from the line|Give the same path and the same `k` to `line` and to `tip`. Inside an `at`, add its place |
| Everything trembles too much|`shake: 0.4` |
| The old drawing is seen too much|`left: 0.04`, or two passes of `erase` |
| A shape is seen through another|`behind(d)` before you draw the one in front |
