# CHANGELOG

## 2026-06-29
- Added 3 color-specific image sliders to Stéphano product page: Gris ardoise (6 photos), Marron (6 photos), Noir (6 photos) with style captions in FR/AR
- Added `colorSliders` field to Stéphano product in products.js
- Copied 18 categorized boot images to public/products/stephano/gray/, brown/, black/
- Added `colorSlides` state and color slider section in ProductPage.jsx (between HOOK 01 and HOOK 02)

## 2026-11-20
- Added A/B test for Stéphano: 14 landing pages at #lp/01..#lp/14 (src/pages/LandingStephano.jsx), images in public/products/stephano/lp/ (1440px, q90), offer 330 MAD / 590 MAD for 2 pairs, tracking (visits, form views, orders, time to order) via /api/lp/event + data/lp_stats.json, and admin tab "🧪 Test A/B" (src/components/LpStatsPanel.jsx)
- 2026-11-21: Added single Facebook link #test (src/pages/LpRotator.jsx) that splits visitors evenly across active Stéphano pages (same visitor keeps same page), time-on-page tracking (/api/lp/stay), admin toggles to activate/deactivate pages + "Temps moyen sur la page" column
- 2026-11-21: Stéphano landing pages: red sticky banner "عرض محدود ابتداءً من اليوم [date]" (330 instead of 490, 2 pairs 590), old prices struck in offers, city is now a free text field, typing Casa/Casablanca/الدار البيضاء shows a required district list (30 districts + other)
- 2026-11-21: Offer banner restyled to match landing pages (dark + gold), animated flickering 🔥 on both sides, soft gold shine
- 2026-11-21: Stéphano landing pages wording: "حذاء واحد بـ330" and "جوج أحذية بـ590" in banner and order form (instead of زوج / جوج أزواج)
- 2026-11-21: Added admin endpoint POST /api/admin/orders/remove to delete test orders by ref and subtract them from LP stats (visits/clicks kept)
- 2026-11-21: Clean order product names — landing pages send "Stéphano Noir 42" (2 shoes: "Stéphano Noir 42 + Stéphano Marron 43"), no LP/x1/EU; removed "EU" before size in admin order list, Google Sheet and WhatsApp message; LP page of each order kept in LP stats (refs)
- 2026-11-21: Replaced Stéphano landing Page 13 images with the new version from the Desktop folder (1440px q90)
- 2026-11-22: Landing pages form: phone accepted in any 06/07 format (+212, 00212, spaces, dashes, Arabic digits) and normalized to 0XXXXXXXXX; error shown next to the blocking field with red border + scroll; form errors counted per field per page (/api/lp/formerror) and shown in admin Test A/B (column "Erreurs formulaire")
- 2026-11-22: Added GS099 landing pages A/B test: 7 Arabic (#gs/ar/01..07) + 7 French (#gs/fr/01..07) from Desktop folders Arabe/Français only (1440px q90), one link per language (#gs-ar, #gs-fr), offer 429 DH / 2 for 690 DH, colors Noir/Marron, sizes 39-44, campaign tracking /api/lp2/* (data/lp2_stats.json), admin tab "🧪 Test GS099"
- 2026-11-22: GS099 landing pages (AR + FR): top banner replaced by a gold scrolling ticker without prices — free delivery · pay on delivery · open the parcel before paying (Stéphano banner unchanged)
- 2026-11-22: GS099 price changed to 449 DH (1 pair) / 730 DH (2 pairs), saving stays 168 DH; server LP2 revenue accepts new prices
- 2026-11-23: GS099 price changed to 619 DH (1 pair) / 990 DH (2 pairs), saving label 248 DH; server LP2 revenue accepts new prices
- 2026-11-23: Stéphano landing pages price changed to 420 DH (1 pair, old 490) / 670 DH (2 pairs, old 980), saving label 170 DH; banner reads prices from OFFERS; server LP revenue accepts new prices
- 2026-11-23: GS099 price reverted to 429 DH (1 pair) / 690 DH (2 pairs), saving label 168 DH
- 2026-11-24: Added GS099 new pages 24-11 A/B test: 4 Darija (DA1-4) + 4 Fousha (FU1-4) from Desktop folder "GS099 pages 24-11" (1440px q90), one link #gs099 rotating all 8 (#gsm/<id>), campaign gs099-mix, price 429 / 690, third table in admin tab "Test GS099"; existing #gs-ar / #gs-fr / #test unchanged
- 2026-11-25: Added TikTok Pixel 7692558098648547380 site-wide (index.html, PageView) + ttPixel helper in client.js; landing pages (Stéphano #test, GS099 #gs-ar/#gs-fr/#gs099) send ViewContent, InitiateCheckout (form reached), PlaceAnOrder + CompletePayment (order) with MAD value; Facebook Pixel unchanged
- 2026-11-25: WhatsApp 0710827264 — new number on all pages (replaces 0642499661), floating WhatsApp button + help card (after 25s in the form or 2 errors) on Stéphano/GS099 landing pages, admin tab "💬 WhatsApp" with clicks per page.
- 2026-11-26: A/B test models 26-11 — 8 models (GS101-GS107, GS0441), 4 pages each (DA1/DA2 Darija, FU1/FU2 Fousha), one link per model #gs101..#gs107 #gs0441, price 420 / 670, colors from the pages, admin tab "🧪 Test 26 Nov".
- 2026-11-26: GS101 colors fixed to Noir + Marron only (removed Bleu marine).
- 2026-11-26: TikTok pixel fix — ttq.load now uses pixel CODE DB0NFM3C77U16D14K880 (was pixel ID 7692558098648547380, which never loaded).
- 2026-11-26: models 26-11 form — phone placeholder 'رقم الهاتف', button 'اطلب الآن' (was 'أكد الطلب').
- 2026-11-26: Stéphano + GS099 forms — phone placeholder without (06 / 07), button 'اطلب الآن' / 'Commander maintenant'; 06/07 validation kept.
- 2026-11-29: Added GS376 A/B test — 3 pages (1 Darija + 2 Fousha) from Desktop "BOTTINE GS376\GS376 3 pages produit", one link #gs376 (rotates), page links #m29/gs376/<DA1|FU1|FU2>, color Noir, sizes 39-44, price 450 / 750, admin tab "🧪 Test GS376". New files only (LandingM29.jsx, m29dims.js); existing m26 models/prices untouched.
- 2026-12-02: GS058 A/B test — 4 pages (P1-P4, Darija), one link #gs058, price 420 / 690, color Marron, admin tab "🧪 Test GS058".
- 2026-12-03 — GS099 3-Dec A/B test: 10 AR pages (#gs099-ar) + 10 FR pages (#gs099-fr), LandingD03.jsx, price 429/690, images 1200px q85 (~1.3 MB per page), admin tab 'Test GS099 3 Dec'
- 2026-12-04 — Speed: cache 1 year for /assets (hashed JS), 1 day for /products images; index.html preloads the first landing image (also for one-link rotators, same localStorage key, no double count). No image quality change.
- 2026-12-04 — Admin A/B panels: new card '🚪 Partis pendant le chargement' (arrivals counted in index.html before app JS vs visits shown), endpoints /api/lp2/arrive + /api/admin/lp2-arrive, component Lp2ArriveCard.jsx.
- 2026-12-07 — GS101 colors on the order form: أزرق / أسود / بني (Bleu / Noir / Marron), same link #gs101.
- 2026-12-07 — Stéphano #test: active pages set to 01-10 (no price on images); 11-14 turned off (images show old price 330/590). Data change only, no code.
- 2026-12-07 — Stéphano landing price now 350 (old 490) / 2 for 600 (old 980), save 100; server revenue/pairs lists accept 350/600.
- 2026-12-08 — GS059 8-Dec A/B test: 4 AR pages (#gs059-ar, 01-04) + 4 FR pages (#gs059-fr, 05-08), LandingD08.jsx + d08dims.js, price 350/600, colors Noir/Marron (أسود/بني), images 1200px q85, admin tab 'Test GS059 8 Dec'; lp2 revenue/pairs lists accept 350/600.
- 2026-12-08 — Landing pages: floating WhatsApp button hides while the order form is on screen (was covering 'Adresse' on phones); form title no longer shows the model code (اطلب الحذاء ديالك دابا / Commandez votre paire maintenant) on D01/D03/D08/GS099/M26/M29. Order 'produit' and pixels still use the code.
- 2026-12-16 — Added animated WebP landing pages (LandingG16.jsx): #stephano-16dec (350/600), #gs099-16dec and #gs081-16dec (429/690), campaigns g16-*, admin tab 'Pages GIF 16 Dec'.
- 2026-12-16 — Stéphano + GS099 GIF pages: background music (sound of Stéphano Fès video) starts on first tap, 🔊 toggle; GS099 part 4 replaced (brown studio shot instead of big walking shoe).
- 2026-12-16 — GIF pages music: starts on any click/tap (mouse click on PC too), keeps retrying until sound is allowed.
- 2026-12-17 — New angle page 02 per shoe (Desktop 'Pages GIF 17 dec - 3 zawaya'): A/B links #stephano-ab #gs099-ab #gs081-ab (page 01 GIF 16 Dec vs 02 new angle), direct #<shoe>-17dec.
- 2026-12-17 — Dar Taje Spain landing page (#dar-taje, LandingDarTaje.jsx): Spanish copper pack 139 € / 2 for 229 €, Spanish phone + postal code, new endpoint /api/orders-es, campaign dt-es, admin tab 🇪🇸 Dar Taje.
- 2026-12-17 — Dar Taje: delivery notice 'Entrega en unos 10 días' (form box, ticker, success message). Link #dar-taje unchanged.
- 2026-12-17 — GS099 set 17 Dec: 4 Arabic pages (LandingD17.jsx), one A/B link #gs099-4pages (campaign d17-gs099), price 429/690, admin tab 'Test GS099 17 Dec'.
- 2026-12-19 — GS059: price 390 (2 pairs still 600, saving 180), only Noir; brown images hidden/replaced (NO_BROWN map in LandingD08.jsx). Links unchanged.
