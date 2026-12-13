# Textured 3D Scene with three.js

An interactive, animated 3D scene built with [three.js](https://threejs.org/). Made for **CS 4280 – Computer Graphics** at Weber State University (Spring 2024).

## What it does

- A room with a textured floor and stone walls, and a textured basketball sphere as the centerpiece.
- Image textures with bump and normal maps (for example the wooden crate) on physically based materials (`MeshStandardMaterial`).
- Procedurally generated textures in `textures.js` (sinusoidal, checkerboard and custom patterns).
- A lighting setup that combines ambient, directional, point and spot lights.
- An animation loop plus a [dat.GUI](https://github.com/dataarts/dat.gui) control panel.

## Tech

JavaScript (ES modules), three.js r120, WebGL, dat.GUI, webpack 4

## Run it

The build tooling dates from 2020 (webpack 4, node-sass 4), so an older Node.js release (12 to 14) works best.

```bash
npm install
npm start
```

Then open the local address that webpack-dev-server prints.

## Layout

- `src/javascripts/main.js`: scene, materials, lights and animation
- `src/javascripts/textures.js`: procedural texture generators
- `src/images/`: texture images

## Credits

Built on the course's webpack starter project (MIT license, see `LICENSE`). Some texture images were supplied with the course materials.
