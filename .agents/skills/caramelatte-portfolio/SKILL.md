---
name: caramelatte-portfolio
description: Design reference and asset extraction workflow for Mela's (caramelatte) portfolio website using the pinned Figma exports in Google Drive.
---
# Caramelatte Portfolio Design & Asset Workflow

## Pinned Google Drive Design Exports

All portfolio screens and full-resolution artwork assets are exported from Figma (`7857 x 4524` canvas) and pinned in Google Drive:

- **PDF (recommended for asset & text extraction)**: `caramelatte portfolio pro max.pdf` (`20.8 MB`, Drive ID `1DlpPeCx_FPIUI6SoScRKIH0Tm3t6PCqh`)
  - Contains 198 embedded image/alpha-mask (`smask`) streams at original high resolution plus selectable text.
- **PNG (visual layout reference)**: `caramelatte portfolio pro max.png` (`14.0 MB`, `7857 x 4524 RGBA`, Drive ID `1IKAkyRdngn91gb0Eo1-0ubuAPzAyyPjY`)
- **SVG (full vector/layer export)**: `caramelatte portfolio pro max.svg` (`207.7 MB`, Drive ID `1OA3y2G5RWXL3tnKi9tw_oze167ZGXY7d`)

## Portfolio Screens Overview

1. **Home / Hero**: *"Gracing you with Sweetness!"* with About Me, Works, and Contact buttons and character illustration.
2. **About Me**: *"Hi! I'm Mela!"* (caramelatte, artist and designer from the Philippines), bio copy, portrait photo, BACK button.
3. **Gallery Hub**: *"Welcome to my Gallery!"* with 4 illustrated category buttons: Fan Works, Originals, Designs, Video Edits.
4. **Fan Works Gallery**: 3-column grid (18 pieces) with title, fandom, and software caption.
5. **Originals Gallery**: 3-column grid (9 pieces) with title, category, and software caption.
6. **Video Editing & Animations**: Intro copy and 4 horizontal video cards with thumbnails, duration badges, quoted titles, metadata, and descriptions.
7. **Contact**: *"IF YOU WANT TO: COLLABORATE, COMMISSION ME, OR TO SIMPLY FOLLOW MY WORKS, LET'S CONNECT!"* with Instagram and Facebook cards.

## Extracting & Optimizing Assets

```bash
# Download the PDF and PNG references on demand
gdrive readonly download 1DlpPeCx_FPIUI6SoScRKIH0Tm3t6PCqh --out /tmp/caramelatte_portfolio.pdf
gdrive readonly download 1IKAkyRdngn91gb0Eo1-0ubuAPzAyyPjY --out /tmp/caramelatte_portfolio.png

# Inspect text and embedded image streams
pdftotext /tmp/caramelatte_portfolio.pdf /tmp/caramelatte_text.txt
pdfimages -list /tmp/caramelatte_portfolio.pdf

# Extract full-resolution embedded images as PNG
mkdir -p /tmp/extracted-assets
pdfimages -png /tmp/caramelatte_portfolio.pdf /tmp/extracted-assets/asset

# Convert extracted artwork to optimized WebP for the web
cwebp -q 85 /tmp/extracted-assets/asset-000.png -o /tmp/extracted-assets/asset-000.webp
```

## Installed Toolchain

- **Node.js / JS**: `node` (v22), `npm`, `pnpm`, `yarn`, `bun`
- **Design & Asset Tools**: `poppler-utils` (`pdfinfo`, `pdftotext`, `pdfimages`, `pdftoppm`), `webp` (`cwebp`, `dwebp`), `imagemagick` (`convert`, `identify`), `librsvg2-bin` (`rsvg-convert`), Python 3 (`Pillow`)
- **Browser / Verification**: `google-chrome`, `playwright`
