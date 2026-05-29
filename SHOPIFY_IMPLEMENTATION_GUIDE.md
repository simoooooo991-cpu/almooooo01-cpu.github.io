# Paws & Miles — Shopify Homepage Implementation Guide

This guide explains how to recreate the prototype homepage inside the **Shopify Theme Editor** (works with Dawn or any Online Store 2.0 theme). It is organized section-by-section, top to bottom.

---

## 0. Global Brand Setup (Theme Settings)

**Online Store → Themes → Customize → Theme settings**

### Colors (create color schemes)
| Token | HEX | Use |
|---|---|---|
| Primary Navy | `#10233F` | Headings, buttons, footer |
| Deep Accent | `#0B1A2E` | Footer background, dark CTA |
| Warm Cream | `#F7F1E6` | Page background |
| Sage Green | `#7FA37B` | Monthly plan, secondary accents |
| Soft Gold | `#E8C75A` | VIP, annual plan, highlights |
| Clean White | `#FFFFFF` | Cards |

Create 3 color schemes:
- **Scheme 1 (Cream):** bg `#F7F1E6`, text `#10233F`, button `#10233F`/text cream.
- **Scheme 2 (Navy):** bg `#10233F`, text `#F7F1E6`, button `#E8C75A`/text navy.
- **Scheme 3 (Card):** bg `#FFFFFF`, text `#10233F`.

### Typography
- **Headings:** Playfair Display (Theme settings → Typography → Heading font). If unavailable, use a serif and load Playfair via a custom font in `theme.liquid`.
- **Body:** Manrope (Body font).

### Buttons & corners
- Corner radius: large (`20px` cards, fully rounded / pill buttons).
- Button style: solid, navy primary.

---

## 1. Announcement Bar
- **Section:** Header → Announcement bar (or "Announcement bar" section).
- **Text:** `Gentle care routines for dogs and cleaner homes.`
- **Style:** Navy background, cream text, centered.

## 2. Header
- **Section:** Header.
- **Logo:** text logo `Paws & Miles` (or upload SVG with paw mark). Use Scheme 1 (cream/transparent), sticky on scroll.
- **Menu (Navigation → Main menu):**
  - Shop Care Boxes → `/collections/care-boxes`
  - Monthly Plans → `/pages/monthly-plans`
  - Annual Plans → `/pages/annual-plans`
  - VIP Care Club → `/pages/vip-care-club`
  - Find Your Dog's Routine → `/pages/find-your-routine`
  - FAQ → `/pages/faq`
  - Contact → `/pages/contact`
- Add a primary button "Shop Care Boxes" (if your header supports a CTA), else keep in menu.

## 3. Hero Section
- **Section:** "Image with text" or a custom "Rich text + image" / "Slideshow" with one slide.
- **Layout:** two columns (text left, image right). On mobile it stacks.
- **Heading:** `Care That Fits Your Dog's Life.`
- **Body:** `Premium dog care boxes for clean paws, fresh homes, gentle grooming, and simple everyday routines.`
- **Buttons:** Primary `Shop Care Boxes` (navy), Secondary `Find Your Dog's Routine` (outline navy).
- **Image:** upload the 3D care-box mockup (PNG with soft shadow). Set background to cream scheme.
- *Tip:* For the floating chips ("VIP Care Card", "5 Care Routines"), use a custom Liquid block or just keep the single hero image — both look premium.

## 4. Trust / Benefit Bar
- **Section:** "Multicolumn" with 4 columns (Scheme: Card/white).
- Each column = icon + title + short text:
  1. **Gentle Daily Routines** — Simple, repeatable care steps for everyday life.
  2. **Clean Paws** — Wipe away mud after every walk for cleaner floors.
  3. **Fresh Homes** — Keep fabrics, floors and rooms smelling fresh.
  4. **Thoughtfully Prepared Boxes** — Each box curated and packed with care.
- Use line icons (sage). Rounded white cards with soft shadow.

## 5. Our 5 Care Boxes
- **Section title:** `Choose Your Dog's Care Routine`
- **Subtitle:** `Five simple care boxes built for clean paws, fresh homes, gentle grooming, and everyday dog care.`
- **Best practice:** create a **Collection** "Care Boxes" with 5 products, then use a **Featured collection** section (3 columns).
- For full control of "Best for" + "What's inside", use **Multicolumn** or a custom product card showing metafields.
- Each card shows: icon, name, description, *Best for*, *What's inside*, and a **Buy Once** button (links to the product page / adds one-time variant).
- **IMPORTANT:** Only the **Buy Once** button goes inside each box card. Do **not** put Monthly/Annual inside box cards.

The 5 boxes:
| Box | Description | Best for | Inside |
|---|---|---|---|
| Clean Paws Box | Muddy walks, daily paw cleaning, cleaner floors | Active dogs, rainy days, daily walks | Paw wipes, gentle foam, care card |
| Fresh Home Box | Pet odors, fabrics, floors, fresher home | Owners wanting a cleaner-smelling home | Deodorizing spray, wipes, hair remover |
| Gentle Grooming Box | Between-bath cleaning, coat freshness | Dogs needing care without full baths | Waterless shampoo, brush, wipes |
| Sensitive Care Box | Softer daily routine, gentle products | Dogs with delicate care needs | Hypoallergenic wipes, gentle foam, balm |
| Senior Comfort Box | Easy, calm care for older dogs | Senior dogs, low-stress grooming | Soft wipes, balm, care essentials |

## 6. Subscription Plans (directly below the 5 boxes)
- **Section:** "Multicolumn" / two custom cards.
- **Title:** `Prefer a routine plan?` · **Subtitle:** `Choose monthly or annual care after selecting your box.`
- **Card 1 — Monthly Subscription** (sage scheme): badge `Most Popular`, text + button `View Monthly Plans` → `/pages/monthly-plans`.
- **Card 2 — Annual Subscription** (gold accent border): badge `Best Value`, text + button `View Annual Plans` → `/pages/annual-plans`.
- Implement real subscriptions with **Shopify Subscriptions app** (selling plans) once design is approved.

## 7. VIP Care Club
- **Section:** "Image with text" / custom rich-text on a **Navy** scheme with gold accents.
- **Heading:** `Join the VIP Care Club`
- **Text:** `Buy 4 eligible paid boxes and get your 5th Starter Box free. Use the same email at checkout so we can track your VIP progress.`
- **Button:** `Learn More` (gold) → `/pages/vip-care-club`.
- Optional progress visual = 4 gold check tiles + 1 dashed "FREE" tile (custom Liquid blocks).

## 8. How It Works
- **Section:** "Multicolumn", 4 columns, cream/white cards.
- Steps: `01 Choose your box` · `02 Pick your plan` · `03 We prepare your routine` · `04 Delivered to your door`.
- Use large gold step numbers (Playfair).

## 9. Find Your Dog's Routine
- **Section:** "Rich text" centered on cream gradient.
- **Heading:** `Not sure which box fits your dog?`
- **Text:** `Answer a few simple questions and find the care routine that matches your dog's lifestyle.`
- **Button:** `Find Your Dog's Routine` → `/pages/find-your-routine` (build the quiz later with a quiz app).

## 10. FAQ Preview
- **Section:** "Collapsible content" (accordion), 4 rows on white cards:
  - What is inside each care box?
  - Can I buy once?
  - How do monthly and annual plans work?
  - How does the VIP Care Club work?

## 11. Final CTA
- **Section:** "Rich text" / "Image with text" on a **Navy gradient** scheme.
- **Heading:** `Start with one simple care routine.`
- **Text:** `Explore care boxes, choose your plan, and build a cleaner everyday routine for your dog and home.`
- **Button:** `Shop Care Boxes` (gold) → `/collections/care-boxes`.

## 12. Footer
- **Section:** Footer with menu blocks (deep navy `#0B1A2E`, cream text, gold group labels).
- Columns / links:
  - **Brand:** About Paws & Miles, Shop Care Boxes, VIP Care Club, Find Your Dog's Routine
  - **Plans:** Monthly Plans, Annual Plans, FAQ, Contact
  - **Support:** Shipping Policy, Returns & Refunds, Track Your Order
- Bottom bar: copyright + tagline.

---

## Spacing & Style Rules (keep it premium)
- Generous vertical padding between sections (≈ 80–110px desktop, 56px mobile).
- Card radius ~20px; pill buttons; soft shadows (`0 8px 30px rgba(16,35,63,.12)`).
- Max content width ~1200px, centered, with 20–32px side padding.
- Avoid: fake reviews, fake discounts, medical claims, cheap stock product photos.
- Mobile-first: every section stacks to single column; buttons go full-width.

## Recommended Apps
- **Shopify Subscriptions** (monthly/annual selling plans).
- A **quiz app** (e.g., for "Find Your Routine").
- **Metafields** for "Best for" and "What's inside" on each box product.
