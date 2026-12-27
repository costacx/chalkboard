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
