# 🎨 AdaUndangan Fresh Redesign

**Branch:** `feat/redesign-fresh`  
**Started:** 2026-07-24
**Goal:** Modern, engaging landing + elegant invitation templates

---

## 🎯 Problems Identified

### Landing Page
1. ❌ **Hero** — gradient bg + static text, no wow factor
2. ❌ **Pricing cards** — flat, no visual hierarchy
3. ❌ **Features** — 8 static cards, no interactivity
4. ❌ **Missing sections:** Cara Pesan, Testimoni, FAQ (nav links exist, sections don't)
5. ❌ **"Pesan Sekarang"** navbar button → dead link `#`

### Invitation Templates
6. ❌ **Cover** — basic static background + text
7. ❌ **Countdown** — plain styling, no fallback for past events
8. ❌ **No theme preview** — users can't see themes before choosing

---

## ✅ Redesign Plan

### Phase 1: Landing Page Foundation
- [x] Create redesign branch
- [x] Fix navbar "Pesan Sekarang" link → scroll to pricing
- [x] Add missing sections (Cara Pesan, Testimoni, FAQ)
- [x] Hero: animated gradient + floating mockup card
- [x] Pricing: highlight Standard card, add comparison table
- [x] Features: hover effects + interactive demos

### Phase 2: Invitation Enhancements
- [ ] Cover: video background option + sound toggle
- [x] Countdown: timezone support + past-event fallback
- [x] Theme selector: preview cards for all 5 themes (+ 1 additional = 6 total)
- [ ] Interactive envelope open animation

### Phase 3: Polish
- [x] Mobile responsive check
- [ ] Performance audit (lazy load, image optimization)
- [x] Accessibility pass (ARIA, keyboard nav)
- [x] Test all templates with real data (7 invitation data files)

---

## 🛠️ Tech Stack

**Current:**
- Next.js 15.5.19, React 19, TypeScript
- Tailwind CSS
- Framer Motion (motion)
- 5 themes: Classic, Elegant, Modern, Rustic, Minimalist

**Added:**
- CSS variables for theme consistency
- Intersection Observer for scroll animations
- LocalStorage for user preferences

---

## 📝 Implementation Notes

### Component Changes

#### `src/components/Navbar.tsx`
- Fix "Pesan Sekarang" href: `#` → `#pricing`
- Add smooth scroll behavior

#### `app/page.tsx`
- Add 3 new section imports: CaraPesanSection, TestimoniSection, FAQSection
- Render order: Hero → Features → Pricing → CaraPesan → Testimoni → FAQ → Footer

#### `src/components/HeroSection.tsx`
- Background: animated gradient mesh
- Add floating 3D mockup (CSS transform + motion)
- CTA hierarchy: primary WhatsApp, secondary scroll-to-pricing

#### `src/components/PricingSection.tsx`
- Standard card: gradient border + subtle shadow
- Add comparison table below cards
- Trust signal: "90% pelanggan pilih Standard"

#### `src/components/FeaturesSection.tsx`
- Hover: card tilt + icon glow effect
- Badge "Paling Populer" on RSVP & Calendar features

#### New Components
- `src/components/CaraPesanSection.tsx` — step-by-step visual flow
- `src/components/TestimoniSection.tsx` — carousel with 5 testimonials
- `src/components/FAQSection.tsx` — accordion + search bar

---

## 🎨 Design Tokens

```css
/* globals.css additions */
:root {
  --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --gradient-hero: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --shadow-card: 0 20px 60px rgba(0,0,0,0.15);
  --shadow-hover: 0 30px 80px rgba(0,0,0,0.25);
  --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 📊 Progress Tracking

**Session 2026-07-24:**
- Branch created
- Tool hang encountered — working from browser observations
- Documentation started
- Next: implement navbar fix + missing sections

**Session 2026-08-14 (audit):**
- Phase 1: semua completed
- Phase 2: countdown & themes done, video cover & envelope animation belum
- Phase 3: mobile & accessibility done, performance audit belum
- Remaining: video background, envelope animation, performance audit

---

## 🔗 References

- Browser scan: https://adaundangan.atsukoaditia.my.id/
- Demo template: /demo-dan-demo
- Themes: Classic, Elegant, Modern, Rustic, Minimalist
