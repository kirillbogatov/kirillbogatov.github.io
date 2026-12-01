# itsasha-copy portfolio

This is a self-contained static portfolio. Its HTML, shared navigation script, stylesheet, favicon, images, and the linked article index are all inside this folder.

## Run on Windows

Double-click `start.bat`. It starts Python's built-in HTTP server from this folder on port 8010 and opens `http://localhost:8010/`. Set `ITSASHA_COPY_PORT` before launching to use another port.

Python 3 is required. The project has no package manager or third-party runtime dependencies.

## Structure

- `index.html` — portfolio overview
- `projects/` — project detail pages
- `notes/articles.html` — article links
- `site-nav.js` — the shared navigation and active-page state
- `styles.css` and `assets/` — project-owned presentation and media

