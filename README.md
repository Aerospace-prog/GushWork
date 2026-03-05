# Mangalam HDPE Pipes - Premium Industrial Piping Solutions

A modern, high-performance landing page designed for Mangalam HDPE Pipes, showcasing industrial piping solutions and manufacturing processes. Built with a focus on pixel-perfect design, dynamic interactivity, and responsive layouts.

## Project Overview

This project is a comprehensive single-page application (SPA) built using vanilla web technologies. It features a complete overhaul of the product presentation, including advanced visual features like interactive product zooming, dynamic tabbed interfaces for manufacturing processes, and continuous scrolling testimonials.

## Technologies Used

- **HTML5:** Semantic and accessible document structure.
- **CSS3:** Custom design system using CSS variables (custom properties) for theming, typography, and layout. Features CSS grid, flexbox, and keyframe animations.
- **Vanilla JavaScript (ES6+):** Lightweight, dependency-free interactivity handling DOM manipulation, event listeners, and dynamic UI state.

## Key Features

The application is structured into several distinct, highly interactive sections:

1.  **Dynamic Hero Section:** Features an image carousel with thumbnail navigation, a custom zoom-on-hover lens effect for detailed product inspection, and dynamic sticky header integration.
2.  **Interactive Manufacturing Process:** A tabbed interface detailing the entire manufacturing pipeline, featuring dynamic content updates and image galleries per step.
3.  **Testimonials Marquee:** A continuous, infinite-scrolling horizontal marquee displaying client testimonials using CSS keyframe animations.
4.  **Versatile Applications Slider:** Horizontal scrolling cards with full-bleed image overlays highlighting various industry applications.
5.  **Technical Specifications Data:** A styled, dark-themed data table presenting complex engineering specifications clearly.
6.  **Interactive Modals:** Custom blur-backdrop modal dialogues for "Download Catalogue" and "Request Call Back" actions, complete with form validation schemas.
7.  **Responsive Design:** Fully fluid layouts adapting to mobile, tablet, and desktop viewports, including a custom mobile hamburger navigation system.

## Project Structure

```text
.
├── index.html       # Main HTML document containing all structural markup
├── styles.css       # Global stylesheet containing design tokens and component styles
├── script.js        # Core JavaScript handling all interactivity and DOM events
└── assets/          # Directory containing static assets
    ├── images/      # Product images, logos, and UI graphics
    └── icons/       # SVG icons used throughout the UI
```

## Getting Started

### Prerequisites

You need a static file server to run the project locally to avoid CORS issues with local file loading (though the current implementation works via direct file opening as well). Node.js is recommended.

### Installation & Execution

1.  Clone the repository or download the project files.
2.  Navigate to the project root directory.
3.  Serve the directory using a tool like `serve`:

```bash
npx serve -p 3000
```

4.  Open your browser and navigate to `http://localhost:3000`.

## Design System Architecture

The project utilizes a custom CSS architecture based on design tokens defined in `:root`. This approach ensures consistency and easy maintenance:

- **Color Palette:** Predictable naming convention (`--clr-navy`, `--clr-blue-accent`, `--clr-off-white`).
- **Typography:** Fluid typographic scale based on rem units for accessibility.
- **Spacing System:** Consistent spacing variables (`--sp-1` to `--sp-16`) based on a 4px grid.
- **Component Classes:** BEM-inspired naming convention for modular component styles (e.g., `.mfg-card`, `.feature-card__icon`).

## JavaScript Functionality

The `script.js` file handles all client-side logic without heavy frameworks:

- `handleScroll()`: Manages the visibility of the sticky header and navbar shadow based on scroll position using `requestAnimationFrame` for performance.
- `setCarouselImage()`: Manages the state of the main product image and active thumbnail.
- `handleZoom()`: Calculates mouse coordinates relative to the image container to position the zoom lens and adjust the background position of the high-resolution preview.
- **Event Delegation:** Used extensively for tabs, accordion items, and thumbnails to minimize event listeners and improve performance.

## License

Copyright © 2026 Meera Industries Limited. All Rights Reserved.
