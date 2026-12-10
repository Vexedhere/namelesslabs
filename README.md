# Nameless Labs — Interactive Learning Lab

A free, no-signup educational playground built for classroom demonstrations. Explore interactive 3D models, animations and guided experiments.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## What's included
- React + Vite interface
- Three.js interactive 3D scenes (drag to rotate, zoom, play/pause, reset)
- Biology, physics, chemistry, mathematics, astronomy, geography, computing, environment and engineering explorations
- Guided learning notes and step-by-step prompts
- Discovery progress stored in the current page session
- Responsive classroom-friendly layout and light/dark theme
- No accounts, backend, paid APIs or API keys required

## Model library
The first release uses procedural Three.js geometry so the core experiences work without external model downloads or licensing dependencies. These are simplified educational visualizations, not medical-grade or engineering-grade models. Add reviewed GLB/GLTF assets and deeper simulations as the library grows.

## Deployment
This is a standard Vite app. On Vercel select **Vite** as the framework preset, use `npm run build` and output directory `dist`.