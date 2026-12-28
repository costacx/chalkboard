# Chalkboard

**A chalkboard animation skill for AI agents.** Lines that break on the grain of the board, coloured chalk rubbed on its side, dust that falls, and a duster that never cleans everything. Drawings are born under the chalk, live a little, and get rubbed out. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A piece of chalk draws a robot on a green board. The robot writes, a duster comes to rub it out, and it escapes in a rocket that it draws"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A piece of chalk draws a robot on a green board. The robot opens its eyes, writes a sum with a heart as its result, and draws a sun and some flowers. In the second row a duster comes and rubs them out. The robot draws a rocket as fast as it can, jumps in and flies away. The duster cleans the board, and the signature is written with all the colours.

## Install

```bash
npx skills add costacx/chalkboard
```

Or copy `skills/chalkboard/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the chalkboard skill. Vertical 5-second video on a black board: a duster cleans yesterday's notes, and a hand writes "today's menu": tomato soup, fresh pasta and carrot cake, each with its small drawing. No prices.

> Use the chalkboard skill. Explain the water cycle on a green board in 15 seconds: sun, sea, vapour, cloud, rain and river. Each word is written when its drawing appears, and arrows join them.

More prompts, and a step-by-step guide, in the [mini manual](skills/chalkboard/MANUAL.md).

## What it does

- **Chalk with grain:** lines that break where the board has a hole, and are never the same twice.
- **Colour rubbed** inside a shape with the side of the chalk.
- **Drawing and writing** that are born stroke by stroke, with the chalk on the point.
- **A duster** that leaves smears, and a ghost of what was there.
- **Dust** that falls.
- **Drawings that live,** with a small tremble, as in films drawn by hand.
- **Green, black or blue boards,** with or without a wooden frame.
- **MP4 export** in any size, with chalk, taps, a duster and somebody who whistles.

## Frames

| | | |
|---|---|---|
| ![The robot writes one plus one equals a heart](media/frame-1.jpg) | ![It escapes in the rocket that it has drawn](media/frame-2.jpg) | ![The signature in seven colours](media/frame-3.jpg) |

## A second example

![Five frames of a black board where a menu is written](media/example-2.jpg)

The menu of the day on a black board: a duster cleans it, and a hand writes three dishes with their drawings. The scene is in [`examples/menu.js`](skills/chalkboard/examples/menu.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/chalkboard/scripts/requirements.txt
python3 skills/chalkboard/scripts/capture.py skills/chalkboard/assets sheet   # contact sheet
python3 skills/chalkboard/scripts/capture.py skills/chalkboard/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/chalkboard/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
