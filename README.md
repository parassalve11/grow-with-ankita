# Grow With Ankita

Next.js site with a small admin panel. Data is in a local SQLite file, so there is no database server to install. Needs Node 22.13+.

    npm install
    cp .env.example .env.local   # set ADMIN_PASSWORD and SESSION_SECRET
    npm run dev                  # http://localhost:3000, admin at /admin

- `/admin`: approve VIP requests, and edit the course (including which chapters are free), testimonials and links.
- `src/data/site.js`: starting values, plus the menu and the text for why, mission, topics, platforms, surprise and questions.
- `src/components/site/`: page sections, based on the FX Wolf site. Colours are at the top of `src/app/globals.css`.
- `src/components/Art.jsx`: vector artwork.
- `public/images/ankita.jpg` is the profile photo, and `ankita-cutout.webp` is the same photo without its background (hero and popup). Replace both together.
- Reviews sent from the website wait in `/admin` until approved. `npm run dev` shows marked samples until the first one.
- Market news: `src/lib/market.js` reads Investing.com headlines and the Forex Factory calendar; live prices are a TradingView widget. Check their terms before commercial use.

Hosting: use a Node server with a permanent disk (a VPS, for example). Static or serverless hosting would lose `data/site.db`. On Vercel the site opens as a preview only: the forms point to Telegram and the admin panel is off. Back up the `data` folder. Put the site behind a proxy that sets `X-Forwarded-For`, which the request limits use.
