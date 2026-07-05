# Rooster Marketing — Homepage

A static homepage for Rooster Marketing, rebuilt with extra visual flair while keeping the
established structure and UX: header nav → hero → client strip → services → work → stats →
sectors → testimonials → news → contact CTA → footer.

## Flair layer (all progressive enhancement)

- Ambient animated gradient blobs + grain background
- Staggered hero line reveal and scroll-triggered section reveals
- Word + client-logo marquees (pause on hover)
- Cursor-tracked glow and subtle 3D tilt on cards
- Magnetic primary buttons with sheen sweep
- Animated stat counters, auto-rotating testimonials
- Fully responsive, respects `prefers-reduced-motion`, works with JS disabled

## Run

No build step. Open `index.html` directly, or serve locally:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Structure

```
index.html      — markup (all sections)
css/styles.css  — design system + animations
js/main.js      — interaction layer (reveals, counters, tilt, marquee, rotator)
```
