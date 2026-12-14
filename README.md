# Rehan Shaikh — Developer Portfolio

A responsive personal portfolio built with React and Vite. It presents software development experience, logistics-domain knowledge, selected professional contributions, independent learning projects and current technical interests.

## Technology
- React 18 + Vite 6
- Lucide React icons
- Custom responsive CSS (no Bootstrap dependency)
- Cinematic first-visit intro with skip control and reduced-motion support
- Dark / light theme toggle
- Mobile navigation and project filters
- Expandable professional and independent project case studies
- About portrait slot with a graceful monogram fallback; add the final portrait at `public/images/rehan-portrait.jpg`
- Vercel-ready static build

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deploy to Vercel
1. Import this repository into Vercel.
2. Select the Vite framework preset.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy.

## Personal details to complete
Before publishing, add your confirmed email and LinkedIn profile URL in `src/App.jsx`. The GitHub profile link is already set. Add the final optimized portrait at `public/images/rehan-portrait.jpg` to replace the monogram fallback.

Professional project descriptions are intentionally high-level and omit confidential company and client information. No personal portrait is repeated throughout the site; the hero illustration is built with CSS and code-themed UI elements.
