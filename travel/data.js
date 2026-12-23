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
     • guide   — categories of places, shown as list panels.

   A place: { name, area, mine, star, note, addr, hours, lat, lng }
     mine: true  → I've been (burgundy pin, ♡ in the list)
     mine: false → saved for next time (rose pin)
     star: true  → also goes in the top carousel

   To add a country:
     1. Copy the Germany block below and change the details.
     2. Create travel/<slug>.html (copy travel/germany.html and
        change data-country="germany" to the new slug).
     3. Put photos in travel/photos/<slug>/.

   Photos: paths are relative to the travel/ folder,
   e.g. { src: 'photos/germany/frankfurt-01.jpg', caption: 'Römerberg' }
   ============================================================ */

window.TRAVEL = {
  countries: [
    {
      slug: 'germany',
      name: 'Germany',
      tagline: 'Pretzels, Riesling & the Main at golden hour',
      cover: '', // e.g. 'photos/germany/cover.jpg' — shows on the Travel Log grid

      cities: [
        {
          id: 'frankfurt',
          name: 'Frankfurt',

          photos: [
            // { src: 'photos/germany/frankfurt-01.jpg', caption: 'Römerberg at dusk' },
          ],

          letter: [
            // 'Dear Frankfurt, ...' is added for you — just write the paragraphs.
          ],

          trips: [
            { when: '', days: '', season: '', stay: '', notes: '' },
          ],

          map: {
            url: '', // ← paste the shared Google Maps list link here
            center: [50.1109, 8.6821],
            zoom: 13,
          },

          guide: [
            {
              id: "vintage", title: "Vintage & resale",
              list: '', // optional: a Google Maps list just for this category
              intro: "My vintage picks cluster around Kaiserstraße and the old town. For next time: a budget boutique by Kleinmarkthalle, shops in Bornheim and Sachsenhausen, and the Saturday flea market.",
              places: [
                { name: "Ewa Lagan", area: "Innenstadt", mine: true, star: true, note: "One of the largest vintage floors in Europe: bags, shoes, sunglasses, accessories. Give it an hour, not twenty minutes.", addr: "Kaiserhofstraße 8, 60313 Frankfurt am Main", hours: "Mon–Sat 10–6", lat: 50.11504, lng: 8.67487 },
                { name: "Aschenputtel Second Hand", area: "Altstadt", mine: true, note: "Two shops facing each other across the street, both worth going into. Everything sorted by size, which is rarer than it should be. Kleinmarkthalle is next door.", addr: "Neue Kräme 32, 60311 Frankfurt am Main", hours: "Mon–Fri 11–6, Sat 10–5", lat: 50.11219, lng: 8.68159 },
                { name: "The Luxury Cabinet", area: "Innenstadt", mine: true, note: "Vintage Chanel flaps and classic bags, with staff who’ll actually talk you through condition and value. Message them on Instagram before you walk over.", addr: "Kaiserstraße 8, 60311 Frankfurt am Main", hours: "Hours not published", lat: 50.11137, lng: 8.67593 },
                { name: "Ludwigsbrüder", area: "Ostend", mine: true, note: "Authenticated vintage Louis Vuitton, certificates included. Open five hours a week and 20 min east of everything else: build the day around it or skip it. Message ahead to check they have your style.", addr: "Mercatorstraße 37, 60316 Frankfurt am Main", hours: "Fri 3–6 & Sat 11–2 only", lat: 50.12155, lng: 8.68964 },
                { name: "Scarlett Second Hand Boutique", area: "Innenstadt", mine: false, note: "Budget second-hand boutique right by Kleinmarkthalle, with branded pieces from about €1. Leave time to dig.", addr: "An der Kleinmarkthalle 5, 60311 Frankfurt am Main", hours: "", lat: 50.11247, lng: 8.68332 },
                { name: "epiphany", area: "Innenstadt", mine: false, note: "Women’s vintage with a set mood: muted colours, heavy fabrics, good materials, plus shoes. On the Zeil.", addr: "Zeil 10, 60313 Frankfurt am Main", hours: "Mon–Sat 11–6:30", lat: 50.11507, lng: 8.69266 },
                { name: "Wiesen Vintage", area: "Bornheim", mine: false, note: "Curated 50s–70s clothing plus vintage furniture and decor. Cash only, so bring some. Pairs with a Bornheim afternoon.", addr: "Wiesenstraße 17, 60385 Frankfurt am Main", hours: "Tue–Fri 2–7, Sat 11–4", lat: 50.12609, lng: 8.70541 },
                { name: "outflip", area: "Nordend", mine: false, note: "Second-hand store running since 1990, strong Google ratings. Opens late on weekdays, so go after lunch.", addr: "Rohrbachstraße 45, 60385 Frankfurt am Main", hours: "Mon–Fri 2–6:30, Sat 11–5", lat: 50.12762, lng: 8.69373 },
                { name: "Vintage Revivals", area: "Sachsenhausen", mine: false, note: "Vintage clothing and accessories for women and men, on the Sachsenhausen apple-wine street, so it slots into an evening there.", addr: "Wallstraße 25, 60594 Frankfurt am Main", hours: "Mon–Sat 11–7", lat: 50.10513, lng: 8.68753 },
                { name: "Frankfurter Flohmarkt (Schaumainkai)", area: "Museumsufer", mine: false, note: "The riverside flea market along the Museumsufer, good for vintage homeware and odd finds. Some Saturdays it runs at the Osthafen instead, so check before you go.", addr: "Schaumainkai, 60596 Frankfurt am Main", hours: "Saturdays, mornings to early afternoon", lat: 50.10057, lng: 8.66869 },
              ],
            },
            {
              id: "design", title: "Design, books & sneakers",
              list: '', // optional: a Google Maps list just for this category
              intro: "Ceramics, art books and sneaker stops, mostly in the Altstadt. The concept stores saved for next time are in Nordend and Bornheim.",
              places: [
                { name: "Motel a Miio", area: "Innenstadt", mine: true, note: "Portuguese ceramics: the glossy stacked bowls in every colour. Buy on your way home and put them in your carry-on.", addr: "Kaiserstraße 22, 60311 Frankfurt am Main", hours: "Mon–Sat 10–7", lat: 50.11051, lng: 8.67465 },
                { name: "Buchhandlung Walther König", area: "Altstadt", mine: true, star: true, note: "Art, design and photography books, and one of the best photo-book selections in Europe. Prices are better than you’d expect.", addr: "Hasengasse 5-7, 60311 Frankfurt am Main", hours: "Mon–Sat 10–6", lat: 50.11159, lng: 8.68476 },
                { name: "Dash Press", area: "Altstadt", mine: true, note: "Independent magazines, film and design print, plus a back archive. Small enough to see properly in fifteen minutes.", addr: "Fahrgasse 87, 60311 Frankfurt am Main", hours: "Tue–Sat 11–6", lat: 50.11272, lng: 8.68579 },
                { name: "Asphaltgold", area: "Altstadt", mine: true, note: "Sneakers and a tight menswear edit in a beautiful room. Buy in person: their online orders draw a lot of complaints about delays.", addr: "Berliner Straße 60, 60311 Frankfurt am Main", hours: "Mon–Sat 11–7", lat: 50.1115, lng: 8.67963 },
                { name: "MBCY", area: "Innenstadt", mine: true, note: "Streetwear and sneakers, Stüssy through Stone Island. Go in knowing what you want; service can be brusque.", addr: "Kaiserstraße 23, 60311 Frankfurt am Main", hours: "Mon–Sat 10–7", lat: 50.11007, lng: 8.67461 },
                { name: "ARKET", area: "Innenstadt", mine: true, note: "Clothing plus homeware in one small, well-run shop. The 8pm close makes it the useful backstop once everything else has shut.", addr: "Biebergasse 6-10, 60313 Frankfurt am Main", hours: "Mon–Sat 10–8", lat: 50.1143, lng: 8.67764 },
                { name: "MyZeil", area: "Innenstadt", mine: true, note: "Worth walking in for the glass funnel that drops through the whole building, and walking straight back out. The shops are ordinary.", addr: "Zeil 106, 60313 Frankfurt am Main", hours: "Mon–Sat 10–8", lat: 50.11486, lng: 8.68154 },
                { name: "2nd Home", area: "Nordend", mine: false, note: "A concept store laid out like a styled Altbau apartment, mixing interiors, fashion and tableware. Good for gift and home finds.", addr: "Vogelsbergstraße 38, 60316 Frankfurt am Main", hours: "Mon–Fri 11–7, Sat 11–5", lat: 50.12519, lng: 8.69341 },
                { name: "off the beaten track", area: "Nordend", mine: false, note: "Natural materials and design taste: linen bedding, upcycled kelim cushions, jewellery, ceramics, plus a DIY lamp wall.", addr: "Wielandstraße 2, 60318 Frankfurt am Main", hours: "Tue–Fri 11–7, Sat 11–4", lat: 50.12514, lng: 8.6914 },
                { name: "Philokalist", area: "Altstadt", mine: false, note: "Frankfurt’s first beauty concept store, with niche skincare, fragrance and candles chosen by the owner. Opens at 1pm.", addr: "Braubachstraße 28, 60311 Frankfurt am Main", hours: "Tue–Fri 1–6, Sat 12–6", lat: 50.11128, lng: 8.68271 },
                { name: "idüll", area: "Bornheim", mine: false, note: "Design-led shop with art prints, ceramics and Frankfurt-themed pieces like the Frankfurter-Küche tea towel. Coffee and wine too.", addr: "Gronauer Straße 2, 60385 Frankfurt am Main", hours: "Mon–Wed, Fri–Sat 10–6, Thu 10–9", lat: 50.12828, lng: 8.70727 },
                { name: "Massif Central (Bethmannhof)", area: "Altstadt", mine: false, note: "Former private-bank building turned café, bar, gallery walk-through and pop-up shop. An easy stop between Römerberg and the shopping streets.", addr: "Bethmannstraße 7-9, 60311 Frankfurt am Main", hours: "", lat: 50.11012, lng: 8.67925 },
              ],
            },
            {
              id: "see", title: "Sights & museums",
              list: '', // optional: a Google Maps list just for this category
              intro: "The old town, the river and the Museumsufer. For next time: more museums, a few photo spots people share on Instagram, and the Christmas market.",
              places: [
                { name: "Römerberg", area: "Altstadt", mine: true, star: true, note: "The half-timbered square everyone photographs. Touristy and still worth it, especially early or after dark when the crowds thin.", addr: "Römerberg, 60311 Frankfurt am Main", hours: "Always open", lat: 50.11021, lng: 8.68217 },
                { name: "Frankfurt Cathedral", area: "Altstadt", mine: true, note: "Around 320 steps to the top for a skyline view that costs a few euros. The tower closes earlier than the church, so go in the afternoon rather than the evening.", addr: "Domplatz 1, 60311 Frankfurt am Main", hours: "Daily 9–8", lat: 50.11067, lng: 8.68534 },
                { name: "Saalgasse", area: "Altstadt", mine: true, note: "A row of postmodern houses, each by a different architect, tucked behind the old town. Two minutes out of your way and much stranger than it looks on a map.", addr: "Saalgasse, 60311 Frankfurt am Main", hours: "Always open", lat: 50.10988, lng: 8.68255 },
                { name: "Eiserner Steg", area: "Altstadt", mine: true, star: true, note: "The love-lock footbridge. Skyline on one side, Sachsenhausen on the other, best around sunset. Free, and the natural way to cross for dinner.", addr: "Eiserner Steg, 60311 Frankfurt am Main", hours: "Always open", lat: 50.10883, lng: 8.68187 },
                { name: "Main Tower", area: "Innenstadt", mine: true, star: true, note: "The observation deck, about €9, open late enough to catch the city lit up. The better skyline view of the two, and the queue moves fast.", addr: "Neue Mainzer Straße 52-58, 60311 Frankfurt am Main", hours: "Daily 10–9, Fri–Sat till 11", lat: 50.11238, lng: 8.67209 },
                { name: "Städel Museum", area: "Museumsufer", mine: true, star: true, note: "Old masters through contemporary, well laid out, rooms clearly numbered. Thursday evening is the quiet time to go.", addr: "Schaumainkai 63, 60596 Frankfurt am Main", hours: "Tue–Sun 10–6, Thu till 9", lat: 50.10322, lng: 8.67382 },
                { name: "Senckenberg Nature Museum", area: "Bockenheim", mine: true, note: "Dinosaur and whale skeletons at full scale, everything labelled in English. Easily half a day if you let it be.", addr: "Senckenberganlage 25, 60325 Frankfurt am Main", hours: "Daily 9–5, Wed till 8", lat: 50.11754, lng: 8.65167 },
                { name: "Palmengarten", area: "Westend", mine: true, note: "Victorian glasshouses and a rose garden, eight minutes’ walk from Senckenberg. Pair the two and you have a full, easy day.", addr: "Siesmayerstraße 63, 60323 Frankfurt am Main", hours: "Daily 9–7", lat: 50.12316, lng: 8.65785 },
                { name: "Goethe House", area: "Innenstadt", mine: true, note: "A faithful rebuild of the house he grew up in, with the family’s original furniture and paintings. About an hour, and the ticket covers the Romantik museum next door.", addr: "Großer Hirschgraben 23-25, 60311 Frankfurt am Main", hours: "Daily 10–6, Thu till 9", lat: 50.1112, lng: 8.67759 },
                { name: "Museum MMK für Moderne Kunst", area: "Altstadt", mine: false, note: "Contemporary art in a white triangular building a minute from the Cathedral. Closed Mondays.", addr: "Domstraße 10, 60311 Frankfurt am Main", hours: "Tue, Thu–Sun 11–6, Wed 11–7", lat: 50.11198, lng: 8.68476 },
                { name: "Museum Angewandte Kunst", area: "Museumsufer", mine: false, note: "Design and applied arts, the obvious one for a design lover. The restaurant Emma Metzler is in the same building.", addr: "Schaumainkai 17, 60594 Frankfurt am Main", hours: "Tue, Thu–Sun 10–6, Wed 10–8", lat: 50.10627, lng: 8.68095 },
                { name: "Liebieghaus Skulpturensammlung", area: "Museumsufer", mine: false, note: "Sculpture museum in a villa with a garden, next to the Städel. Its café is a cosy stop.", addr: "Schaumainkai 71, 60596 Frankfurt am Main", hours: "Tue–Wed 12–6, Thu 10–9, Fri–Sun 10–6", lat: 50.10201, lng: 8.67179 },
                { name: "Deutsches Architekturmuseum (DAM)", area: "Museumsufer", mine: false, note: "Architecture museum on the Museumsufer, a good add-on if you’re walking the riverbank between bridges.", addr: "Schaumainkai 43, 60596 Frankfurt am Main", hours: "Tue, Thu–Sun 11–6, Wed 11–8", lat: 50.10487, lng: 8.67738 },
                { name: "SCHIRN Kunsthalle (temporary home)", area: "Bockenheim", mine: false, note: "Frankfurt’s big-exhibition hall. Its Römer building is being renovated, so for now it’s in the former Dondorf printing works at Bockenheimer Warte.", addr: "Gabriel-Riesser-Weg 3, 60325 Frankfurt am Main", hours: "", lat: 50.1212, lng: 8.65282 },
                { name: "Bockenheimer Warte U-Bahn entrance", area: "Bockenheim", mine: false, note: "The subway entrance that looks like a giant tram bursting out of the pavement, a favourite Instagram shot. Right by the temporary Schirn.", addr: "Bockenheimer Warte, 60325 Frankfurt am Main", hours: "Always open", lat: 50.12003, lng: 8.65276 },
                { name: "Goetheturm", area: "Sachsenhausen", mine: false, note: "Wooden viewing tower in the city forest, a quieter skyline-and-treetops view and a popular photo spot. Outside the centre, so treat it as an outing.", addr: "Sachsenhäuser Landwehrweg, 60599 Frankfurt am Main", hours: "", lat: 50.08912, lng: 8.70208 },
                { name: "Frankfurter Weihnachtsmarkt", area: "Altstadt", mine: false, note: "Seasonal: from late November to just before Christmas, spread over Römerberg and Paulsplatz with 230+ stalls. Go after dark for the lights.", addr: "Römerberg, 60311 Frankfurt am Main", hours: "Mon–Sat 10–9, Sun 11–9 (in season)", lat: 50.11021, lng: 8.68217 },
              ],
            },
            {
              id: "eat", title: "Eat",
              list: '', // optional: a Google Maps list just for this category
              intro: "Apple-wine taverns, a covered market and a lot of vegetarian. Saved for next time: more Sachsenhausen taverns, a Michelin-starred vegan dinner and a viral dumpling counter.",
              places: [
                { name: "Im Herzen Afrikas", area: "Gutleutviertel", mine: true, star: true, note: "Eritrean, and the most memorable room in the city: worth going for the space alone. The vegetarian injera platter is the order. Portions run small for the price, so get more than feels sensible.", addr: "Gutleutstraße 13, 60329 Frankfurt am Main", hours: "Mon–Sat from 4, till 11", lat: 50.1074, lng: 8.67159 },
                { name: "Adolf Wagner", area: "Sachsenhausen", mine: true, star: true, note: "A proper apple-wine tavern, loud and busy and very Frankfurt. Order Grüne Soße (the local herb sauce with potatoes and egg) and Handkäs mit Musik. Both meat-free.", addr: "Schweizer Straße 71, 60594 Frankfurt am Main", hours: "Daily 11am–midnight", lat: 50.10053, lng: 8.682 },
                { name: "269 TwoSixNine", area: "Westend", mine: true, note: "Fully vegan, Israeli-leaning, big menu. The shakshuka and the Tel Aviv mix are the ones people come back for, and the schnitzel is better than it has any right to be.", addr: "Mendelssohnstraße 44, 60325 Frankfurt am Main", hours: "Daily 12–11", lat: 50.11449, lng: 8.65748 },
                { name: "Joy of Madhu", area: "Innenstadt", mine: true, note: "Vegetarian and vegan, at the foot of Main Tower, so it pairs with the view. Mango dal and the house-baked sweet potato bread. Closes at 7: lunch or early dinner only.", addr: "Neue Mainzer Straße 68, 60311 Frankfurt am Main", hours: "Mon–Sat 9–7", lat: 50.1129, lng: 8.6716 },
                { name: "Kleinmarkthalle", area: "Altstadt", mine: true, star: true, note: "The covered market: cheese, bread, produce, flowers, and stalls to eat at. Busiest and best around lunchtime. There’s a wine bar upstairs.", addr: "Hasengasse 5-7, 60311 Frankfurt am Main", hours: "Mon–Fri 8–6, Sat 8–4", lat: 50.11159, lng: 8.68476 },
                { name: "Natural Floor (Kleinmarkthalle stall E101)", area: "Altstadt", mine: true, note: "Vegetarian stall run by Suzan and Ercan inside Kleinmarkthalle, everything homemade. The hummus and the bread are what regulars rave about.", addr: "Hasengasse 5-7, 60311 Frankfurt am Main", hours: "Mon–Fri 8–6, Sat 8–4", lat: 50.11159, lng: 8.68476 },
                { name: "Zum Gemalten Haus", area: "Sachsenhausen", mine: false, note: "The “painted house” apple-wine tavern, walls covered in murals. A local-favourite pick for Grüne Soße and Handkäs with a Bembel. Closed Mon–Tue.", addr: "Schweizer Straße 67, 60594 Frankfurt am Main", hours: "Wed, Thu, Sun 11–11, Fri–Sat 11–midnight", lat: 50.10071, lng: 8.68187 },
                { name: "Atschel", area: "Sachsenhausen", mine: false, note: "Traditional cider tavern that comes up often when people ask where to try Apfelwein.", addr: "Wallstraße 7, 60594 Frankfurt am Main", hours: "Mon–Wed from 5, Thu–Sun from 12", lat: 50.10483, lng: 8.68886 },
                { name: "Frau Rauscher", area: "Sachsenhausen", mine: false, note: "Lively Sachsenhausen apple-wine tavern, named in local apple-wine rankings and Reddit threads.", addr: "Klappergasse 8, 60594 Frankfurt am Main", hours: "Daily 11:30–1", lat: 50.1053, lng: 8.69158 },
                { name: "Ebbelwoi Unser", area: "Sachsenhausen", mine: false, note: "Top of one blogger’s apple-wine tavern ranking. Evenings only.", addr: "Kleine Brückenstraße, 60594 Frankfurt am Main", hours: "Daily from 5", lat: 50.10466, lng: 8.6877 },
                { name: "Seven Swans", area: "Altstadt", mine: false, note: "Michelin-starred, fully vegan tasting menu in the city’s narrowest building, with river views. About €249 per person; reservations open in batches and go fast, so watch their Instagram.", addr: "Mainkai 4, 60311 Frankfurt am Main", hours: "Wed–Sat, seatings from 6:30", lat: 50.10966, lng: 8.68679 },
                { name: "Bar Shuka", area: "Bahnhofsviertel", mine: false, note: "Modern Israeli and Middle Eastern plates made for sharing, open kitchen, cocktails and wine. Book for weekend nights.", addr: "Niddastraße 56, 60329 Frankfurt am Main", hours: "Evenings from 6", lat: 50.1095, lng: 8.66333 },
                { name: "Emma Metzler", area: "Museumsufer", mine: false, note: "Inside the Museum Angewandte Kunst, with a garden view and a strong natural-wine list. Closed Mondays.", addr: "Schaumainkai 17, 60594 Frankfurt am Main", hours: "Tue–Sat 12–11, Sun 12–6", lat: 50.10627, lng: 8.68095 },
                { name: "Ramen Muku", area: "Sachsenhausen", mine: false, note: "Small ramen spot, good for a casual dinner before or after the taverns.", addr: "Dreieichstraße 7, 60594 Frankfurt am Main", hours: "", lat: 50.10599, lng: 8.69251 },
                { name: "Chairs", area: "Bornheim", mine: false, note: "Mediterranean cooking served in designer armchairs, relaxed neighbourhood feel, good wines. Opposite idüll.", addr: "Gronauer Straße 1, 60385 Frankfurt am Main", hours: "", lat: 50.12851, lng: 8.70728 },
                { name: "Feinschmecker", area: "Hauptwache", mine: false, note: "Unassuming Shanghai dumpling counter that went viral through food-influencer videos, with queues at lunch. Watch the dumplings being folded by hand. Underground shopping level.", addr: "B-Ebene Hauptwache, Allianzpassage, 60313 Frankfurt am Main", hours: "Mon–Sat 10–7:30", lat: 50.11421, lng: 8.67724 },
              ],
            },
            {
              id: "drink", title: "Drink",
              list: '', // optional: a Google Maps list just for this category
              intro: "Wine bars first, always. Saved for next time: cocktail bars, natural-wine spots and a sky-high rooftop.",
              places: [
                { name: "PIKÁ Café & Winebar", area: "Westend", mine: true, note: "A corner spot with outdoor tables and its own-label wine. Light plates rather than dinner, and the bill climbs quickly once you’re into bottles and boards.", addr: "Sömmerringstraße 1, 60322 Frankfurt am Main", hours: "Daily 10–10, Sun till 5:30", lat: 50.12369, lng: 8.68112 },
                { name: "Weinbar Butte", area: "Nordend", mine: true, star: true, note: "Small independent producers and a cheese board that comes up in nearly every review. Ten minutes from PIKÁ, so do both in one evening.", addr: "Friedberger Landstraße 63, 60316 Frankfurt am Main", hours: "Tue–Sun from 6", lat: 50.12318, lng: 8.69112 },
                { name: "Wein35", area: "Sachsenhausen", mine: true, note: "Short list, short menu, owner-run, and everyone gets treated like a regular. Small enough that you should book. Closest good wine bar to the Städel.", addr: "Brückenstraße 35, 60594 Frankfurt am Main", hours: "Mon–Sat 5–11", lat: 50.10461, lng: 8.6874 },
                { name: "Gregor’s Boutique Vinothek", area: "Westend", mine: true, note: "French rather than German, carefully chosen, and the staff will genuinely walk you through it. Gets loud when there’s an event on. Near Palmengarten.", addr: "Bockenheimer Landstraße 47, 60325 Frankfurt am Main", hours: "Mon–Sat from 4", lat: 50.11703, lng: 8.66504 },
                { name: "Bayreuther Brauhaus an der Hauptwache", area: "Innenstadt", mine: true, note: "The beer hall, right in the middle of town, with Kellerbier served properly cold and a big room upstairs. Ask for the Brotzeit board without the cold cuts and you still get cheese, Obatzda and pretzels.", addr: "An der Hauptwache 7, 60313 Frankfurt am Main", hours: "Daily till midnight, Fri–Sat till 1", lat: 50.1139, lng: 8.67762 },
                { name: "City Alm / Citybeach", area: "Innenstadt", mine: true, note: "Rooftop above a parking garage: beach bar in summer, alpine hut with glühwein in winter. Small entry fee, and the service is slow, but the view is the point.", addr: "Carl-Theodor-Reiffenstein-Platz 5, 60313 Frankfurt am Main", hours: "Daily from 12", lat: 50.11391, lng: 8.6842 },
                { name: "The Tiny Cup", area: "Altstadt", mine: false, note: "Tiny cocktail bar at street level under Seven Swans. Merian’s first pick of Frankfurt bars.", addr: "Mainkai 4, 60311 Frankfurt am Main", hours: "Wed–Sun from about 7:30", lat: 50.10966, lng: 8.68679 },
                { name: "Logenhaus Bar", area: "Nordend", mine: false, note: "Speakeasy-style gin bar in a historic villa with vintage living-room seating and a garden terrace.", addr: "Finkenhofstraße 17, 60322 Frankfurt am Main", hours: "Wed–Sat from 7", lat: 50.12136, lng: 8.67875 },
                { name: "Hunky Dory Bar", area: "Gutleutviertel", mine: false, note: "Cocktail bar on Time Out’s and BarMagazine’s Frankfurt lists.", addr: "Baseler Straße 10, 60329 Frankfurt am Main", hours: "Evenings", lat: 50.10403, lng: 8.66517 },
                { name: "Plank Café-Bar-Studio", area: "Bahnhofsviertel", mine: false, note: "Minimal café by day, natural-wine and cocktail bar late into the night, a creative-crowd hangout.", addr: "Elbestraße 15, 60329 Frankfurt am Main", hours: "Mon–Thu 10–1, Fri 10–2, Sat 11–2", lat: 50.10775, lng: 8.66853 },
                { name: "Bockenheimer Weinkontor", area: "Bockenheim", mine: false, note: "Former blacksmith’s workshop reached through an arch and down some stairs, with a courtyard and about 50 bottles from mostly family wineries. Closed Sun–Mon.", addr: "Schloßstraße, 60486 Frankfurt am Main", hours: "Tue–Fri 6–midnight, Sat 7–1", lat: 50.11751, lng: 8.64562 },
                { name: "Leuchtendroter", area: "Ostend", mine: false, note: "Natural-wine spot with good food, also on Time Out’s brunch list. By the Osthafen, where the flea market sometimes runs.", addr: "Lindleystraße 17, 60314 Frankfurt am Main", hours: "", lat: 50.11267, lng: 8.71818 },
                { name: "NFT Skybar", area: "Gallus", mine: false, note: "Rooftop bar on the 47th floor, 185 m up, billed as Germany’s highest. The skyline-at-night option. Closed Sun–Mon.", addr: "Brüsseler Straße 1-3, 60327 Frankfurt am Main", hours: "Tue–Thu 6–1, Fri–Sat 6–2", lat: 50.11047, lng: 8.65381 },
              ],
            },
            {
              id: "cafes", title: "Cafés, matcha & bakeries",
              list: '', // optional: a Google Maps list just for this category
              intro: "The gap in my map: daytime cafés. All of these are saved for next time: specialty coffee, matcha and pastry stops across the Altstadt, Nordend, Bornheim and Westend.",
              places: [
                { name: "Hoppenworth & Ploch", area: "Altstadt", mine: false, note: "Frankfurt’s best-known specialty roaster, minimal interior, clean coffee. This branch sits by the Cathedral; the original is on Friedberger Landstraße in Nordend.", addr: "Markt 22, 60311 Frankfurt am Main", hours: "Sun–Thu 9–7, Fri–Sat 9–8", lat: 50.11089, lng: 8.68365 },
                { name: "viervorneun", area: "Nordend", mine: false, note: "Flower boutique and café in one, soft beige Pinterest-style interior, unusual cakes and matcha sourced from Japan. Closed Mondays.", addr: "Friedberger Landstraße 94, 60316 Frankfurt am Main", hours: "Tue–Thu from 8:56, Fri–Sun from 9:56", lat: 50.12552, lng: 8.69226 },
                { name: "Iimori Pâtisserie", area: "Altstadt", mine: false, note: "Japanese patisserie known for matcha lattes, matcha pies and a cult cheesecake. Open late, so it’s the easy evening matcha.", addr: "Braubachstraße 24, 60311 Frankfurt am Main", hours: "Daily 9–9", lat: 50.11137, lng: 8.68303 },
                { name: "OddRealm Tea", area: "Altstadt", mine: false, note: "Matcha-and-hojicha-only tea house that opened in 2026; the Frankfurter Rundschau called it the city’s best matcha. Try two cultivars side by side.", addr: "Fahrgasse 23, 60311 Frankfurt am Main", hours: "Wed–Sat 11–5:30, Sun 1–5:30", lat: 50.11148, lng: 8.68625 },
                { name: "2b Coffee Studio", area: "Innenstadt", mine: false, note: "Minimal, light café known for its iced matcha tonic and cruffins. Near Hauptwache. Closed Mondays.", addr: "Schillerstraße 18, 60313 Frankfurt am Main", hours: "Tue–Sun 10–7", lat: 50.11524, lng: 8.67885 },
                { name: "Drei Kaffeebar", area: "Altstadt", mine: false, note: "Clean, urban specialty coffee bar next door to OddRealm, so do both in one stop.", addr: "Fahrgasse 23, 60311 Frankfurt am Main", hours: "Tue–Sun 10–5", lat: 50.11148, lng: 8.68625 },
                { name: "MokkaTeeria", area: "Bornheim", mine: false, note: "Middle Eastern café famous for its cakes. Go for a cake stop while shopping Bornheim.", addr: "Heidestraße 149, 60385 Frankfurt am Main", hours: "Mon–Thu 9:30–10, Fri–Sat 9:30–midnight, Sun 10–10", lat: 50.12773, lng: 8.70886 },
                { name: "BUNCA", area: "Westend", mine: false, note: "Long-hyped for its flat whites, per locals on Reddit. Near PIKÁ and Gregor’s, so it fits a Westend loop.", addr: "Grüneburgweg, 60322 Frankfurt am Main", hours: "Daily from 7:30 or 9", lat: 50.12191, lng: 8.6757 },
                { name: "Anna Reckmann Pâtisserie", area: "Westend", mine: false, note: "Pâtisserie and chocolaterie, a polished stop for pastries and chocolates to take away. Closed Sun–Mon.", addr: "Reuterweg 69, 60323 Frankfurt am Main", hours: "Tue–Sat", lat: 50.12153, lng: 8.67014 },
              ],
            },
          ],
        },
      ],
    },
  ],
};
