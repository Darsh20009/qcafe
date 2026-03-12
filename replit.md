# QCAFE — Qirox System Demo

A premium café website with full QCAFE branding, dark theme, and animated splash screen.

## Project Structure

```
qcafe/
├── server.js          # Express backend — serves static files + REST API
├── package.json       # Node.js dependencies
├── public/
│   ├── index.html     # Full single-page site
│   ├── css/
│   │   └── style.css  # Complete dark-theme styles with QCAFE branding
│   └── js/
│       └── app.js     # Frontend JavaScript (splash, navbar, menu, animations)
└── .gitignore
```

## Stack

- **Runtime**: Node.js 20
- **Backend**: Express.js
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Fonts**: Orbitron (logo/headings) + Inter (body)
- **Port**: 5000

## Branding

- **Name**: QCAFE
- **Subtitle**: Qirox System Demo
- **Theme**: Dark premium (charcoal black + white + gold #c9a96e)
- **Font**: Orbitron — matches the original QCAFE logo exactly

## Features

- Animated **Splash Screen** with QCAFE logo + progress bar
- Fixed **Navbar** with QCAFE SVG logo, scroll-blur effect
- **Hero Banner** with animated circles, glow effects, and full-screen QCAFE logo
- **Marquee Banner Strip** with rolling text
- **Features Section** with numbered cards
- **Menu Section** with category tabs (All / Hot / Cold / Food)
- **Promo Banner** with QCAFE logo + loyalty offer
- **About Section** with animated coffee cup illustration
- **Contact Section** with form
- **Footer** with QCAFE logo in every section
- Scroll-triggered fade-in animations
- Fully responsive (mobile menu toggle)

## API Endpoints

- `GET /api/menu` — Returns all 12 menu items
- `GET /*` — Serves the frontend

## Deployment

Configured for autoscale: `node server.js`
