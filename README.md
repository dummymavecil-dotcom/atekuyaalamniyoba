# Ate, Kuya, Alam Niyo Ba?

![Primary logo](assets/logos/logo-primary.png)

A youth social-good IMC campaign on responsible social media use. Online grooming of Filipino minors often looks like friendship, and kids rarely report to adults or hotlines — they tell a **kuya** or **ate** first. This system equips those 17–24-year-olds to spot red flags and respond calmly, so they become the safe first person: the **Sandalan**.

Everything should feel like one caring older sibling on chat: calm, warm, Taglish, a little playful. Never a teacher. Never a warning poster.

## Before you build — ask

1. **Which mode?** Glow in the Dark (Awareness, stats, serious) or Mint Mist (Conversion, warm, protective).
2. **Which phase?** Awareness (“Spot the Shift”), Engagement (“Red Flag o Safe?”, “Usapang Bunso”, Campus Tour, Respawn Point) or Conversion (Safe Exit Playbook, Certified Sandalan).
3. **Is it a post or a document page?** Posts get tilted headlines; brand book, deck and document pages stay straight.
4. **Does it discuss grooming?** Then it must carry MAKABATA Helpline 1383.

## Content fundamentals

**Voice:** caring older sibling — calm, warm, Taglish, a little playful. Light, never jokey about harm.

**Signature lines:** “Ate, Kuya, alam niyo ba?” · “Buti sinabi mo sa’kin.” · “Hindi mo ’to kasalanan.” · “Ikaw ang sandalan.” · “Alam niyo na.”

| Do — the sandalan reply | Don’t — the panic reply |
| --- | --- |
| Uy, sino ’yang lagi mong kausap? | Bakit ka nakikipag-usap sa hindi mo kilala?! |
| Buti sinabi mo sa’kin. | Sabi ko na sa’yo eh! |
| Hindi mo ’to kasalanan. | Kasalanan mo ’yan, nag-reply ka pa kasi. |
| Save natin ’yung chats, tapos block. | I-delete mo na lahat, kalimutan mo na. |

- Bunso = the younger teen (12–16). Kuya/ate = the audience (17–24). Sandalan = someone you lean on.
- Sentence case for body and subheads; UPPERCASE only for headlines and micro-captions.
- No caps-lock panic, no exclamation stacks, no emoji in designed text (use the icons).

## Content safety rules (non-negotiable)

1. **Never depict abuse or a predator.** No real grooming chats or screenshots of real people. Only fictional, general red flags: “Private na lang tayo,” “’Wag mo sabihin sa parents mo.” No puppet-master hands or predator stand-ins.
2. **No identifiable minors.** Imagery shows older youth (17+), hands, silhouettes or backs. Bunso is implied, never shown face-on.
3. **No victim-blaming.** Bunso is never “careless.” The kuya/ate is always the hero.
4. **Always carry the helpline.** Every asset that discusses grooming shows **MAKABATA Helpline 1383** (`HelplineCard`, or 1383 in the footer).

## Visual foundations

Two moods from one system — the color themes in `tokens.json`:

- **Glow in the Dark** (`dark`, primary): `ink-black` / `bubble-charcoal` grounds, one Mint Glow light beam from above, glow, grain. Awareness, stats, serious messages. Cinematic, never horror.
- **Mint Mist** (`light`): `sea-mist` / white grounds, misty white haze, soft foreground blur. Conversion and warm, protective messages.

**Color ratios.** Dark: Ink/Charcoal 70 · Deep Teal 15 · Mint 10 · White 5. Light: Sea Mist/White 70 · Charcoal 15 · Mint 10 · Mint Deep 5. `signal-red` is outside the ratios: red-flag icon only, ≤5%.

**Signature gradient:** `deep-teal` 0% → `mint-glow` 55% → `sea-mist` 100%. For beams, glow floors and 1–2 headline words — never a wash behind body copy.

**Accessible pairings:** Mint Glow on Ink 12.1:1 · White on Charcoal 16.3:1 · Charcoal on Sea Mist 14.0:1 · Charcoal on Mint Glow 10.5:1 · White on Deep Teal 12.5:1 · Mint Deep on Sea Mist 4.6:1. **Fails:** Mint Glow on Sea Mist 1.3:1, Mint Glow on white 1.6:1 — on light grounds emphasise with `accent` (Mint Deep) instead.

**Type.** Open Sauce superfamily (OFL), files in `fonts/`:
- **Open Sauce Sans** Black/ExtraBold/Bold — headlines (UPPERCASE, stacked, mixed scale, leading 0.84–0.9) and subheads (sentence case).
- **Open Sauce One** Regular/Medium/SemiBold — body, chat text, captions; micro-captions SemiBold UPPERCASE +16% tracking.
- **Open Sauce Two** Bold/Black — stat numerals, Trust Meter %, scores, page numbers.

**Headline tilt:** `tilt-post` (−5°, range −4° to −6°) on social posts, filters, posters and wallpapers only. Brand book, deck and document pages: straight.

**Layout.** 16:9 pages 1920×1080 with `space-page` (120px) margins, page number bottom-right in Open Sauce Two, section micro-caption top-left. Posts: 4:5 1080×1350 and 9:16 1080×1920 with `space-post` (64px) safe margins; 9:16 keeps text in the centre 80%, clear of the right UI rail. Carousels carry a swipe cue and “01 / 04” page numbers.

**Shapes.** Everything round comes from the logo bubble: `radius-bubble` (24px) with one `radius-tail` (6px) corner toward the speaker. Buttons and meters are pills (`radius-pill`).

**Depth.** 3D mint objects (see the 3D Objects assets) float with `shadow-float`. One sharp hero object, the rest blurred and cropped at edges; 1–3 per layout. Only the flag may be red.

## Logo

Primary lockup: “Ate, Kuya” in black heavy sans above a charcoal reply bubble with “Alam niyo ba?” in white; the tail points up to “Ate, Kuya.” **Use the supplied files only — never redraw or re-type.**

- **Versions:** primary on white/light · reversed mint bubble on dark (hero) · reversed white bubble on dark photos/Deep Teal · one-color black, white, mint, teal for single-ink production. Compact: bubble icon, “?” icon.
- **Clear space:** x = cap height of the “A” in “Ate” (≈ 10% of logo width), all sides.
- **Minimum size:** 160px / 35mm wide; icon 32px / 10mm. Below that use the “?” icon.
- **On photos:** a calm corner; on busy shots add an Ink scrim (bottom 60%, 85% → 0%) or a white mist haze.
- **Misuse:** no stretching, no red bubble, no drop shadows or effects, no rotating or flipping the bubble, no busy photo without a scrim, no re-typing or low-contrast versions.

## Imagery

Monochrome mint duotone, candid, Gen Z, slightly grainy: siblings, barkada, hands holding phones, gaming setups, a shoulder to lean on. Older youth only.

- **Mint Mist recipe:** B&W, lift shadows → gradient map `deep-teal` → `mint-glow` → `sea-mist` → white radial haze 30–50% in one corner → soft foreground blur → grain 3–4%. Silhouettes: teal figure on a mist ground with haze rising at the feet.
- **Glow in the Dark recipe:** B&W → gradient map near-black → `deep-teal` → `mint-glow` → near-white highlights → vignette → one mint beam from above → grain 6–9%.
- Graded examples are in the Photography assets (`L-` = Mint Mist, `D-` = Glow in the Dark). Overlay `grain.png` (Textures) at `mix-blend-mode: overlay`, ~50% opacity.

## Iconography

- **Red flag** (`RedFlagIcon`) — the only red element. **Safe check** (`SafeCheckIcon`) — mint disc, Ink tick.
- **Safe Exit icons** (`SafeExitIcon`) — listen · save proof & block · call for help; 3px line, round caps, usually on a Deep Teal `radius-md` tile.
- **“?” bubble** (`QuestionBubbleIcon`) — compact brand mark.
- No emoji in designed text; no other icon set.

## Components

`window.AlamMoBa` (React 18). Chat: `ChatThread`, `ChatBubble` (`from`, `flag`), `TypingIndicator` (“bunso is typing…”), `SeenReceipt`. Trust: `TrustMeter` (Bukas-Loob Meter with tiers “Ate/Kuya, alam niyo na!” / “Halos alam niyo na!” / “Ate/Kuya, alam niyo ba?”), `SandalanBadge`. Help: `HelplineCard`, `SafeExitIcon`. Display: `Headline` (`tilt` for posts only), `StatSpotlight`. Actions: `Button`.

## Campaign applications (reference)

Instagram carousel 4:5 (cover, stat, red flag, CTA “Save this & send to a kuya/ate”) in both modes · TikTok/Reels cover and end card · “Red Flag o Safe?” head-tilt filter (tilt left = red flag, right = safe) · “Usapang Bunso” chat simulator with Trust Meter and result card · Safe Exit Playbook phone wallpaper · one-tap help card and wallet card · Campus Tour booth (Red Flag Wall, filter booth with ring light, sign-up counter) · gaming convention booth “Respawn Point” · Certified Sandalan pin, die-cut stickers and profile frame · A3 poster and 16:9 pitch deck.

Open items: confirm and cite the 3% statistic and the “73%” comparison figure; fill team name, school and guidance office details.

## Files in this repository

| Folder | What |
| --- | --- |
| `tokens/tokens.json` | All tokens (colors in two themes, type, spacing, radius, shadow, tilt) |
| `tokens/tokens.css` | The same as CSS custom properties + `@font-face` + text-style classes. Set `data-theme="dark"` or `"light"` on a wrapper. |
| `fonts/` | Open Sauce Sans, One and Two (woff2, SIL Open Font License) |
| `assets/logos`, `assets/icons` | Master logo versions and compact icons — use as supplied, never redraw |
| `assets/3d`, `assets/photos`, `assets/textures` | 3D mint objects, graded campaign photos (L- = Mint Mist, D- = Glow in the Dark), grain |
| `components/` | `bundle.js` (React 18, global `window.AlamMoBa`), `bundle.css`, `index.d.ts`, and a README + preview per component |
