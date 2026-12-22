-- ===========================================================================
-- FL TASE3 — demo seed data
-- ---------------------------------------------------------------------------
-- Everything below is DEMO data. Replace it with the real Fl Tase3 catalogue
-- through the admin dashboard (or edit this file and re-run `npm run db:reset`).
-- Prices are realistic Egyptian EGP values.
-- ===========================================================================

begin;

-- ---------------------------------------------------------------------------
-- categories (9)
-- ---------------------------------------------------------------------------
insert into public.categories (id, name, slug, description, sort_order, is_active) values
  ('11111111-1111-1111-1111-000000000001', 'Ramadan 2027', 'ramadan-2027', 'Lanterns, dates and ready-to-give Ramadan hampers.', 1, true),
  ('11111111-1111-1111-1111-000000000002', 'Winter', 'winter', 'Warm mugs, scarves and cosy boxes for cold nights.', 2, true),
  ('11111111-1111-1111-1111-000000000003', 'Disney', 'disney', 'Character gifts for Disney fans of every age.', 3, true),
  ('11111111-1111-1111-1111-000000000004', 'Stitch', 'stitch', 'Soft, mischievous Stitch favourites.', 4, true),
  ('11111111-1111-1111-1111-000000000005', 'Zootopia', 'zootopia', 'Judy, Nick and Zootopia-inspired gifts.', 5, true),
  ('11111111-1111-1111-1111-000000000006', 'Frozen', 'frozen', 'Snowy keepsakes for Frozen fans.', 6, true),
  ('11111111-1111-1111-1111-000000000009', 'Thermal Mugs', 'thermal-mugs', 'Insulated mugs and flasks for drinks on the go.', 7, true),
  ('11111111-1111-1111-1111-000000000007', 'Gift Boxes & Hampers', 'boxes-hampers', 'Curated boxes and hampers, wrapped and ready to give.', 8, true),
  ('11111111-1111-1111-1111-000000000008', 'Personalized Gifts', 'personalized', 'Names, messages and details made personal.', 9, true)
on conflict (id) do update set
  name = excluded.name, slug = excluded.slug, description = excluded.description,
  sort_order = excluded.sort_order, is_active = excluded.is_active;

-- ---------------------------------------------------------------------------
-- taxonomy tags
-- ---------------------------------------------------------------------------
insert into public.product_tags (id, name, slug, kind, sort_order) values
  ('33333333-3333-3333-3333-000000000001', 'Her',      'her',          'recipient', 1),
  ('33333333-3333-3333-3333-000000000002', 'Him',      'him',          'recipient', 2),
  ('33333333-3333-3333-3333-000000000003', 'Friend',   'friend',       'recipient', 3),
  ('33333333-3333-3333-3333-000000000004', 'Partner',  'partner',      'recipient', 4),
  ('33333333-3333-3333-3333-000000000005', 'Family',   'family',       'recipient', 5),
  ('33333333-3333-3333-3333-000000000006', 'Birthday',      'birthday',      'occasion', 1),
  ('33333333-3333-3333-3333-000000000007', 'Graduation',    'graduation',    'occasion', 2),
  ('33333333-3333-3333-3333-000000000008', 'Anniversary',   'anniversary',   'occasion', 3),
  ('33333333-3333-3333-3333-000000000009', 'Just Because',  'just-because',  'occasion', 4),
  ('33333333-3333-3333-3333-000000000010', 'Other',         'other',         'occasion', 5),
  ('33333333-3333-3333-3333-000000000011', 'Cute',      'cute',      'vibe', 1),
  ('33333333-3333-3333-3333-000000000012', 'Funny',     'funny',     'vibe', 2),
  ('33333333-3333-3333-3333-000000000013', 'Romantic',  'romantic',  'vibe', 3),
  ('33333333-3333-3333-3333-000000000014', 'Minimal',   'minimal',   'vibe', 4),
  ('33333333-3333-3333-3333-000000000015', 'Crazy',     'crazy',     'vibe', 5),
  ('33333333-3333-3333-3333-000000000016', 'Luxury',    'luxury',    'vibe', 6)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- products (18) — final stock quantities
-- ---------------------------------------------------------------------------
insert into public.products
  (id, name, slug, description, short_description, price, compare_at_price, sku,
   stock_quantity, low_stock_threshold, is_active, is_featured, is_best_seller,
   is_customizable, rating, reviews_count, created_at)
values
  ('22222222-2222-2222-2222-000000000001','Birthday Bliss Box','birthday-bliss-box','A full birthday in one box: a scented candle, a hand-written card, their favourite sweets, a mini celebration kit and a small keepsake they will keep on their shelf. Wrapped in our ribbon and ready to hand over.','Everything they need for a proper birthday moment.',650,790,'FT-BB-001',24,5,true,true,true,true,4.9,63,'2026-06-12'),
  ('22222222-2222-2222-2222-000000000002','Cute Little Things','cute-little-things','A small box of very cute, very useless-in-the-best-way things: a sticker pack, a tiny plush, a hair clip and a note from you. Proof that small gifts hit different.','Tiny things, huge smile.',320,null,'FT-CL-002',40,6,true,true,false,false,4.8,91,'2026-06-20'),
  ('22222222-2222-2222-2222-000000000003','Graduation Starter','graduation-starter','For the one who just threw the cap. A quality notebook, a pen that feels expensive, a congratulatory card and a keepsake frame for the graduation photo.','They made it. Give them something that says so.',890,990,'FT-GS-003',12,4,true,true,false,false,4.9,38,'2026-07-01'),
  ('22222222-2222-2222-2222-000000000004','Memory Box','memory-box','A wooden box you fill with photos, tickets and small notes. We engrave the date that matters on the lid and pack it with tissue and ribbon.','Your memories, presented properly.',780,null,'FT-MB-004',9,4,true,false,false,true,4.9,47,'2026-06-05'),
  ('22222222-2222-2222-2222-000000000005','Couple''s Box','couples-box','Two matching mugs, a shared bucket-list card deck, a candle for two and a message from you. Designed for anniversaries, engagements and make-up gifts.','For the two of them.',1250,1450,'FT-CB-005',7,3,true,true,false,true,4.8,29,'2026-06-18'),
  ('22222222-2222-2222-2222-000000000006','Self-Care Sunday','self-care-sunday','Bath salts, a face mask, a soft eye pillow, herbal tea and a genuinely good chocolate bar. A full evening off, boxed.','A whole evening off, in one box.',720,null,'FT-SC-006',18,5,true,true,false,false,4.9,74,'2026-06-25'),
  ('22222222-2222-2222-2222-000000000007','Just Because Mini','just-because-mini','No occasion, no excuse, no problem. A small box with a sweet note, a snack and something oddly delightful.','The easiest gift you will ever send.',250,null,'FT-JB-007',55,10,true,false,true,false,4.7,128,'2026-05-30'),
  ('22222222-2222-2222-2222-000000000008','Personalized Name Mug','personalized-name-mug','A ceramic mug printed with their name in our house typeface, wrapped in a slim gift box. Dishwasher safe, ego safe.','Their name. Their mug.',280,340,'FT-PM-008',60,10,true,false,true,true,4.9,212,'2026-05-22'),
  ('22222222-2222-2222-2222-000000000009','Funny Gift Box','funny-gift-box','A box engineered to make them laugh out loud: a pun card, a ridiculous mug, a novelty snack and a rubber duck with attitude.','Certified loud-laugh territory.',450,null,'FT-FG-009',30,6,true,false,true,false,4.8,104,'2026-06-08'),
  ('22222222-2222-2222-2222-000000000010','Newborn Welcome Hamper','newborn-welcome-hamper','Soft cotton basics, a plush toy, a milestone card set and a gift for the parents who definitely need coffee. Our largest hamper.','For the tiniest human and exhausted parents.',1450,1600,'FT-NW-010',0,3,true,false,false,false,5.0,17,'2026-07-04'),
  ('22222222-2222-2222-2222-000000000011','Anniversary Keepsake','anniversary-keepsake','A linen-wrapped keepsake box with a photo booklet, two engraved tokens and a letter you write (we send you a prompt).','The one they keep forever.',1650,null,'FT-AK-011',4,3,true,false,false,true,4.9,23,'2026-06-14'),
  ('22222222-2222-2222-2222-000000000012','Coffee Lover''s Set','coffee-lovers-set','Speciality beans, a hand grinder, a ceramic dripper and a sturdy travel cup. Brews properly, looks good on any desk.','For someone who is always cold.',560,null,'FT-CL-012',22,5,true,false,false,false,4.8,56,'2026-06-02'),
  ('22222222-2222-2222-2222-000000000013','Desk Goals Bundle','desk-goals-bundle','A linen desk pad, a metal pen, a magnetic bookmark set and a small plant they will probably forget to water.','For the one starting something new.',640,720,'FT-DG-013',16,5,true,false,false,false,4.7,41,'2026-06-28'),
  ('22222222-2222-2222-2222-000000000014','Sweet Tooth Basket','sweet-tooth-basket','A basket of genuinely good chocolate, lokum, biscuits and a fizzy drink. No vending-machine sweets allowed.','Sugar, but make it thoughtful.',390,null,'FT-ST-014',35,8,true,false,false,false,4.8,87,'2026-05-28'),
  ('22222222-2222-2222-2222-000000000015','Perfume & Pamper Box','perfume-pamper-box','A travel-size perfume, body lotion, a silk scrunchie and a hand cream, presented in a rigid box with a satin ribbon.','Looks expensive because it is.',1100,1250,'FT-PP-015',10,4,true,true,false,false,4.9,52,'2026-06-16'),
  ('22222222-2222-2222-2222-000000000016','Exam Stress Kit','exam-stress-kit','Highlighters that do not skip, a focus playlist card, chewing gum, a squeeze toy and a note telling them they are going to pass.','For the last two weeks of the semester.',470,null,'FT-ES-016',26,6,true,false,false,false,4.8,66,'2026-06-22'),
  ('22222222-2222-2222-2222-000000000017','She Said Yes Box','she-said-yes-box','A celebration box with sparkling juice, a framed photo slot, confetti, a candle and a card for the newly engaged.','Congratulations, properly packaged.',1900,2100,'FT-SY-017',3,3,true,false,false,true,5.0,11,'2026-07-08'),
  ('22222222-2222-2222-2222-000000000018','Movie Night Kit','movie-night-kit','Popcorn seasonings, two eye masks, a blanket scarf, a streaming gift note and chocolate. One evening, sorted.','Friday night, handled.',520,null,'FT-MN-018',20,5,true,false,false,false,4.7,73,'2026-06-10')
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Stitch plush (live catalogue addition)
-- ---------------------------------------------------------------------------
insert into public.products
  (id, name, slug, description, short_description, price, compare_at_price, sku,
   stock_quantity, low_stock_threshold, is_active, is_featured, is_best_seller,
   is_customizable, rating, reviews_count, created_at)
values
  ('59b2d4c7-fd76-4675-8cec-94cebcdb4610', 'Stitch Plush Teddy', 'stitch-teddy', 'A soft pink Stitch plush teddy made for hugs, beds and desks. A cheerful gift for Stitch and Disney fans of any age.', 'Soft pink Stitch plush toy, ready for hugs.', 185, null, null, 8, 3, true, false, true, false, 0, 0, '2026-10-10T12:14:12+00:00')
on conflict (id) do update set
  name = excluded.name, description = excluded.description, short_description = excluded.short_description;

-- ---------------------------------------------------------------------------
-- new products 019-040
-- ---------------------------------------------------------------------------
insert into public.products
  (id, name, slug, description, short_description, price, compare_at_price, sku,
   stock_quantity, low_stock_threshold, is_active, is_featured, is_best_seller,
   is_customizable, rating, reviews_count, created_at)
values
  ('22222222-2222-2222-2222-000000000019', 'Ramadan Lantern Gift Box', 'ramadan-2027-lantern-box', 'A ready-to-give Ramadan box with a decorative lantern, premium dates, oriental sweets and a handwritten card.', 'A warm Ramadan gift, wrapped and ready.', 850, null, 'FT-RM-019', 24, 5, true, true, true, false, 0, 0, '2026-11-01'),
  ('22222222-2222-2222-2222-000000000020', 'Ramadan Iftar Hostess Hamper', 'ramadan-2027-iftar-hostess-hamper', 'A generous iftar hostess hamper with dates, sweets, a lantern, napkins and a thank-you card.', 'A thoughtful thank-you for the iftar table.', 1250, null, 'FT-RM-020', 12, 5, true, false, false, false, 0, 0, '2026-11-02'),
  ('22222222-2222-2222-2222-000000000021', 'Ramadan Kids Lantern Gift', 'ramadan-2027-kids-lantern-gift', 'A child-friendly Ramadan gift with a safe LED lantern, stickers, a colouring set and a small treat.', 'Ramadan fun made for little hands.', 420, null, 'FT-RM-021', 30, 5, true, false, false, true, 0, 0, '2026-11-03'),
  ('22222222-2222-2222-2222-000000000022', 'Ramadan Dates & Sweets Tray', 'ramadan-2027-dates-sweets-tray', 'An elegant tray of premium dates, stuffed dates and oriental sweets, ready to share.', 'Dates and sweets, arranged beautifully.', 690, null, 'FT-RM-022', 20, 5, true, false, false, false, 0, 0, '2026-11-04'),
  ('22222222-2222-2222-2222-000000000023', 'Winter Warmth Box', 'winter-warmth-box', 'A cosy winter box with a soft scarf, thermal mug, hot chocolate and a warming candle.', 'Everything needed for a warm winter night.', 950, null, 'FT-WN-023', 16, 5, true, true, true, false, 0, 0, '2026-11-05'),
  ('22222222-2222-2222-2222-000000000024', 'Cozy Scarf & Mug Set', 'winter-cozy-scarf-mug-set', 'A soft winter scarf paired with an insulated mug, boxed with a handwritten note.', 'A scarf and thermal mug for chilly days.', 680, null, 'FT-WN-024', 22, 5, true, false, false, false, 0, 0, '2026-11-06'),
  ('22222222-2222-2222-2222-000000000025', 'Winter Hot Chocolate Night Kit', 'winter-hot-chocolate-night-kit', 'Hot chocolate, marshmallows, a festive mug and a cosy night-in checklist.', 'A slow, sweet winter evening in a box.', 540, null, 'FT-WN-025', 26, 5, true, false, false, false, 0, 0, '2026-11-07'),
  ('22222222-2222-2222-2222-000000000026', 'Winter Thermal Flask', 'winter-thermal-flask', 'A stainless-steel vacuum flask that keeps drinks hot for hours, in a winter-ready gift box.', 'Keeps tea and coffee hot for hours.', 620, null, 'FT-WN-026', 18, 5, true, false, false, false, 0, 0, '2026-11-08'),
  ('22222222-2222-2222-2222-000000000027', 'Disney Princess Charm Set', 'disney-princess-charm-set', 'A Disney princess charm bracelet set with themed charms, presented in a gift box.', 'A little Disney sparkle for her wrist.', 620, null, 'FT-DS-027', 14, 5, true, true, false, false, 0, 0, '2026-11-09'),
  ('22222222-2222-2222-2222-000000000028', 'Disney Mickey Night Light', 'disney-mickey-night-light', 'A soft-glow Mickey night light for bedside tables and kids'' rooms.', 'A friendly glow for bedtime.', 580, null, 'FT-DS-028', 28, 5, true, false, false, false, 0, 0, '2026-11-10'),
  ('22222222-2222-2222-2222-000000000029', 'Disney Stitch Plush Backpack', 'disney-stitch-plush-backpack', 'A soft Stitch backpack with plush trim and adjustable straps, ready for school or weekends.', 'Carry Stitch everywhere.', 780, null, 'FT-ST-029', 15, 5, true, false, false, false, 0, 0, '2026-11-11'),
  ('22222222-2222-2222-2222-000000000030', 'Disney Stitch Thermal Mug', 'disney-stitch-mug', 'A Stitch-themed insulated mug that keeps drinks hot on the way to school or work.', 'Stitch keeps your drink warm.', 360, null, 'FT-ST-030', 32, 5, true, false, false, false, 0, 0, '2026-11-12'),
  ('22222222-2222-2222-2222-000000000031', 'Zootopia Nick & Judy Figure Set', 'zootopia-nick-judy-figure-set', 'A collectible figure set featuring Nick Wilde and Judy Hopps, boxed for display.', 'Nick and Judy together in one set.', 720, null, 'FT-ZP-031', 13, 5, true, false, false, false, 0, 0, '2026-11-13'),
  ('22222222-2222-2222-2222-000000000032', 'Zootopia Judy Hopps Plush', 'zootopia-judy-plush', 'A soft Judy Hopps plush toy with embroidered details and a police-cap ribbon.', 'A brave bunny for big hugs.', 590, null, 'FT-ZP-032', 25, 5, true, false, false, false, 0, 0, '2026-11-14'),
  ('22222222-2222-2222-2222-000000000033', 'Zootopia Kids Water Bottle', 'zootopia-kids-water-bottle', 'A leak-resistant kids'' water bottle with a Zootopia design and easy-carry loop.', 'Zootopia hydration on the go.', 340, null, 'FT-ZP-033', 35, 5, true, false, false, false, 0, 0, '2026-11-15'),
  ('22222222-2222-2222-2222-000000000034', 'Frozen Story Box', 'frozen-story-box', 'A Frozen-themed gift box with a storybook, snowflake charms, a hot chocolate sachet and a keepsake card.', 'A snowy story in one box.', 890, null, 'FT-FR-034', 11, 5, true, true, true, false, 0, 0, '2026-11-16'),
  ('22222222-2222-2222-2222-000000000035', 'Frozen Snow Queen Plush', 'frozen-snow-queen-plush', 'A soft snow-queen plush toy with a shimmering cape, ready for hugs.', 'A soft snow queen for winter cuddles.', 560, null, 'FT-FR-035', 21, 5, true, false, false, false, 0, 0, '2026-11-17'),
  ('22222222-2222-2222-2222-000000000036', 'Frozen Kids Thermal Flask', 'frozen-kids-thermal-flask', 'A stainless-steel kids'' flask with a Frozen design and spill-resistant lid.', 'Keeps drinks warm on snowy adventures.', 480, null, 'FT-FR-036', 27, 5, true, false, false, false, 0, 0, '2026-11-18'),
  ('22222222-2222-2222-2222-000000000037', 'Midnight Thermal Mug', 'thermal-mug-midnight', 'A matte midnight-blue insulated mug for coffee, tea or sahlab.', 'A sleek thermal mug for every day.', 450, null, 'FT-TM-037', 40, 5, true, true, true, false, 0, 0, '2026-11-19'),
  ('22222222-2222-2222-2222-000000000038', 'Rose Gold Thermal Mug', 'thermal-mug-rose-gold', 'A rose-gold insulated mug with a secure lid, for hot drinks anywhere.', 'A warm drink, with a little shine.', 480, null, 'FT-TM-038', 34, 5, true, false, false, false, 0, 0, '2026-11-20'),
  ('22222222-2222-2222-2222-000000000039', 'Ramadan Crescent Thermal Mug', 'thermal-mug-ramadan-crescent', 'A crescent-decorated thermal mug for suhoor and iftar drinks.', 'A Ramadan keepsake for hot drinks.', 520, null, 'FT-TM-039', 30, 5, true, false, false, false, 0, 0, '2026-11-21'),
  ('22222222-2222-2222-2222-000000000040', 'Custom Name Thermal Mug', 'thermal-mug-custom-name', 'A personalised thermal mug with a name printed in our house style.', 'Their name on a mug that stays warm.', 550, null, 'FT-TM-040', 25, 5, true, true, false, true, 0, 0, '2026-11-22')
on conflict (id) do update set
  name = excluded.name, slug = excluded.slug, description = excluded.description,
  short_description = excluded.short_description, price = excluded.price, sku = excluded.sku,
  is_active = true, is_featured = excluded.is_featured, is_best_seller = excluded.is_best_seller,
  is_customizable = excluded.is_customizable, rating = 0, reviews_count = 0;

update public.products set rating = 0, reviews_count = 0;

-- ---------------------------------------------------------------------------
-- product images: intentionally empty — real photography is uploaded later.
-- The storefront renders designed placeholders until then.
-- ---------------------------------------------------------------------------

-- ---------------------------------------------------------------------------
-- product <-> category
-- ---------------------------------------------------------------------------
insert into public.product_categories (product_id, category_id)
select p.id, c.id from (values
  ('birthday-bliss-box', 'boxes-hampers'),
  ('cute-little-things', 'boxes-hampers'),
  ('graduation-starter', 'boxes-hampers'),
  ('memory-box', 'personalized'),
  ('memory-box', 'boxes-hampers'),
  ('couples-box', 'boxes-hampers'),
  ('self-care-sunday', 'boxes-hampers'),
  ('just-because-mini', 'boxes-hampers'),
  ('personalized-name-mug', 'personalized'),
  ('funny-gift-box', 'boxes-hampers'),
  ('newborn-welcome-hamper', 'boxes-hampers'),
  ('anniversary-keepsake', 'personalized'),
  ('anniversary-keepsake', 'boxes-hampers'),
  ('coffee-lovers-set', 'boxes-hampers'),
  ('desk-goals-bundle', 'boxes-hampers'),
  ('sweet-tooth-basket', 'boxes-hampers'),
  ('perfume-pamper-box', 'boxes-hampers'),
  ('exam-stress-kit', 'boxes-hampers'),
  ('she-said-yes-box', 'boxes-hampers'),
  ('movie-night-kit', 'boxes-hampers'),
  ('movie-night-kit', 'winter'),
  ('stitch-teddy', 'disney'),
  ('stitch-teddy', 'stitch'),
  ('ramadan-2027-lantern-box', 'ramadan-2027'),
  ('ramadan-2027-lantern-box', 'boxes-hampers'),
  ('ramadan-2027-iftar-hostess-hamper', 'ramadan-2027'),
  ('ramadan-2027-iftar-hostess-hamper', 'boxes-hampers'),
  ('ramadan-2027-kids-lantern-gift', 'ramadan-2027'),
  ('ramadan-2027-kids-lantern-gift', 'personalized'),
  ('ramadan-2027-dates-sweets-tray', 'ramadan-2027'),
  ('ramadan-2027-dates-sweets-tray', 'boxes-hampers'),
  ('winter-warmth-box', 'winter'),
  ('winter-warmth-box', 'boxes-hampers'),
  ('winter-cozy-scarf-mug-set', 'winter'),
  ('winter-cozy-scarf-mug-set', 'thermal-mugs'),
  ('winter-hot-chocolate-night-kit', 'winter'),
  ('winter-hot-chocolate-night-kit', 'boxes-hampers'),
  ('winter-thermal-flask', 'winter'),
  ('winter-thermal-flask', 'thermal-mugs'),
  ('disney-princess-charm-set', 'disney'),
  ('disney-mickey-night-light', 'disney'),
  ('disney-stitch-plush-backpack', 'disney'),
  ('disney-stitch-plush-backpack', 'stitch'),
  ('disney-stitch-mug', 'disney'),
  ('disney-stitch-mug', 'stitch'),
  ('disney-stitch-mug', 'thermal-mugs'),
  ('zootopia-nick-judy-figure-set', 'zootopia'),
  ('zootopia-nick-judy-figure-set', 'disney'),
  ('zootopia-judy-plush', 'zootopia'),
  ('zootopia-judy-plush', 'disney'),
  ('zootopia-kids-water-bottle', 'zootopia'),
  ('zootopia-kids-water-bottle', 'disney'),
  ('frozen-story-box', 'frozen'),
  ('frozen-story-box', 'disney'),
  ('frozen-story-box', 'boxes-hampers'),
  ('frozen-snow-queen-plush', 'frozen'),
  ('frozen-snow-queen-plush', 'disney'),
  ('frozen-kids-thermal-flask', 'frozen'),
  ('frozen-kids-thermal-flask', 'disney'),
  ('frozen-kids-thermal-flask', 'thermal-mugs'),
  ('thermal-mug-midnight', 'thermal-mugs'),
  ('thermal-mug-rose-gold', 'thermal-mugs'),
  ('thermal-mug-ramadan-crescent', 'thermal-mugs'),
  ('thermal-mug-ramadan-crescent', 'ramadan-2027'),
  ('thermal-mug-custom-name', 'thermal-mugs'),
  ('thermal-mug-custom-name', 'personalized')
) as m(product_slug, category_slug)
join public.products p on p.slug = m.product_slug
join public.categories c on c.slug = m.category_slug
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- product tags
-- ---------------------------------------------------------------------------
insert into public.product_tag_relations (product_id, tag_id)
select p.id, t.id from (values
  ('birthday-bliss-box', 'birthday'),
  ('birthday-bliss-box', 'her'),
  ('birthday-bliss-box', 'cute'),
  ('cute-little-things', 'just-because'),
  ('cute-little-things', 'friend'),
  ('cute-little-things', 'cute'),
  ('cute-little-things', 'crazy'),
  ('graduation-starter', 'graduation'),
  ('graduation-starter', 'friend'),
  ('graduation-starter', 'family'),
  ('graduation-starter', 'minimal'),
  ('memory-box', 'anniversary'),
  ('memory-box', 'partner'),
  ('memory-box', 'family'),
  ('memory-box', 'romantic'),
  ('couples-box', 'birthday'),
  ('couples-box', 'anniversary'),
  ('couples-box', 'partner'),
  ('couples-box', 'romantic'),
  ('couples-box', 'luxury'),
  ('self-care-sunday', 'other'),
  ('self-care-sunday', 'her'),
  ('self-care-sunday', 'cute'),
  ('just-because-mini', 'just-because'),
  ('just-because-mini', 'friend'),
  ('just-because-mini', 'cute'),
  ('just-because-mini', 'funny'),
  ('personalized-name-mug', 'birthday'),
  ('personalized-name-mug', 'family'),
  ('personalized-name-mug', 'minimal'),
  ('funny-gift-box', 'birthday'),
  ('funny-gift-box', 'friend'),
  ('funny-gift-box', 'him'),
  ('funny-gift-box', 'funny'),
  ('funny-gift-box', 'crazy'),
  ('newborn-welcome-hamper', 'other'),
  ('newborn-welcome-hamper', 'her'),
  ('newborn-welcome-hamper', 'family'),
  ('newborn-welcome-hamper', 'luxury'),
  ('anniversary-keepsake', 'anniversary'),
  ('anniversary-keepsake', 'partner'),
  ('anniversary-keepsake', 'family'),
  ('anniversary-keepsake', 'romantic'),
  ('anniversary-keepsake', 'luxury'),
  ('coffee-lovers-set', 'other'),
  ('coffee-lovers-set', 'him'),
  ('coffee-lovers-set', 'friend'),
  ('coffee-lovers-set', 'minimal'),
  ('desk-goals-bundle', 'graduation'),
  ('desk-goals-bundle', 'him'),
  ('desk-goals-bundle', 'friend'),
  ('desk-goals-bundle', 'minimal'),
  ('sweet-tooth-basket', 'birthday'),
  ('sweet-tooth-basket', 'just-because'),
  ('sweet-tooth-basket', 'friend'),
  ('sweet-tooth-basket', 'family'),
  ('sweet-tooth-basket', 'cute'),
  ('perfume-pamper-box', 'other'),
  ('perfume-pamper-box', 'her'),
  ('perfume-pamper-box', 'luxury'),
  ('exam-stress-kit', 'graduation'),
  ('exam-stress-kit', 'just-because'),
  ('exam-stress-kit', 'friend'),
  ('exam-stress-kit', 'family'),
  ('exam-stress-kit', 'funny'),
  ('she-said-yes-box', 'anniversary'),
  ('she-said-yes-box', 'partner'),
  ('she-said-yes-box', 'romantic'),
  ('she-said-yes-box', 'luxury'),
  ('movie-night-kit', 'just-because'),
  ('movie-night-kit', 'partner'),
  ('movie-night-kit', 'cute'),
  ('movie-night-kit', 'funny'),
  ('stitch-teddy', 'birthday'),
  ('stitch-teddy', 'just-because'),
  ('stitch-teddy', 'her'),
  ('stitch-teddy', 'friend'),
  ('stitch-teddy', 'family'),
  ('stitch-teddy', 'cute'),
  ('stitch-teddy', 'crazy'),
  ('ramadan-2027-lantern-box', 'other'),
  ('ramadan-2027-lantern-box', 'friend'),
  ('ramadan-2027-lantern-box', 'family'),
  ('ramadan-2027-lantern-box', 'luxury'),
  ('ramadan-2027-iftar-hostess-hamper', 'other'),
  ('ramadan-2027-iftar-hostess-hamper', 'her'),
  ('ramadan-2027-iftar-hostess-hamper', 'friend'),
  ('ramadan-2027-iftar-hostess-hamper', 'family'),
  ('ramadan-2027-iftar-hostess-hamper', 'luxury'),
  ('ramadan-2027-kids-lantern-gift', 'other'),
  ('ramadan-2027-kids-lantern-gift', 'friend'),
  ('ramadan-2027-kids-lantern-gift', 'family'),
  ('ramadan-2027-kids-lantern-gift', 'cute'),
  ('ramadan-2027-kids-lantern-gift', 'funny'),
  ('ramadan-2027-dates-sweets-tray', 'other'),
  ('ramadan-2027-dates-sweets-tray', 'friend'),
  ('ramadan-2027-dates-sweets-tray', 'family'),
  ('ramadan-2027-dates-sweets-tray', 'luxury'),
  ('winter-warmth-box', 'other'),
  ('winter-warmth-box', 'her'),
  ('winter-warmth-box', 'partner'),
  ('winter-warmth-box', 'family'),
  ('winter-warmth-box', 'cute'),
  ('winter-warmth-box', 'luxury'),
  ('winter-cozy-scarf-mug-set', 'other'),
  ('winter-cozy-scarf-mug-set', 'her'),
  ('winter-cozy-scarf-mug-set', 'partner'),
  ('winter-cozy-scarf-mug-set', 'cute'),
  ('winter-cozy-scarf-mug-set', 'minimal'),
  ('winter-hot-chocolate-night-kit', 'other'),
  ('winter-hot-chocolate-night-kit', 'friend'),
  ('winter-hot-chocolate-night-kit', 'partner'),
  ('winter-hot-chocolate-night-kit', 'family'),
  ('winter-hot-chocolate-night-kit', 'cute'),
  ('winter-thermal-flask', 'other'),
  ('winter-thermal-flask', 'him'),
  ('winter-thermal-flask', 'partner'),
  ('winter-thermal-flask', 'friend'),
  ('winter-thermal-flask', 'minimal'),
  ('disney-princess-charm-set', 'birthday'),
  ('disney-princess-charm-set', 'her'),
  ('disney-princess-charm-set', 'family'),
  ('disney-princess-charm-set', 'friend'),
  ('disney-princess-charm-set', 'cute'),
  ('disney-princess-charm-set', 'luxury'),
  ('disney-mickey-night-light', 'birthday'),
  ('disney-mickey-night-light', 'friend'),
  ('disney-mickey-night-light', 'family'),
  ('disney-mickey-night-light', 'cute'),
  ('disney-stitch-plush-backpack', 'birthday'),
  ('disney-stitch-plush-backpack', 'friend'),
  ('disney-stitch-plush-backpack', 'family'),
  ('disney-stitch-plush-backpack', 'cute'),
  ('disney-stitch-plush-backpack', 'funny'),
  ('disney-stitch-mug', 'birthday'),
  ('disney-stitch-mug', 'just-because'),
  ('disney-stitch-mug', 'her'),
  ('disney-stitch-mug', 'him'),
  ('disney-stitch-mug', 'friend'),
  ('disney-stitch-mug', 'cute'),
  ('disney-stitch-mug', 'funny'),
  ('zootopia-nick-judy-figure-set', 'birthday'),
  ('zootopia-nick-judy-figure-set', 'just-because'),
  ('zootopia-nick-judy-figure-set', 'friend'),
  ('zootopia-nick-judy-figure-set', 'family'),
  ('zootopia-nick-judy-figure-set', 'partner'),
  ('zootopia-nick-judy-figure-set', 'cute'),
  ('zootopia-nick-judy-figure-set', 'funny'),
  ('zootopia-judy-plush', 'birthday'),
  ('zootopia-judy-plush', 'her'),
  ('zootopia-judy-plush', 'friend'),
  ('zootopia-judy-plush', 'family'),
  ('zootopia-judy-plush', 'cute'),
  ('zootopia-kids-water-bottle', 'birthday'),
  ('zootopia-kids-water-bottle', 'friend'),
  ('zootopia-kids-water-bottle', 'family'),
  ('zootopia-kids-water-bottle', 'cute'),
  ('zootopia-kids-water-bottle', 'minimal'),
  ('frozen-story-box', 'birthday'),
  ('frozen-story-box', 'just-because'),
  ('frozen-story-box', 'her'),
  ('frozen-story-box', 'friend'),
  ('frozen-story-box', 'family'),
  ('frozen-story-box', 'cute'),
  ('frozen-story-box', 'luxury'),
  ('frozen-snow-queen-plush', 'birthday'),
  ('frozen-snow-queen-plush', 'her'),
  ('frozen-snow-queen-plush', 'friend'),
  ('frozen-snow-queen-plush', 'family'),
  ('frozen-snow-queen-plush', 'cute'),
  ('frozen-kids-thermal-flask', 'birthday'),
  ('frozen-kids-thermal-flask', 'friend'),
  ('frozen-kids-thermal-flask', 'family'),
  ('frozen-kids-thermal-flask', 'cute'),
  ('frozen-kids-thermal-flask', 'minimal'),
  ('thermal-mug-midnight', 'just-because'),
  ('thermal-mug-midnight', 'him'),
  ('thermal-mug-midnight', 'partner'),
  ('thermal-mug-midnight', 'friend'),
  ('thermal-mug-midnight', 'minimal'),
  ('thermal-mug-midnight', 'luxury'),
  ('thermal-mug-rose-gold', 'birthday'),
  ('thermal-mug-rose-gold', 'just-because'),
  ('thermal-mug-rose-gold', 'her'),
  ('thermal-mug-rose-gold', 'partner'),
  ('thermal-mug-rose-gold', 'friend'),
  ('thermal-mug-rose-gold', 'cute'),
  ('thermal-mug-rose-gold', 'luxury'),
  ('thermal-mug-ramadan-crescent', 'other'),
  ('thermal-mug-ramadan-crescent', 'her'),
  ('thermal-mug-ramadan-crescent', 'friend'),
  ('thermal-mug-ramadan-crescent', 'family'),
  ('thermal-mug-ramadan-crescent', 'minimal'),
  ('thermal-mug-ramadan-crescent', 'luxury'),
  ('thermal-mug-custom-name', 'birthday'),
  ('thermal-mug-custom-name', 'anniversary'),
  ('thermal-mug-custom-name', 'just-because'),
  ('thermal-mug-custom-name', 'her'),
  ('thermal-mug-custom-name', 'him'),
  ('thermal-mug-custom-name', 'partner'),
  ('thermal-mug-custom-name', 'family'),
  ('thermal-mug-custom-name', 'minimal'),
  ('thermal-mug-custom-name', 'romantic')
) as m(product_slug, tag_slug)
join public.products p on p.slug = m.product_slug
join public.product_tags t on t.slug = m.tag_slug
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- product options (personalisation)
-- ---------------------------------------------------------------------------
insert into public.product_options (id, product_id, name, type, is_required, sort_order)
select gen_random_uuid(), p.id, 'Gift message', 'personalization', false, 1
from public.products p
where p.is_customizable
  and not exists (select 1 from public.product_options o where o.product_id = p.id and o.name = 'Gift message');

insert into public.product_options (id, product_id, name, type, is_required, sort_order)
select gen_random_uuid(), p.id, 'Name to print', 'text', true, 2
from public.products p
where p.slug in ('personalized-name-mug','ramadan-2027-kids-lantern-gift','thermal-mug-custom-name')
  and not exists (select 1 from public.product_options o where o.product_id = p.id and o.name = 'Name to print');

insert into public.product_options (id, product_id, name, type, is_required, sort_order)
select gen_random_uuid(), p.id, 'Ribbon colour', 'select', false, 3
from public.products p
where p.is_customizable
  and not exists (select 1 from public.product_options o where o.product_id = p.id and o.name = 'Ribbon colour');

insert into public.product_option_values (option_id, value, sort_order)
select o.id, v.value, v.ord
from public.product_options o
cross join (values ('Rose', 1), ('Ivory', 2), ('Sage', 3), ('Midnight', 4)) as v(value, ord)
where o.name = 'Ribbon colour'
  and not exists (select 1 from public.product_option_values ov where ov.option_id = o.id and ov.value = v.value);

-- ---------------------------------------------------------------------------
-- customers
-- ---------------------------------------------------------------------------
insert into public.customers (id, full_name, phone, email, created_at) values
  ('44444444-4444-4444-4444-000000000001','Nour Abdelrahman','01012345678','nour.abdelrahman@example.com','2026-06-01'),
  ('44444444-4444-4444-4444-000000000002','Karim Hassan','01198765432','karim.hassan@example.com','2026-06-04'),
  ('44444444-4444-4444-4444-000000000003','Salma Ibrahim','01234567890',null,'2026-06-09'),
  ('44444444-4444-4444-4444-000000000004','Omar El-Sayed','01555123456','omar.elsayed@example.com','2026-06-15'),
  ('44444444-4444-4444-4444-000000000005','Mariam Fathy','01001122334',null,'2026-06-21'),
  ('44444444-4444-4444-4444-000000000006','Youssef Adel','01277889900','youssef.adel@example.com','2026-07-02')
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- orders (14) spanning website / instagram / whatsapp / store / manual
-- ---------------------------------------------------------------------------
insert into public.orders
  (id, customer_id, source, status, payment_status, delivery_fee, notes, gift_message,
   delivery_address, governorate, area, created_at, updated_at)
values
  ('55555555-5555-5555-5555-000000000001','44444444-4444-4444-4444-000000000001','website','delivered','paid',60,null,'Happy birthday Nour, you deserve this.','12 Street 9, Maadi','Cairo','Maadi','2026-08-20T11:20:00+03:00','2026-08-24T09:00:00+03:00'),
  ('55555555-5555-5555-5555-000000000002','44444444-4444-4444-4444-000000000002','instagram','delivered','paid',50,null,null,'45 Road 7, Smouha','Alexandria','Smouha','2026-08-25T16:05:00+03:00','2026-08-28T13:10:00+03:00'),
  ('55555555-5555-5555-5555-000000000003','44444444-4444-4444-4444-000000000003','whatsapp','shipped','cash_on_delivery',60,'Please call before arriving.','Enjoy your Sunday off.','8 Nile Corniche, Rousetta','Behera','Rousetta','2026-09-02T10:45:00+03:00','2026-09-04T17:30:00+03:00'),
  ('55555555-5555-5555-5555-000000000004','44444444-4444-4444-4444-000000000004','store','delivered','paid',0,null,null,'Store pickup — Zamalek','Cairo','Zamalek','2026-09-05T18:30:00+03:00','2026-09-05T18:45:00+03:00'),
  ('55555555-5555-5555-5555-000000000005','44444444-4444-4444-4444-000000000005','website','delivered','paid',70,null,'Happy anniversary to us.','30 Street 4, Heliopolis','Cairo','Heliopolis','2026-09-08T20:12:00+03:00','2026-09-11T12:00:00+03:00'),
  ('55555555-5555-5555-5555-000000000006','44444444-4444-4444-4444-000000000001','website','confirmed','cash_on_delivery',60,null,null,'12 Street 9, Maadi','Cairo','Maadi','2026-09-15T09:02:00+03:00','2026-09-15T14:20:00+03:00'),
  ('55555555-5555-5555-5555-000000000007','44444444-4444-4444-4444-000000000006','manual','pending','cash_on_delivery',50,'Taken over the phone by a staff member.','Good luck with the exams!','17 University Road, Tanta','Gharbia','Tanta','2026-09-20T13:40:00+03:00','2026-09-20T13:40:00+03:00'),
  ('55555555-5555-5555-5555-000000000008','44444444-4444-4444-4444-000000000003','instagram','preparing','pending',70,null,null,'8 Nile Corniche, Rousetta','Behera','Rousetta','2026-09-24T19:25:00+03:00','2026-09-25T10:05:00+03:00'),
  ('55555555-5555-5555-5555-000000000009','44444444-4444-4444-4444-000000000002','website','delivered','paid',60,null,'Congrats on graduating.','45 Road 7, Smouha','Alexandria','Smouha','2026-09-27T12:00:00+03:00','2026-09-30T15:45:00+03:00'),
  ('55555555-5555-5555-5555-000000000010','44444444-4444-4444-4444-000000000005','whatsapp','cancelled','failed',80,'Customer cancelled — payment failed on delivery.','She said yes!','30 Street 4, Heliopolis','Cairo','Heliopolis','2026-09-28T14:15:00+03:00','2026-09-29T08:30:00+03:00'),
  ('55555555-5555-5555-5555-000000000011','44444444-4444-4444-4444-000000000004','store','delivered','paid',0,null,null,'Store pickup — Zamalek','Cairo','Zamalek','2026-10-01T17:50:00+03:00','2026-10-01T18:10:00+03:00'),
  ('55555555-5555-5555-5555-000000000012','44444444-4444-4444-4444-000000000006','website','pending','cash_on_delivery',60,null,'Do not open before midnight!','17 University Road, Tanta','Gharbia','Tanta','2026-10-03T08:30:00+03:00','2026-10-03T08:30:00+03:00'),
  ('55555555-5555-5555-5555-000000000013','44444444-4444-4444-4444-000000000001','instagram','delivered','paid',50,null,null,'12 Street 9, Maadi','Cairo','Maadi','2026-10-04T15:05:00+03:00','2026-10-05T11:00:00+03:00'),
  ('55555555-5555-5555-5555-000000000014','44444444-4444-4444-4444-000000000003','website','preparing','cash_on_delivery',70,null,'One year down.','8 Nile Corniche, Rousetta','Behera','Rousetta','2026-10-06T10:20:00+03:00','2026-10-06T16:00:00+03:00')
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- order items — prices snapshotted from the product at seed time
-- ---------------------------------------------------------------------------
with data(order_id, slug, qty, personalization) as (
  values
    ('55555555-5555-5555-5555-000000000001'::uuid,'birthday-bliss-box'::text,1::int,'{"message":"Happy birthday Nour, you deserve this."}'),
    ('55555555-5555-5555-5555-000000000001','personalized-name-mug',1,'{"name":"Nour","message":"Morning hero."}'),
    ('55555555-5555-5555-5555-000000000002','funny-gift-box',1,'{}'),
    ('55555555-5555-5555-5555-000000000002','just-because-mini',2,'{}'),
    ('55555555-5555-5555-5555-000000000003','self-care-sunday',1,'{"message":"Rest is productive too."}'),
    ('55555555-5555-5555-5555-000000000004','coffee-lovers-set',1,'{}'),
    ('55555555-5555-5555-5555-000000000005','couples-box',1,'{"message":"Six years and still my favourite person."}'),
    ('55555555-5555-5555-5555-000000000006','memory-box',1,'{"name":"Nour & Ziad","message":"From our first trip to now."}'),
    ('55555555-5555-5555-5555-000000000006','sweet-tooth-basket',1,'{}'),
    ('55555555-5555-5555-5555-000000000007','exam-stress-kit',2,'{"message":"You''ve got this, Yara."}'),
    ('55555555-5555-5555-5555-000000000008','perfume-pamper-box',1,'{}'),
    ('55555555-5555-5555-5555-000000000009','graduation-starter',1,'{"message":"Dr. Karim has a nice ring to it."}'),
    ('55555555-5555-5555-5555-000000000009','desk-goals-bundle',1,'{}'),
    ('55555555-5555-5555-5555-000000000010','she-said-yes-box',1,'{"message":"Congratulations Mariam & Ahmed!"}'),
    ('55555555-5555-5555-5555-000000000011','movie-night-kit',2,'{}'),
    ('55555555-5555-5555-5555-000000000011','cute-little-things',1,'{}'),
    ('55555555-5555-5555-5555-000000000012','birthday-bliss-box',1,'{"message":"Happy birthday Hana!"}'),
    ('55555555-5555-5555-5555-000000000013','sweet-tooth-basket',2,'{}'),
    ('55555555-5555-5555-5555-000000000013','just-because-mini',1,'{}'),
    ('55555555-5555-5555-5555-000000000014','anniversary-keepsake',1,'{"name":"Salma & Mostafa","message":"Same time next year."}'),
    ('55555555-5555-5555-5555-000000000014','personalized-name-mug',2,'{"name":"Mostafa"}')
)
insert into public.order_items
  (order_id, product_id, product_name_snapshot, slug_snapshot, unit_price, quantity,
   personalization_data, created_at)
select d.order_id, p.id, p.name, p.slug, p.price, d.qty::int,
       d.personalization::jsonb, o.created_at
from data d
join public.products p on p.slug = d.slug
join public.orders o on o.id = d.order_id
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- order totals
-- ---------------------------------------------------------------------------
update public.orders o
set subtotal = s.subtotal,
    total    = s.subtotal + o.delivery_fee
from (
  select order_id, sum(line_total) as subtotal
  from public.order_items
  group by order_id
) s
where s.order_id = o.id;

-- ---------------------------------------------------------------------------
-- status history
-- ---------------------------------------------------------------------------
insert into public.order_status_history (order_id, from_status, to_status, note, created_at)
select id, null, 'pending', 'Order placed', created_at
from public.orders;

insert into public.order_status_history (order_id, from_status, to_status, note, created_at)
select id, 'pending', status,
       case status
         when 'confirmed' then 'Confirmed with the customer'
         when 'preparing' then 'Being packed'
         when 'shipped'   then 'Handed to the courier'
         when 'delivered' then 'Delivered and signed for'
         when 'cancelled' then 'Order cancelled'
       end,
       updated_at
from public.orders
where status <> 'pending';

-- ---------------------------------------------------------------------------
-- inventory movements
-- ---------------------------------------------------------------------------
insert into public.inventory_movements (product_id, type, quantity, reference_type, reference_id, note, created_at)
select oi.product_id,
       case when o.status = 'cancelled' then 'cancellation'::public.movement_type
            else 'sale'::public.movement_type end,
       case when o.status = 'cancelled' then oi.quantity else -oi.quantity end,
       'order', o.id,
       case when o.status = 'cancelled'
            then 'Restocked from cancelled order ' || o.order_number
            else 'Sold via ' || o.source || ' order ' || o.order_number end,
       o.created_at
from public.order_items oi
join public.orders o on o.id = oi.order_id
where oi.product_id is not null;

-- a real-world manual adjustment so the history is not perfectly tidy
update public.products set stock_quantity = stock_quantity - 2 where slug = 'cute-little-things';
insert into public.inventory_movements (product_id, type, quantity, reference_type, note, created_at)
select id, 'adjustment', -2, 'manual', 'Two units damaged in storage — written off', now() - interval '12 days'
from public.products where slug = 'cute-little-things';

-- opening receipt so that the sum of every movement equals current stock
insert into public.inventory_movements (product_id, type, quantity, reference_type, note, created_at)
select p.id,
       'restock',
       p.stock_quantity - coalesce(m.net, 0),
       'manual',
       'Opening inventory received',
       now() - interval '90 days'
from public.products p
left join (
  select product_id, sum(quantity) as net
  from public.inventory_movements
  group by product_id
) m on m.product_id = p.id
where p.stock_quantity - coalesce(m.net, 0) <> 0;

-- ---------------------------------------------------------------------------
-- delivery fees (27 governorates)
-- ---------------------------------------------------------------------------
insert into public.delivery_fees (governorate_slug, fee) values
  ('cairo', 60),
  ('giza', 65),
  ('alexandria', 70),
  ('behera', 75),
  ('gharbia', 75),
  ('qalyubia', 70),
  ('sharqia', 80),
  ('mansoura', 80),
  ('ismailia', 85),
  ('fayoum', 85),
  ('minya', 95),
  ('beni-suef', 90),
  ('monufia', 75),
  ('assiut', 100),
  ('sohag', 105),
  ('qena', 110),
  ('luxor', 115),
  ('aswan', 120),
  ('red-sea', 130),
  ('new-valley', 140),
  ('matrouh', 130),
  ('sinai', 140),
  ('south-sinai', 140),
  ('suez', 90),
  ('port-said', 90),
  ('damietta', 90),
  ('kafr-el-sheikh', 85)
on conflict (governorate_slug) do update set fee = excluded.fee;

-- demo staff accounts (password: Admin1234! / Staff1234!)
-- Roles are NEVER taken from signup metadata (see migration 20261001000012).
-- The `handle_new_user` trigger creates these profiles as plain `customer`;
-- they are promoted here through the authorized `set_role()` path only.
-- ---------------------------------------------------------------------------
insert into auth.users
  (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
   raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
values
  ('00000000-0000-0000-0000-000000000000','99999999-9999-9999-9999-000000000001',
   'authenticated','authenticated','admin@fltase3.com',
   crypt('Admin1234!', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}',
   '{"full_name":"Fl Tase3 Admin","role":"admin"}', now(), now()),
  ('00000000-0000-0000-0000-000000000000','99999999-9999-9999-9999-000000000002',
   'authenticated','authenticated','staff@fltase3.com',
   crypt('Staff1234!', gen_salt('bf')), now(),
   '{"provider":"email","providers":["email"]}',
   '{"full_name":"Fl Tase3 Staff","role":"staff"}', now(), now())
on conflict (id) do nothing;

insert into auth.identities
  (id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at)
select gen_random_uuid(), u.id,
       jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true),
       'email', u.email, now(), now(), now()
from auth.users u
where u.email in ('admin@fltase3.com', 'staff@fltase3.com')
on conflict do nothing;

-- promote demo accounts through the authorized, audited path
select public.set_role('99999999-9999-9999-9999-000000000001', 'admin');
select public.set_role('99999999-9999-9999-9999-000000000002', 'staff');

-- ---------------------------------------------------------------------------
-- catalogue cut: keep only the 16 products that have real local photography
-- (mirrors migration 20261001000017_catalogue_cut.sql so a fresh reset ends
-- with the same 16-product catalogue as the hosted project)
-- ---------------------------------------------------------------------------
delete from public.products
where slug in (
  'memory-box',
  'self-care-sunday',
  'just-because-mini',
  'anniversary-keepsake',
  'coffee-lovers-set',
  'desk-goals-bundle',
  'sweet-tooth-basket',
  'perfume-pamper-box',
  'exam-stress-kit',
  'movie-night-kit',
  'stitch-teddy',
  'winter-warmth-box',
  'winter-cozy-scarf-mug-set',
  'winter-hot-chocolate-night-kit',
  'winter-thermal-flask',
  'disney-mickey-night-light',
  'disney-stitch-plush-backpack',
  'zootopia-kids-water-bottle',
  'frozen-story-box',
  'frozen-snow-queen-plush',
  'frozen-kids-thermal-flask',
  'thermal-mug-midnight',
  'thermal-mug-rose-gold',
  'thermal-mug-ramadan-crescent',
  'thermal-mug-custom-name'
);

commit;
