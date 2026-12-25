# Divesh & Kajal — Royal Indian Wedding Invitation Website

A luxury, responsive royal Indian wedding invitation web application built with **React**, **Vite**, and **Tailwind CSS**, featuring a deep royal purple (`#160b1b`) and antique gold (`#d8b66e` / `#f1d99b`) aesthetic, 3D opening invitation envelope, pointer-accurate click/tap fireworks, falling flower petals, synthesized classical background music, live countdown, interactive gallery lightbox, YouTube/Vimeo wedding film player, Google Maps directions, Watch Live stream card, RSVP system, and an Admin Dashboard.

---

## Project Folder Structure

```text
royal-wedding-invitation/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── groom-aarav.jpg
│       ├── bride-meera.jpg
│       ├── gallery-1-palace.jpg
│       ├── gallery-2-mandap.jpg
│       ├── gallery-3-haldi.jpg
│       ├── gallery-4-sangeet.jpg
│       ├── gallery-5-couple.jpg
│       └── gallery-6-fireworks.jpg
├── src/
│   ├── components/
│   │   ├── AdminDashboard.jsx     # Secure couple RSVP dashboard (Auth + Search/Filter/CSV/Edit/Delete)
│   │   ├── CountdownSection.jsx   # Live Days/Hours/Minutes/Seconds timer
│   │   ├── CoupleSection.jsx      # Groom & Bride royal portrait cards
│   │   ├── EnvelopeIntro.jsx      # 3D animated opening envelope + wax seal + Skip Intro
│   │   ├── EventsSection.jsx      # Haldi, Sangeet, Wedding Ceremony & Reception cards
│   │   ├── FallingPetals.jsx      # Lightweight continuous falling flower petals canvas
│   │   ├── FireworksOverlay.jsx   # Pointer-unified click/tap fireworks bursts + celebration finale
│   │   ├── Footer.jsx             # Royal blessings footer
│   │   ├── GallerySection.jsx     # 3D-tilt photo grid + keyboard-accessible Lightbox
│   │   ├── HeroSection.jsx        # Full-screen royal cover with floating golden particles
│   │   ├── MusicToggle.jsx        # Floating bottom-right Play/Pause music button
│   │   ├── RoyalOrnament.jsx      # SVG royal arches, dividers & section headings
│   │   ├── RsvpSection.jsx        # Validated RSVP form with duplicate guard & Demo/Prod support
│   │   ├── ShareSection.jsx       # Web Share API, Copy Link toast, and WhatsApp share
│   │   ├── StickyNav.jsx          # Sticky navigation with mobile scroll strip & active states
│   │   ├── VenueSection.jsx       # The Grand Palace details, Google Maps embed & Get Directions
│   │   ├── VideoSection.jsx       # "Our Wedding Film" YouTube/Vimeo embed player
│   │   └── WatchLiveSection.jsx   # "Watch Live" broadcast card with friendly pending state
│   ├── data/
│   │   └── weddingConfig.js       # Central configuration for names, dates, photos, venue & links
│   ├── hooks/
│   │   └── useScrollReveal.js     # IntersectionObserver scroll-reveal hook
│   ├── services/
│   │   └── rsvpService.js         # Supabase Production adapter + clearly labeled Demo Mode
│   ├── utils/
│   │   ├── musicSynth.js          # Web Audio API royalty-free Indian instrumental synthesizer
│   │   └── videoEmbed.js          # YouTube & Vimeo URL parser
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── supabase-schema.sql
├── tailwind.config.js
└── vercel.json
```

---

## Running the Website Locally

1. Navigate into the project directory:
   ```bash
   cd royal-wedding-invitation
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the printed local URL (typically `http://localhost:5173`) in your browser.
5. To build for production:
   ```bash
   npm run build
   npm run preview
   ```

---

## Customizing Couple Names, Dates, Photos, Venue & Events

Almost all wedding content lives in a single file: **`src/data/weddingConfig.js`**.

- **Couple Names & Bios**: Edit `weddingConfig.couple` (`groomFirstName`, `groomFullName`, `brideFirstName`, `brideFullName`, `initials`, `groomImage`, `brideImage`).
- **Countdown Target**: Edit `weddingConfig.countdown.targetIso` (ISO 8601 format with timezone offset, e.g. `'2027-12-20T18:00:00+05:30'`).
- **Events Schedule**: Update the 4 objects inside `weddingConfig.events`.
- **Photos**: Replace the `.jpg` files in `public/images/` or update image paths in `weddingConfig.couple` and `weddingConfig.gallery`.
- **Our Wedding Film**: Set `weddingConfig.video.videoUrl` to any standard YouTube (`watch?v=`, `youtu.be/`, `embed/`) or Vimeo URL.
- **Watch Live**: Set `weddingConfig.liveStream.streamUrl` to your YouTube Live or streaming link when ready. Leave it empty (`""`) to display the `"Live stream link will be added soon"` state.
- **Venue & Maps**: Update `weddingConfig.venue.name`, `address`, `googleMapsEmbedUrl`, and `directionsUrl`.

---

## Connecting a Real Online RSVP Database (Supabase)

By default, without backend credentials in `.env`, the website runs in **Demo Mode** (saving RSVPs only inside the visitor's own browser `localStorage`, clearly labeled in both the RSVP section and Admin Dashboard).

To enable **real shared online RSVP persistence and secure couple login**:

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in Supabase and run the script in `supabase-schema.sql`.
3. In Supabase **Authentication -> Users**, create an admin user (email + password) for the couple.
4. Create a `.env` file in `royal-wedding-invitation/`:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```
   *(Never expose your Supabase `service_role` secret key in frontend code—only use the public `anon` key alongside Row-Level Security policies.)*
5. Restart `npm run dev` (or add the environment variables in Vercel/Netlify before deploying).

---

## Accessing the Admin Dashboard

- Click the **Admin** button in the top navigation bar or the **Couple Admin Dashboard** link in the footer, **or** visit `/#/admin` directly (e.g. `https://your-wedding-site.com/#/admin`).
- **In Production Mode** (with Supabase configured): Sign in using the couple's Supabase Auth email & password.
- **In Demo Mode** (no `.env` configured): Click **Enter Demo Admin Workspace** to inspect metrics (total responses, guests attending, guests declining), search/filter guests, edit or delete entries, and export the guest list as CSV.

---

## Deploying Online (Vercel / Netlify)

### Option A: Vercel (Recommended)
1. Push `royal-wedding-invitation` to a GitHub repository (or deploy directly with the Vercel CLI).
2. Import the project in [vercel.com](https://vercel.com) (Framework Preset: **Vite**; Build Command: `npm run build`; Output Directory: `dist`).
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Project Settings -> Environment Variables**.
4. Click **Deploy**. `vercel.json` is already included to route SPA paths cleanly.

### Option B: Netlify
1. Connect your repository in [netlify.com](https://netlify.com).
2. Set Build Command to `npm run build` and Publish Directory to `dist`.
3. Add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables and deploy.
# divesh_invitation
