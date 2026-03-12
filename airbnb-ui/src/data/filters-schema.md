# Airbnb Homes Filters – Schema (simplified)

Based on scraping `https://www.airbnb.com/s/homes`:

- **Filters button**
  - Label: `Filters`
  - Shape: pill button with rounded-full corners and subtle border
  - Icon: three horizontal sliders/equalizer glyph on the left

- **Filter categories**
  - **Type of place**
    - Options: Entire place, Private room, Hotel room, Shared room
    - Control: segmented buttons / chips (single-select)
  - **Price range**
    - Min / Max price per night
    - Control: double-ended slider + numeric inputs
  - **Rooms and beds**
    - Bedrooms (0+), Beds (0+), Bathrooms (0+)
    - Control: stepper with - / + buttons
  - **Property type**
    - Multiple property types as selectable chips (we will omit for now)
  - **Amenities**
    - Many checkboxes; we will implement a small subset:
      - Wifi, Kitchen, Parking, Pool, Dedicated workspace
  - **Booking options, Accessibility, Host language, etc.**
    - Present on Airbnb but out of scope for this simplified implementation

This app will implement:

- Filters state:
  - `typeOfPlace: 'entire' | 'private' | 'hotel' | 'shared' | null`
  - `minPrice?: number`
  - `maxPrice?: number`
  - `minBedrooms: number`
  - `minBeds: number`
  - `minBaths: number`
  - `amenities: { wifi: boolean; kitchen: boolean; parking: boolean; pool: boolean; workspace: boolean }`

- Listing data extensions:
  - `rooms: { bedrooms: number; beds: number; baths: number }`
  - `typeOfPlace: 'entire' | 'private' | 'hotel' | 'shared'`
  - `amenityFlags: { wifi: boolean; kitchen: boolean; parking: boolean; pool: boolean; workspace: boolean }`

