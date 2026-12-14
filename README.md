# Jack Hoang’s portfolio

**[jackhoang.app](https://jackhoang.app)**

Four projects, told through Vietnamese folk prints.

![The opening screen: a mice wedding procession marching past a sleeping cat](docs/home.webp)

Each project hangs as a tall panel. Open one and its print is pressed one ink at a time, then the sheet turns over to show the real app. You can lift each ink off the print, too.

| The print | The app |
| --- | --- |
| ![Scooch shown as a folk print of people catching coconuts](docs/print.webp) | ![The same panel turned over to Scooch's screens](docs/app.webp) |

## The projects

- [Scooch](https://github.com/jackhoang99/scooch): find a table with an empty stool, and ask for it
- [Soulbond](https://github.com/jackhoang99/SoulBond): a pixel-art game for two
- [Watch Party](https://github.com/jackhoang99/watchparty): everyone sees the same frame
- [Same Scene](https://github.com/jackhoang99/same-scene): a chat beside any video, without spoilers

## Run it

```bash
npm install
npm run dev
```

Built with React, TypeScript, Vite and [Motion](https://motion.dev). Projects live in `src/projects.ts`, and each print's ink layers are in `public/art`. Netlify builds and publishes every push to `main`.

## The prints

The artwork is from Vietnamese folk prints, separated into ink layers for this site. *Hứng dừa* is from the [University of Texas at Arlington's Fine Art Collections](https://hub.catalogit.app/uta-fine-art-collections/folder/entry/cf43ea40-e5fb-11ed-be0b-1b7868f3bc8d). The rest are from Wikimedia Commons, with links and licences in the site's footer.
