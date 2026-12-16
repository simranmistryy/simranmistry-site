/* ============================================================
   THE TRAVEL LOG — all content lives here.
   ------------------------------------------------------------
   One entry per COUNTRY. Each country has:
     • maps  — ONE Google Maps list per city (or one for the whole
               country). A map is listed once, however many trips
               use it.
     • trips — every visit, newest first. Each trip is its own
               write-up + photo dump. A trip can point at a map
               with `map: '<map id>'`.

   To add a country:
     1. Copy the Germany block below and change the details.
     2. Create travel/<slug>.html (copy travel/germany.html and
        change data-country="germany" to the new slug).
     3. Put photos in travel/photos/<slug>/.

   Photos: paths are relative to the travel/ folder,
   e.g. 'photos/germany/frankfurt-01.jpg'.
   Add `tall: true` to a photo to give it a taller tile.

   Map pins: [lat, lng] for each saved place. They only draw the
   preview; clicking the card opens the real Google Maps list.
   ============================================================ */

window.TRAVEL = {
  countries: [
    {
      slug: 'germany',
      name: 'Germany',
      tagline: 'Pretzels, Riesling & the Main at golden hour',
      cover: '', // e.g. 'photos/germany/cover.jpg' — shows on the Travel Log grid

      maps: [
        {
          id: 'frankfurt',
          label: 'Frankfurt',
          scope: 'city', // 'city' or 'country'
          blurb: 'Every spot I saved — eat, drink, wander',
          url: '', // ← paste the shared Google Maps list link here
          center: [50.1109, 8.6821],
          zoom: 13,
          pins: [
            // { name: 'Place name', lat: 50.11, lng: 8.68 },
          ],
        },
      ],

      trips: [
        {
          id: 'frankfurt-1',
          title: 'Frankfurt',
          when: 'Coming soon', // e.g. 'Oct 2026'
          map: 'frankfurt',
          intro: [
            'A few paragraphs about the trip go here — what you did, where you stayed, what you would tell a friend going next.',
          ],
          highlights: [
            // { label: 'Stay', value: 'Hotel name' },
            // { label: 'Must-eat', value: 'Dish, place' },
          ],
          photos: [
            // { src: 'photos/germany/frankfurt-01.jpg', caption: 'Römerberg at dusk', tall: true },
          ],
        },
      ],
    },
  ],
};
