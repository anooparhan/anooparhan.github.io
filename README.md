# Anoop R A Portfolio

This React and Vite portfolio features interactive case studies for CareerLama and the Lead Management CRM, along with experience, production operations, skills, education, and contact details.

Run `npm install` and `npm run dev` from this directory to develop locally. Run `npm run lint` to check the code and `npm run build` to create a static site in `dist/`.

Edit the profile, work history, production operations, skills, education, and case studies in `src/portfolio.js`. When updating the portfolio, print the page to an A4 PDF with browser headers and footers disabled and replace `public/Anoop-R-A-Portfolio.pdf` to refresh the downloadable copy.

## GitHub Pages

The `anooparhan.github.io` repository uses GitHub Actions as its Pages source. The workflow in `.github/workflows/pages.yml` checks and builds the React app and publishes `dist/` after each push to `main`. You can also start it from the Actions tab.

The custom domain `anoopasokan.in` is configured in the repository’s Pages settings once its registration and DNS are active. The default `anooparhan.github.io` address and the custom domain both serve the app from the domain root.

## Hero artwork

`src/assets/violet-loop.webp` was created with the built-in image generation tool using this prompt.

> Create a square hero artwork for a refined dark frontend developer portfolio. Render a single continuous sculptural violet ribbon with a folded, twisted, flowing infinity-like form, rising diagonally from lower left to upper right. The wide ribbon is iridescent violet anodized metal and translucent glass, with fine parallel ridges that catch cool lavender light. Bold silhouette with an open center, asymmetric elegant folds, premium 3D product photography and controlled specular highlights like polished chrome. Center it with breathing room all around, maximum 78 percent of the frame. Deep near-black violet backdrop (#100d16) at every edge so it can blend into a web page, subtle purple glow immediately behind the object. Palette of lilac, ultraviolet, inky aubergine with restrained white highlights. No objects other than the sculpture, no text, no symbols, no labels, no branding, no watermark.
