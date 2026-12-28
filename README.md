# Villa Amara

A fictional courtyard villa you can explore in the browser. Built by Rachit Sharma for Nexlane Digital as a real estate visualization study.

![Villa Amara at night, viewed from the garden](docs/villa.jpg)

## Explore

Drag to orbit, scroll or pinch to zoom, and switch between the exterior, pool, living room and bedroom. Toggle the lighting to compare daylight with evening illumination. The circular arrow resets the current camera.

[View the mobile layout](docs/mobile.jpg)

## Run locally

Use Node.js 24 and a WebGL 2 browser. No account, API key or external model download is required.

~~~sh
git clone https://github.com/Rachit-Sharma08/nexlane-villa.git
cd nexlane-villa
npm ci
npm run dev
~~~

Open the local URL printed by Vite. Run npm run build to generate dist/ and npm run preview to check the production build.

## How it works

- Three.js builds both storeys, furnishings and landscaping from geometry in main.js. A seeded generator keeps the garden consistent across reloads.
- Static meshes are merged by material to reduce draw calls. The scene redraws when the camera, viewport or lighting changes.
- Vite bundles the app and locally served Manrope and Cormorant Garamond fonts from Fontsource.

## Scope

Version 0.1 is a stylised concept with four orbit cameras. Free walking, collision detection, a measured floor plan and photorealistic materials are future work. No customer data is collected by the app.
