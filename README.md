# Hydration Station — Node.js + Express App

This is a small Node.js and Express application (EJS templates) for a drinks shop called "Hydration Station". It demonstrates serving static files, routing, form handling and simple templating.

## What this project contains

- `index.js` — main Express app
- `routes/main.js` — route definitions and the `shopData` object (shop name, categories, and locations)
- `views/` — EJS templates for pages 
- `public/` — static files (CSS, images, etc.). The app serves files from here via Express static middleware.

## Features

- Home page listing product categories
- About page showing shop locations and managers
- Registration form — form POSTs to `/registered`
- Customer survey at `/survey` (collects first name, surname, email, age, a drink category choice, and student checkbox)
- Survey results page at `/survey-results` which displays the submitted answers

## How to run

These instructions assume you're on Windows (PowerShell).

1. Install dependencies (run once):

```powershell
npm install
```

2. Start the app:

- The project doesn't define an `npm start` script, so run with Node directly:

```powershell
node index.js
```

3. Open a browser and navigate to:

- Home: http://localhost:8000/
- About (locations): http://localhost:8000/about
- Register: http://localhost:8000/register
- Survey: http://localhost:8000/survey

## Survey details

The survey page collects:
- First name
- Surname
- Email
- Age (number input)
- Preferred drink category (radio buttons generated from the app's `productCategories` list)
- Student status (checkbox)

On submission the app renders the results page showing the supplied answers (no persistence).

## Static files / styles

Static assets (including `style.css`) are served from the `public` folder. When linking CSS in EJS templates, reference paths relative to the site root, e.g.:

```html
<link rel="stylesheet" href="/style.css">
```

## Troubleshooting

- If `node index.js` fails with a module error, run `npm install` to ensure dependencies are installed.
- If port `8000` is already in use, change the `port` value in `index.js`.

