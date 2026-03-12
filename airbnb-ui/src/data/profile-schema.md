# Listing Profile Page — Data Schema Reference

Reference structure for the room listing profile page, derived from scraping an Airbnb listing.

---

## 1. Title

- **Page title (document)**: Full listing name + location, e.g. `"Mr Nehamia 3BR&3wash with pool, parking sea view - Flats for Rent in Tel Aviv-Yafo, Tel Aviv District, Israel - Airbnb"`.
- **Main heading**: Listing name (e.g. `"Mr Nehamia 3BR&3wash with pool, parking sea view"`) and optional subtitle such as `"Entire rental unit in Tel Aviv-Yafo"`.
- **Summary line** (e.g. from meta): Rating, bedrooms, beds, bathrooms in one line: `"Rental unit in Tel Aviv-Yafo · ★5.0 · 3 bedrooms · 3 beds · 2.5 bathrooms"`.
- **Schema fields**: `title` (main name), `location` (city/region), optional `subtitle` (e.g. "Entire rental unit"), optional `summary` (rating + key stats as string or structured).

---

## 2. Images

- **Layout**: Primary large image plus thumbnails (or grid); typically 5+ images.
- **Primary**: One main image shown prominently; often the first in the list.
- **Secondary**: Remaining images as thumbnails or in a grid; clicking can change the primary display.
- **Captions**: Not always present; optional per-image caption.
- **Schema fields**: `imageUrl` (primary, used on cards), `images` (array of URLs for gallery; first element = primary). Optional `captions` array if needed.

---

## 3. Amenities

- **Presentation**: Grouped or flat list (e.g. "Essentials", "Features"); example had ~39 amenities in a flat list.
- **Examples**: Beach access, Kitchen, Wifi, Pool, Parking, etc.
- **Schema fields**: `amenities` as array of strings (e.g. `["Wifi", "Kitchen", "Pool", "Parking", ...]`). Optional grouping: array of `{ group: string, items: string[] }` if sections are desired.

---

## 4. Reviews

- **Per review**: Guest/author name, date, star rating (e.g. 5), comment text.
- **Order**: Most recent first.
- **Schema fields**: `reviews` array of `{ authorName: string, date: string, rating: number, text: string }`. Date format: human-readable or ISO (e.g. "March 2025" or "2025-03-01").

---

## Summary: Minimal listing object for profile + homepage

- **id**: string (for route `/rooms/[id]`).
- **title**, **location**, **category**, **pricePerNight**, **rating**, **numReviews**, **dateRange**, **badge** (optional) — for homepage card.
- **vibe**: "Urban & Noisy" | "Quiet & Secluded" | "Luxury/Business" (for review tone).
- **imageUrl**: primary image URL.
- **images**: string[] — gallery URLs (first = primary).
- **amenities**: string[].
- **reviews**: { authorName, date, rating, text }[] — e.g. 15 per listing.
