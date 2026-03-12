# QCafe

A modern cafe website built with Node.js and Express.

## Project Structure

```
qcafe/
├── server.js          # Express backend server
├── package.json       # Node.js dependencies
├── public/
│   ├── index.html     # Main HTML page (single-page site)
│   ├── css/
│   │   └── style.css  # All styles
│   └── js/
│       └── app.js     # Frontend JavaScript
└── .gitignore
```

## Stack

- **Runtime**: Node.js 20
- **Backend**: Express.js (serves static files + REST API)
- **Frontend**: Vanilla HTML/CSS/JavaScript (no framework)
- **Port**: 5000

## Running the App

The workflow "Start application" runs `node server.js` on port 5000.

## API Endpoints

- `GET /api/menu` — Returns all menu items (hot drinks, cold drinks, food)
- `GET /*` — Serves the static frontend

## Features

- Hero section with animated coffee cup
- Menu section with category filtering (All / Hot / Cold / Food)
- About section with café story and stats
- Contact section with address, hours, and contact form
- Responsive design for mobile and desktop

## Deployment

Configured for autoscale deployment with `node server.js`.
