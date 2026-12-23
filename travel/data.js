/* ============================================================
   THE TRAVEL LOG — all content lives here.
   ------------------------------------------------------------
   One entry per COUNTRY (one page each). A country holds one or
   more CITIES; each city is a chapter on the page with:

     • photos  — the photo dump. They're mixed into the top
                 carousel with your starred favourite spots.
                 12 empty slots show until you add photos.
     • letter  — your letter to the city (one string per paragraph).
     • trips   — the notes beside the letter, one per visit:
                 when, days, season, stay, notes (all optional).
     • map     — ONE Google Maps list link for the city + where
                 the map preview is centred.
     • guide   — categories of places, shown as list panels. These
                 live in travel/guides/<city id>.js (one file per
                 city, loaded by the country's page).

   A place: { name, area, mine, star, note, addr, hours, lat, lng }
     mine: true  → I've been (burgundy pin, ♡ in the list)
     mine: false → saved for next time (rose pin)
     star: true  → also goes in the top carousel

   Places without `mine` (the researched guides) show as one
   plain list per category with single-colour pins.

   To add a country:
     1. Copy a country block below and change the details.
     2. Create travel/<slug>.html (copy travel/germany.html, change
        data-country="germany" and the guides/<city>.js lines).
     3. Put photos in travel/photos/<slug>/.

   Photos: paths are relative to the travel/ folder,
   e.g. { src: 'photos/germany/frankfurt-01.jpg', caption: 'Römerberg' }
   ============================================================ */


window.TRAVEL = {
  countries: [
    {
      slug: "germany",
      name: "Germany",
      tagline: "Pretzels, Riesling & the Main at golden hour",
      cover: "", // shows on the Travel Log grid
      cities: [
        {
          id: "frankfurt",
          name: "Frankfurt",
          photos: [
            // { src: 'photos/germany/frankfurt-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [50.1109, 8.6821], zoom: 12 }, // url ← the Google Maps list link
        },
      ],
    },
    {
      slug: "france",
      name: "France",
      tagline: "Croissants in the Marais & rosé on the Riviera",
      cover: "", // shows on the Travel Log grid
      cities: [
        {
          id: "paris",
          name: "Paris",
          photos: [
            // { src: 'photos/france/paris-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [48.8535, 2.3484], zoom: 12 }, // url ← the Google Maps list link
        },
        {
          id: "saint-tropez",
          name: "Saint-Tropez",
          photos: [
            // { src: 'photos/france/saint-tropez-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [43.2727, 6.6405], zoom: 12 }, // url ← the Google Maps list link
        },
      ],
    },
    {
      slug: "spain",
      name: "Spain",
      tagline: "Vermouth hour, tapas crawls & Costa Brava coves",
      cover: "", // shows on the Travel Log grid
      cities: [
        {
          id: "barcelona",
          name: "Barcelona",
          photos: [
            // { src: 'photos/spain/barcelona-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [41.3826, 2.1771], zoom: 12 }, // url ← the Google Maps list link
        },
        {
          id: "seville",
          name: "Seville",
          photos: [
            // { src: 'photos/spain/seville-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [37.3886, -5.9953], zoom: 12 }, // url ← the Google Maps list link
        },
        {
          id: "costa-brava",
          name: "Costa Brava",
          photos: [
            // { src: 'photos/spain/costa-brava-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [41.9793, 2.8199], zoom: 12 }, // url ← the Google Maps list link
        },
      ],
    },
    {
      slug: "portugal",
      name: "Portugal",
      tagline: "Pastéis, tiled façades & port in Gaia",
      cover: "", // shows on the Travel Log grid
      cities: [
        {
          id: "lisbon",
          name: "Lisbon",
          photos: [
            // { src: 'photos/portugal/lisbon-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "2025", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [38.7078, -9.1366], zoom: 12 }, // url ← the Google Maps list link
        },
        {
          id: "porto",
          name: "Porto",
          photos: [
            // { src: 'photos/portugal/porto-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [41.1502, -8.6103], zoom: 12 }, // url ← the Google Maps list link
        },
      ],
    },
    {
      slug: "greece",
      name: "Greece",
      tagline: "Whitewash, windmills & long lunches by the sea",
      cover: "../assets/imagery/mykonos.jpeg", // shows on the Travel Log grid
      cities: [
        {
          id: "mykonos",
          name: "Mykonos",
          photos: [
            // { src: 'photos/greece/mykonos-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "2025", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [37.4514, 25.3923], zoom: 12 }, // url ← the Google Maps list link
        },
        {
          id: "paros",
          name: "Paros",
          photos: [
            // { src: 'photos/greece/paros-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [37.0651, 25.192], zoom: 12 }, // url ← the Google Maps list link
        },
      ],
    },
    {
      slug: "thailand",
      name: "Thailand",
      tagline: "Night markets, khao soi & island sunsets",
      cover: "", // shows on the Travel Log grid
      cities: [
        {
          id: "bangkok",
          name: "Bangkok",
          photos: [
            // { src: 'photos/thailand/bangkok-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [13.7525, 100.4935], zoom: 12 }, // url ← the Google Maps list link
        },
        {
          id: "chiang-mai",
          name: "Chiang Mai",
          photos: [
            // { src: 'photos/thailand/chiang-mai-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [18.7883, 98.9859], zoom: 12 }, // url ← the Google Maps list link
        },
        {
          id: "phuket",
          name: "Phuket",
          photos: [
            // { src: 'photos/thailand/phuket-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [7.9366, 98.3529], zoom: 12 }, // url ← the Google Maps list link
        },
      ],
    },
    {
      slug: "hong-kong",
      name: "Hong Kong",
      tagline: "Dim sum, neon & the Star Ferry",
      cover: "", // shows on the Travel Log grid
      cities: [
        {
          id: "hong-kong",
          name: "Hong Kong",
          photos: [
            // { src: 'photos/hong-kong/hong-kong-01.jpg', caption: '' },
          ],
          letter: [
            // one string per paragraph
          ],
          trips: [
            { when: "", days: '', season: '', stay: '', notes: '' },
          ],
          map: { url: '', center: [22.3027, 114.1772], zoom: 12 }, // url ← the Google Maps list link
        },
      ],
    },
  ],
};
