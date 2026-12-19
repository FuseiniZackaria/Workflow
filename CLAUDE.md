# Project preferences

## Websites are always 3D

Whenever the user asks for a website (landing page, portfolio, product page, app front end, etc.), build it as a 3D website by default:

- Use Three.js (or React Three Fiber if the project uses React) with WebGL for an interactive 3D scene as the core of the experience.
- Include 3D elements such as models, camera movement, lighting, and scroll- or cursor-driven interaction.
- Keep it performant: compress models and textures, cap pixel ratio, and pause rendering when the tab is hidden.
- Provide a lightweight fallback (static content and image) for devices without WebGL and for `prefers-reduced-motion`, and keep real content in HTML so it stays accessible and indexable.
- Only build a flat 2D site if the user explicitly asks for it in that request.
