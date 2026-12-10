# Pradyumna — Interactive Portfolio v2

A responsive personal portfolio with three visual themes: Minimal Studio, Liquid Glass, and Neo Arcade.

## Features

- Theme picker with remembered selection
- Responsive navigation and accessible keyboard controls
- Custom animated cursor on fine-pointer devices
- Magnetic buttons and hover tilt effects
- Dynamic skill filtering
- Scroll reveals and reduced-motion support
- Integrated portrait photograph (assets/profile.jpg) with animated glass frame

## Getting started

1. Your portrait is already included at `assets/profile.jpg`. **Important:** publishing this repository makes the photograph publicly accessible; remove or replace it before pushing if you do not want that.
2. Open `index.html` in a browser, or run `python -m http.server 5500` in this folder and visit http://localhost:5500.
3. Edit your skills in `script.js` and your biography and project information in `index.html`.

This project uses plain HTML, CSS, and JavaScript. Google Fonts requires an internet connection; system font fallbacks work offline.

## Accessibility

Keyboard focus styles, skip link, semantic sections, mobile menu ARIA state, reduced-motion support, and cursor effects limited to mouse-like pointers.

## Next steps

Add verified projects and real contact details when ready. No backend, tracking, or contact form is included.


## Portrait interaction

The photograph is stored at `assets/profile.jpg`. Drag the liquid-glass droplets around the portrait; tap/click or press Enter to pop them. Use Reset droplets to start over. No additional libraries are needed.
