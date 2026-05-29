# TODO - Premium SaaS-style React + Tailwind Restaurant

## Plan Summary
Convert the existing multi-page restaurant site (Lumière) into a new React + Tailwind app while keeping the UI unchanged, and update branding/contact details.

## Steps
1. Create a new React + Tailwind project in a subfolder (e.g. `./app`).
2. Add routing for pages: Home, Menu, About, Contact/Reservation.
3. Port the existing HTML structure for each page into React components.
4. Translate the existing `css/style.css` into Tailwind styling (or Tailwind layers + minimal custom CSS) to keep UI identical.
5. Port `js/script.js` behaviors into React (hamburger nav, active link, menu filtering animations, reservation validation + success message, scroll animations, parallax, min date).
6. Update branding/content across all pages:
   - Name: `Lumière` → `Ans reserve`
   - Email: `info@lumiere.com` → `appernornicholas@gmail.com`
   - Phone: `(555) 123-4567` → `0544527755`
   - Location/address: `Tema, Ghana`
7. Remove/retire old static pages or ensure they don’t interfere with the new app build output.
8. Run dev server and verify:
   - Menu filters
   - Reservation form validation
   - Mobile hamburger
   - Active nav highlighting
   - Visual match intent (no UI changes)

