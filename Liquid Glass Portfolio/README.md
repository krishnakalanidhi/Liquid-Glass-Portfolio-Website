# Krishna Kalanidhi — Liquid Glass Portfolio

Your single-file site, split into an editable project structure.

## Structure
```
index.html
assets/
├── css/styles.css   → all design tokens & styling (was the inline <style> block)
└── js/main.js       → nav indicator, scroll reveal, skill bars, cursor sheen (was the inline <script> block)
```

## Notes
- Content, classes, and behavior are unchanged from your original file — only the CSS and JS were extracted into their own files and linked with `<link rel="stylesheet">` / `<script src="...">`.
- The resume button links to `assets/A Krishna Kalanidhi Resume.pdf` — add your PDF into `assets/` with that exact name for the link to work, or update the `href` in `index.html`.
- No other images are referenced, so the page renders fully without extra assets.

## Running it
No build step — open `index.html` directly in a browser, or serve the folder with any static server.
