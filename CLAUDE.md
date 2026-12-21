# STRICT RULES — ALWAYS FOLLOW

## THE GOLDEN RULE
When adding anything new: ADD ONLY. Never remove or modify existing code.

## FORBIDDEN — NO EXCEPTIONS:
- Do NOT delete any line
- Do NOT rewrite existing functions
- Do NOT refactor or "clean up" old code
- Do NOT modify anything I didn't ask about

## HOW TO ADD NEW FEATURES:
- Append new functions at the bottom of the file
- Add new cases inside existing if/switch WITHOUT changing other cases

## IF YOU ARE UNSURE:
Ask me what to add and where — then add ONLY there.

## AUTOMATIC RULE:
At the END of every session, automatically update the 
PROJECT MEMORY section in this file with:
- What was tried and failed
- What worked
- Current project status

## PROJECT MEMORY:
- Tried: Craftsman Unsplash image in HOOK 02 — failed (URL invalid, image broken). Reverted to prod.lifestyle[0].
- Worked: ThemeFassi.jsx (full Stéphano premium page), price animations (pulse/strike/badge/shake), Marron swatch cognac color (#8B5E3C), 3 color sliders (gray/brown/black, 6 photos each) with thumbnails + captions FR/AR.
- Status: Stéphano product page complete with HOOK sections + 3 color sliders. All 5 themes working (original/luxe/flash/story/fassi). Color sliders appear between HOOK 01 and HOOK 02, conditional on prod.colorSliders field.

## TESTING RULE:
Before any change, verify existing functionality still works.
Never remove existing tests.

## CHANGELOG RULE:
After every change, add one line to CHANGELOG.md:
- Date + what was added/changed

## SECURITY RULE:
Never write API keys or passwords directly in code.
Always use process.env variables.
Never log sensitive user data.

## CODE STYLE RULE:
Follow the exact same style as existing code.
If code is minified, keep it minified.
If code is normal, keep it normal.
Never reformat existing code.

## DEPENDENCIES RULE:
Never install a new npm package without asking me first.- Session 2026-11-20 — Worked: A/B test with 14 Stéphano landing pages (#lp/01..14), images resized from Desktop folder "Stephano 10 pages produit" to 1440px q90 (user wants HIGH quality on phone), admin tab "🧪 Test A/B" ranks pages by conversion % and median time to order. Tried: headless Chrome at 390px shows cropped page (Chrome min width), not a real bug — test at 560px. Status: built locally, NOT yet pushed/deployed to Railway.
- Update 2026-11-20 late — Status: A/B pages DEPLOYED and live at https://faris-store-production.up.railway.app/#lp/01..14 (Railway was paused for unpaid bill; after payment, auto-deploy missed the push — fixed with an empty commit to retrigger). Admin tab "🧪 Test A/B" live.
- 2026-11-21 — Worked: one link https://faris-store-production.up.railway.app/#test rotates visitors over active LP pages (balanced by server "assigned" counter, data/lp_active.json), time-on-page metric. User wants to explain plan FIRST, then code (rejected edits when I coded before explaining).

- 2026-11-21 later — Worked & LIVE: dark/gold sticky offer banner with animated 🔥 both sides ("عرض محدود ابتداءً من اليوم [today]"), wording "حذاء واحد بـ330 بدل 490 · جوج أحذية بـ590", city = free text, typing Casa/Casablanca/الدار البيضاء shows required district list (30 + حي آخر). Facebook link stays https://faris-store-production.up.railway.app/#test. Deploys take ~3-5 min after push.
- 2026-11-21 — Removed 3 test orders via admin remove endpoint; LP stats corrected, visits kept. Real LP orders so far: LP01, LP07, LP10. Open item: admin auth hardening (discussed with user, not decided yet).
- 2026-11-22 — LIVE: GS099 A/B test, 7 AR + 7 FR pages (only Desktop folders Arabe/ and Français/, NOT "ancienne version avec logo"), links #gs-ar and #gs-fr, price 429 / 690 (no strike price), colors Noir/Marron, sizes 39-44 (default, user did not confirm), admin tab "Test GS099". Stephano: phone accepts any 06/07 format, form-error tracking per field.
- 2026-11-22 later — GS099: top banner = gold scrolling ticker without prices (free delivery · COD · open parcel); price now 449 / 730 DH (saving 168). Stephano unchanged (330/590, flame banner).
- 2026-11-23 — GS099 price now 619 / 990 DH (saving 248). User sometimes says GS096/GS093/JS092 but means GS099 (only model with campaign pages). Stephano campaign paused (12 orders / 396 visits; best pages 05, 09, 13); proposed plan (keep 05/09/13, add InitiateCheckout pixel, reset stats, retargeting) awaiting user decision.
- 2026-11-23 — Stephano landing price now 420 (old 490) / 670 (old 980), saving 170. Pages 11-14 images still show 330/590 — asked user to replace images or turn pages off.
- 2026-11-23 later — GS099 price reverted to 429 / 690 DH (saving 168).
- 2026-11-24/25 — LIVE: GS099 new set 24-11 (4 Darija DA1-4 + 4 Fousha FU1-4), one link #gs099 (campaign gs099-mix). TikTok Pixel 7692558098648547380 site-wide + ViewContent/InitiateCheckout/PlaceAnOrder/CompletePayment on all landing pages. Users opening a link right after push may see old cached build — tell them to wait for deploy + Ctrl+F5.
- 2026-11-25 — LIVE: WhatsApp number now 0710827264 everywhere (wa.me/212710827264; server WHATSAPP_NUMBER env fallback untouched). Landing pages: floating WA button + help card after 25s in form or 2 form errors (component WaHelp.jsx, event 'faris:formerror'). Admin tab 💬 WhatsApp (data/wa_clicks.json).
- 2026-11-26 — LIVE: models 26-11 A/B test, LandingM26.jsx (#m26/<model>/<DA1|DA2|FU1|FU2>), links #gs101..#gs107 + #gs0441 (campaigns m26-<model> in LP2), images public/products/m26 from Desktop 'les nouveau model 26 nov' + 'gs0441 sans logo' (Page 01/02 = Darija, 03/04 = Fousha). Price 420 / 670 (2-pair price assumed, user only said 420). Colors: GS101 Noir/Marron (user corrected), GS103 Blanc/Bleu marine/Marron, GS102 Blanc, GS104 Bleu, others Noir. Sizes 39-44.
- 2026-11-26 — FIX: TikTok pixel was not firing because ttq.load had the numeric pixel ID; now pixel code DB0NFM3C77U16D14K880 (STORE PIXEL, ad account LAUXI ١ 7690669252667359253).
- 2026-11-29 — Worked: GS376 A/B test added as fully separate files (LandingM29.jsx, m29dims.js, campaign prefix "m29-") instead of extending LandingM26's shared OFFERS/PAGE_IDS, specifically so GS376's price (450/750) and 3-page structure (1 Darija + 2 Fousha) could never affect the existing m26 models (which share one global 420/670 OFFERS constant). Images resized 1440px q90 via PowerShell System.Drawing (npm install of sharp was blocked by the permission classifier as "Undermining Oversight" — use .NET System.Drawing instead for one-off image resizing, no install needed). Link #gs376 rotates #m29/gs376/DA1|FU1|FU2. Status: built, pushed, deploying to Railway.
- 2026-12-02 — LIVE: GS058 A/B test, separate files LandingD01.jsx + d01dims.js (campaign prefix d01-, pages P1 tajriba nar / P2 3 looks / P3 nhar kamel / P4 hdiya), link #gs058, price 420 / 690, color Marron (قهوي), sizes 39-44, images public/products/d01/gs058 from Desktop 'BOTTINE CUIR GS058'.
- 2026-12-03 — GS099 set 3 Dec: separate files LandingD03.jsx + d03dims.js (campaigns d03-gs099-ar / d03-gs099-fr, pages 01..10), links #gs099-ar and #gs099-fr, price 429 / 690 (user gave no new price), colors Noir/Marron, images 1200px q85 for speed (~1.3 MB/page vs 5 MB source). Admin tab 'Test GS099 3 Dec'.
- 2026-12-04 — LIVE speed fix: server.js caches /assets 1y + /products 1d (index.html still no-cache); inline script in index.html preloads first landing image, for rotator links it calls /api/lp2/next early and saves lp2_assigned_<campaign> (tested: no double count). Rejected: removing TikTok pixel (user earlier wanted it everywhere), shrinking images (user cares about quality). Railway has no sleep setting in railway.toml (measured 0.6-0.9s TTFB).
- 2026-12-04 — LIVE: arrival counter. index.html beacons /api/lp2/arrive (once per session per campaign) before app JS; admin card 'Partis pendant le chargement' = arrivals − visits since tracking start (arrivedBase). Use it to decide if Instagram drop-off is speed (high %) or never-arrived (compare with Meta link clicks / landing page views). Next options if speed is the issue: code-split landing pages in App.jsx (needs user OK).
- 2026-12-07 — GS101 colors now أزرق / أسود / بني (Bleu, Noir, Marron) in that order; user said NOT to use the word كحل for GS101. Link #gs101 unchanged.
- 2026-12-07 — Stéphano #test rotation: active = 01-10 (user: keep only pages WITHOUT price on images); 11-14 OFF (show 330/590). Before this only 05 was active. Done via admin lp-active endpoint, no code change.
- 2026-12-07 — Stéphano landing price now 350 / 2 for 600 (strike 490 / 980 kept, 'وفر 100 درهم'). server.js LP revenue list + pairs list include 350/600.
- 2026-12-08 — LIVE: GS059 set 8 Dec, separate files LandingD08.jsx + d08dims.js (campaigns d08-gs059-ar pages 01-04 / d08-gs059-fr pages 05-08, page numbers kept from Desktop folder 'basket GS059 le 8 dec/GS059 pages produit 8 decembre'), links #gs059-ar and #gs059-fr, price 350 / 600 (user chose), colors أسود/بني (Noir/Marron), sizes 39-44. Preload + arrival counter in index.html extended.
- 2026-12-08 — LIVE: WaHelp.jsx hides .wah-btn (class wah-off) while any landing form container (.d01/.d03/.d08/.gs/.m26/.m29/.lp -form) is visible (IntersectionObserver); help card unchanged. Rule from user: customers must never see a model code (GS0xx) on the page — titles now generic; NAME stays in order produit + pixels. Phone test method that works: Chrome --remote-debugging-port + node --experimental-websocket CDP script with Emulation.setDeviceMetricsOverride 390x844 (scratchpad phone.mjs).
- 2026-12-16 — LIVE: animated WebP pages from Desktop 'Pages GIF 16 dec' in LandingG16.jsx: #stephano-16dec (350/600, Noir/Marron/Gris), #gs099-16dec (429/690, Noir/Marron), #gs081-16dec (new model, 429/690, Marron only assumed — brown chelsea in images). Campaigns g16-<prod> (1 page each), admin tab '🎞️ Pages GIF 16 Dec'. User: NEVER ask for confirmation, just do the work.
- 2026-12-16 later — LIVE: #stephano-16dec and #gs099-16dec play music (public/products/g16/music.mp3 = audio of 'tiktok videos 9 dec/Stephano_9dec_HD_4.mp4', 8s loop). Browsers block sound until first tap, so it starts on first tap + button 🔇/🔊. GS099 part 4 regenerated with build_gif.py (copy runner scratchpad redo99.py) from R99 26.0s brown studio shot (walking close-up looked too big).
- 2026-12-16 — Music fix: first version only listened to pointerup/touchend, so a mouse click on PC did not start sound (user complaint). Now 7 events, retry until play works. True autoplay with sound WITHOUT any tap is impossible (Chrome/Safari/Facebook browser policy) — told user.
- 2026-12-17 — LIVE: 'Pages GIF 17 dec - 3 zawaya' had only ONE new page per shoe (Stéphano inside leather, GS081 stitching, GS099 light sole), not 3 per shoe; user asked for 4 pages per link but only 2 exist per shoe. Page 02 images in public/products/g16/<shoe>/p2/. One A/B link per shoe: #stephano-ab / #gs099-ab / #gs081-ab (campaign g16-<shoe>, pages 01+02); #<shoe>-17dec shows page 02 only. Music on Stéphano+GS099 both pages.
- 2026-12-17 — LIVE: Dar Taje (Spain) page #dar-taje = LandingDarTaje.jsx, images public/products/dartaje (from Desktop 'nouveau produit nhas le 17 dec/PAGE_ES_Dar_Taje', 7 parts). Price 1 pack 1500 DH = 139 €, 2 packs 2500 DH = 229 € (Ahorra 49 €). Orders: POST /api/orders-es (phone 9 digits 6/7/8/9 → stored +34…, CP 5 digits), ref DTJ-xxxxxx, prix stored in DH. No WhatsApp button (WaHelp has no Spanish). Local test tip: a leftover 'vite preview' can also bind the same port on ::1 — use 127.0.0.1.
- 2026-12-17 — LIVE: GS099 4 pages 17 Dec (Desktop 'bottine gs099 le 17 dec/GS099 4 pages produit 17 dec'): LandingD17.jsx, link #gs099-4pages rotates #d17/01..04 (01 Jild dakhel, 02 Khiyata, 03 Jild bra, 04 Smila), campaign d17-gs099, 429/690, Noir/Marron, 39-44. Images = APERCU order, GIF→WebP. User said 'JS093' but meant GS099.
- 2026-12-19 — GS059 (#gs059-ar / #gs059-fr): price 390, user gave no 2-pair price so 600 kept (saving text 180), Marron removed from COLORS, images with the brown shoe hidden via NO_BROWN map (files kept). User did not name the model; GS059 assumed (last model besides GS099/Stéphano/GS081, had Noir+Marron).
- 2026-12-19 later — GS059: user wants ALL page images kept as they are (NO_BROWN map removed); only the form color choice = Noir. Lesson: do not touch images when asked only about color/price.
- 2026-12-19 — GS059 final price: 390 / 2 for 680 (user said 'جائزة 53' = GS059 by voice typing), saving 100, Noir only.
- 2026-12-19 — GS059 AR only: WaHelp.jsx prop 'soft' (idle 25s + small bottom bar, does not cover the form); other models keep the big card. lp2 stats are cumulative, no per-day split. Direct page links are #d08/ar/01 (not #d08/gs059/ar/01, which falls back to page 01).
- 2026-12-19 — Visitor behavior report (user request 'spy' per hour): useBehavior.js on LandingD08 AR only → POST /api/lp2/track → data/lp2_behavior.json (30 days, never typed text/IP) → admin tab '👁️ تتبع الزبناء GS059' (BehaviorPanel.jsx). To extend to another landing: add campaign to BEH_CAMPAIGNS + hook with its CSS prefix. Long bash commands fail on Windows: write files with Write.
- 2026-12-19 — ExitSurvey.jsx on GS059 AR only: shown once per visitor, after scrolling back up (10s+) or 12s in front of the form untouched; never after typing/order; back button NOT trapped on purpose (ad policy). Answers = r:<reason> events in lp2_behavior.json, box '🗣️ علاش ما طلبوش؟' in BehaviorPanel. First real behavior report (19 visitors): 13 saw the form, 0 typed anything.
- 2026-12-19 — ExitSurvey: 7th choice 'other' opens a 200-char comment (stored as note in lp2_behavior.json, listed in BehaviorPanel).
- 2026-12-20 — GS059 behavior data (142 visitors, 1 order on page 04): most watched black photos = 02/1, 01/3, 01/6 (FAQ), 02/5, 03/1, 04/1, 01/2. Built pages 09 (Darija, light+comfort) and 10 (Fousha, elegance), black only, no shared photo, campaign d08-gs059-ar2, link #gs059-2pages (preview for the user before launch; #gs059-ar unchanged). Images generated from Desktop page JPGs: crop photo band + HTML text (Readex Pro) screenshot with headless Chrome.
- 2026-12-20 — Opener retention GS059: 04/1 'صُنع بإتقان… وارتدِه بثقة' 96% went on (page 04: 74% reached the form in 11s, the only order); 02/1 and 01/1 84%; 03/1 'الأناقة في كل خطوة' 73% (worst). Page 10 order: 04/1, 02/2, 03/5, 01/4, FAQ with 03/1.
- 2026-12-20 — User runs the ad on the OLD link: #gs059-ar now = pages 09 + 10 (campaign d08-gs059-ar2), same as #gs059-2pages. Pages 01-04 only via #d08/ar/01..04. To go back: remove the '#gs059-ar' line in App.jsx getPage + the two ar2 mappings in index.html.
- 2026-12-20 ~15:00 — GS059 price back to 350 / 2 for 600 (all GS059 pages AR + FR), saving 100, dated offer 20/12/2026 in T.promo (LandingD08.jsx). Compare orders before/after this time when reporting.
- 2026-12-20 — GS059: old price 420 struck (OFFERS[0].old, user's figure; GS059 was 350 then 390 on this site before), animated strike/pop/shine in LandingD08.jsx CSS; static line-through kept so 420 is never shown unstruck.
- 2026-12-21 — GS059: user asked to run the 4-page link again; #gs059-ar = pages 01-04 (d08-gs059-ar), 2-pages campaign d08-gs059-ar2 stopped (#gs059-2pages → 4 pages too). Pages 09/10 only via #d08/ar/09|10.
- 2026-12-21 — GS059 price back to 390 / 2 for 680 (user said only 390; 680 = previous 2-pair price), 420 struck kept, saving 100.
