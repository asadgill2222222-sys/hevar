# BRAND — Hevar Beauty Salon | مركز هيفار للتجميل, Al Ain (hevar, lead S-261126-SAL-04)

## Brand idea
A luminous Al Ain salon: pearl white and fresh orchid-pink with peony petals and a deep berry accent, softened by carved mashrabiya lattice shadows and pointed arches that nod to the oasis city. All light backgrounds, deep plum-black text.

## Palette: Orchid Pink, Pearl & Berry
| Token | Hex | Use |
|---|---|---|
| pearl | #FFF9FB | main page background, solid hero panel |
| orchid mist | #FBE8F1 | alternating section bands, cards |
| peony | #F6D3E4 | deeper bands, image mats |
| petal | #EDBCD5 | closing band, footer (dark text only) |
| lattice line | #C0709A | DECORATIVE only: mashrabiya lattice pattern, arch outlines, dividers (3.35:1 on pearl) |
| deep berry | #8C2F5E | links, primary button fill, floating WhatsApp icon (text on pearl/orchid/peony only; not on petal) |
| deep plum | #6B2A52 | small eyebrow labels, step numerals, secondary accents |
| ink | #2E1A27 | headings and body text |
| soft ink | #5A3F51 | secondary text, descriptions |

Intent: light, bright and feminine. Pink stays pale and clean, never hot pink; deep berry carries buttons and links; the lattice line is decorative only. Never a dark section. On the petal band use ink, soft ink or deep plum only (deep berry on petal is 4.75:1, still AA, but keep it for large text).

### Contrast (WCAG, calculated)
| Text colour | pearl #FFF9FB | orchid mist #FBE8F1 | peony #F6D3E4 | petal #EDBCD5 |
|---|---:|---:|---:|---:|
| ink #2E1A27 | 15.62 | 13.85 | 11.87 | 9.86 |
| soft ink #5A3F51 | 8.92 | 7.91 | 6.78 | 5.63 |
| deep berry #8C2F5E | 7.53 | 6.68 | 5.72 | 4.75 |
| deep plum #6B2A52 | 9.72 | 8.62 | 7.39 | 6.14 |

- Light label pearl #FFF9FB on deep berry #8C2F5E button / floating WhatsApp icon: 7.53:1
All text pairs are above 4.5:1 (lowest 4.75:1). Decorative lines are under 3.5:1 on the light surfaces, so they are never used for text.

## Typography (self-hosted)
- Display: **Gilda Display** (graceful, light, classical display serif; large headings, one short italic-feel accent word set in the same face).
- Body and UI: **Red Hat Text** (warm, highly legible sans, 16px minimum on phones).
- Arabic: **Amiri** (classical Naskh) for مركز هيفار للتجميل, subset to the glyphs used, wrapped in a `dir="rtl"` span, with a check that the letters join. Use it as a quiet secondary line under the Latin name (header lockup and footer), never in the hero headline.

## Layout signature: "Mashrabiya and the pointed arch"
- Image frames: portrait images with a pointed ogee-arch top (CSS clip-path), a thin lattice-line outline and a soft peony mat behind. Not round-top, not oval, not scalloped.
- A very light mashrabiya geometric pattern (inline SVG, 8-point star lattice, CSS only, under 2KB) tints the orchid-mist bands and the closing band; decorative only.
- Home hero: 100svh bright pearl salon image; Gilda Display name with the small Arabic line, one short line, all on a solid pearl panel at the bottom centre with a pointed arch top edge, plus a quiet "Our story" link. No WhatsApp or rating in the hero.
- Services index: on phones a vertical stack of six arch-topped cards, image above and name on a pearl strip below (row at least 44px tap area); a 3-column grid on desktop.
- Process: zig-zag 4:5 images with text beside on desktop, stacked image-first on phones; deep plum step numerals inside tiny eight-point stars.
- Closing: petal band with the lattice pattern; WhatsApp, call, a "Read our reviews on Google" link and map; "Book online" link to the salon’s booking page.

## Brand story (verified facts only)
Hevar Beauty Salon (مركز هيفار للتجميل) is a women-only beauty salon in Al Mu'tarid, Al Ghail, Al Ain. The site presents it as a warm place for hair, colour, bridal and henna, nails, facials and threading, with every detail confirmed by message. Visitors can message the salon on WhatsApp, call 050 216 1150, book online, or find it on Google Maps.

Verified: name (English and Arabic), area (Al Mu'tarid, Al Ghail), city Al Ain (Abu Dhabi emirate), phone 050 216 1150 (WhatsApp NOT yet confirmed by owner), Maps link, booking page (listing says women only).
The closing section links to “Read our reviews on Google”. The site omits the numeric rating by choice.
Do NOT use: no founder names, years, prices, hours, awards, client numbers, quotes, specialities, licence/permit. No product or treatment brand names (the booking listing includes some; leave them out).

## Pages (14)
Home, Services index, the six service pages, Our process, Products & care, Style inspiration, About, FAQ & book, Contact.

## Services to feature (6 pages)
Source: **Salon booking listing, loaded and read 10 Dec 2026; categories only, no prices, no brand names.**
1. Hair (cuts, styling, treatments, extensions)
2. Hair colour (highlights, toning, root touch-up)
3. Bridal, makeup & henna (hair-and-makeup packages, bridal henna)
4. Nails (manicure, pedicure, gel, nail art, extensions)
5. Facials & hammam (deep-cleansing and hydra facials; hammam; massage is listed on the booking page, mention as "ask us")
6. Threading & brows (threading, brow tint, hair removal)
Also listed on the booking page, mention on the Services index only: waxing, makeup, kids' styles, home service (ask us on WhatsApp).
Image slot map: svc-hair, svc-colour, svc-bridal, svc-nails, svc-facials, svc-threading.
