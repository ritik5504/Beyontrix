# Jaipur in 48 Hours

A one-page weekend travel guide to Jaipur, Rajasthan, built for first-time visitors.

## Features

- **Animated Hero Slideshow:** Auto-playing crossfade + subtle zoom across 4 Jaipur landmarks with a terracotta gradient overlay.
- **Full 2-Day Highlights:** Alternating desktop cards for Amber Fort (Day 1 Morning), Hawa Mahal & the Old City (Day 1 Afternoon), City Palace & Jantar Mantar (Day 2 Morning), and Nahargarh Sunset (Day 2 Evening).
- **Interactive 48-Hour Itinerary:** Accessible Day 1 / Day 2 tab switcher with a timed schedule.
- **Weekend Essentials & Practical Tip:** Quick-reference cards for best season, getting around, must-try food, and an early-morning Amber Fort tip.
- **Motion & Accessibility:** Scroll progress bar, `IntersectionObserver` fade-up reveals, staggered card animations, `prefers-reduced-motion` support, semantic HTML, and visible focus outlines.

## Tech Stack

- Plain HTML5, CSS3 (custom properties, CSS Grid, Flexbox), and vanilla JavaScript
- Google Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) (headings) and [Inter](https://fonts.google.com/specimen/Inter) (body)

## Folder Structure

```text
index.html
css/
  style.css
js/
  main.js
assets/
  img/
    hero.jpg
    amber-fort.jpg
    hawa-mahal.jpg
    nahargarh-sunset.jpg
.gitignore
README.md
```

## How to Run Locally

Open `index.html` directly in your browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment

- **GitHub Pages:** Enable Pages in repository **Settings → Pages** and select the `main` branch (`/ (root)`).
- **Netlify:** Drag and drop the project folder onto [Netlify Drop](https://app.netlify.com/drop) or connect the GitHub repository with no build command required.

## Credits

- **Fonts:** Fraunces & Inter via Google Fonts
- **Photos:** Jakub Hałun via Wikimedia Commons (CC BY-SA)
