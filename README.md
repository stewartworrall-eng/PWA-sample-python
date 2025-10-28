# Python PWA Example

A minimal Progressive Web App served using Python Flask. Simple server setup with PWA features.

## What is This?

A basic Flask server that serves a Progressive Web App. The PWA works offline and can be installed on devices.

## Files

- `server.py` - Flask server that serves static files
- `requirements.txt` - Python dependencies
- `index.html` - The main page
- `style.css` - Styling
- `app.js` - Registers the service worker and click counter
- `sw.js` - Service worker for offline support
- `manifest.json` - PWA configuration

## How to Run

1. Install dependencies:
```
pip install -r requirements.txt
```

2. Start the server:
```
python server.py
```

3. Open your browser to `http://localhost:3002`

## What Does It Do?

The Flask server serves your static PWA files. The PWA includes:

1. Click Counter - Click the button to increase the count
2. Local Storage - Your count is saved locally
3. Works Offline - Service worker caches files
4. Installable - Can be installed on your device
5. Persistent Data - Count stays even after closing the app

The counter persists using localStorage, so your count remains even when you close and reopen the app.

## Why Flask?

Flask is a popular web framework for Python. Using Flask here shows:

- How to serve static files
- How to set up a simple web server
- How PWA features work with a backend

## Production Tip

For production, use a production WSGI server like Gunicorn or waitress. This example uses Flask's development server for simplicity.


