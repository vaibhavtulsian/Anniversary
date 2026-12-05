# 25 Years of Us — 25th Silver Wedding Anniversary Invitation Website

A mobile-first, single-page digital invitation website built for Rajesh & Sunita's 25th (silver) wedding anniversary, engineered strictly to the specifications in the Product Requirements Document (PRD v0.2).

---

## ✨ Features Implemented

### 1. Opening Experience (Must-Have F1 & S4)
- **Sealed Envelope Screen**: Full-screen luxury card in couple's palette with monogram `R & S`.
- **Interactive Wax Seal**: Muted red wax seal with "25 YEARS" emblem, subtle pulse animation, and keyboard accessibility (Enter / Space).
- **Audio Feedback**: Soft harmonious chime on seal break powered by the Web Audio API.
- **Ambient Music (S4)**: Web Audio meditative drone / sitar harmony loop with visible mute/unmute control in the top bar.
- **Session Memory**: Uses `sessionStorage` so returning guests do not have to open the seal again on every page reload (with a "Re-seal Envelope" button in the footer).
- **Elderly / Fast Access**: Visible "Open Invitation" button and "Skip to celebration details" link.

### 2. Hero Section & Countdown (Must-Have F2 & Should-Have S2)
- **Hero Reveal**: Couple's names ("Rajesh & Sunita"), celebration milestone ("25 Years of Us"), celebration cities and dates.
- **Personalized Guest Links (S2)**: Visiting with `?guest=sharma-family` or `?guest=Rajesh+and+Priya&count=3` greets the guest warmly by name and pre-populates the RSVP form!
- **Live Countdown**: High-contrast display numbers in pumpkin tone counting down days, hours, minutes, and seconds until the celebration begins on 21 February 2027 (18:00 IST), stopping automatically with a celebration message.
- **Muhurat Badge**: Highlights the exact auspicious Mangal Path muhurat on Monday 22 February at 1:20 PM IST.

### 3. The 25-Year Journey Timeline (Must-Have F3 & PRD Section 4)
- **10 Core Chapters**:
  1. *Before Us (1978–1999)*: Split screen childhood portraits (4:5).
  2. *How We Met (2001)*: Landscape winter meeting.
  3. *The Match & The Promise (Late 2001)*: Family blessings and shagun.
  4. *The Wedding Day (22 February 2002)*: Original wedding photo.
  5. *Our First Home (2003)*: Small apartments, big optimism.
  6. *New Arrivals (2004 & 2007)*: Aman and Rhea, square portraits.
  7. *Trips & Traditions (2010–2016)*: Sunday dosas, train journeys, festivals.
  8. *The Hard Years (2017–2019)*: Resilience and holding hands tighter.
  9. *Milestones & Wings (2020–2025)*: Graduations and silver streaks.
  10. *Today: 25 Years of Grace (2027)*: Recent portrait and invitation to celebrate.
- **Progress Rail**: Slim sticky progress indicator tracking scroll position and showing the year counter dynamically climbing.
- **Family Quotes**: Authentic quotes per chapter (e.g., *"Dad always burned the first dosa..."*).

### 4. Then & Now Photo Comparison (Should-Have S5)
- Interactive split slider allowing guests to drag and compare the original 2002 wedding portrait with the 2027 silver jubilee photo.

### 5. Celebration Details & Schedule (Must-Have F4 & F5)
- **Day 1: Sunday 21 Feb 2027 (6:00 PM onwards)**
  - Event: Silver Eve — Dinner Party & Musical Night
  - Venue: Aangan Resort, Mandawa
  - Dress Code: Indo-Western / Festive Cocktail
- **Day 2: Monday 22 Feb 2027 (1:20 PM IST exact Muhurat)**
  - Event: Auspicious Mangal Path & Mahaprasad Lunch
  - Venue: Manglam Residency, Agarsan Circle, State Hwy 8, Jhunjhunu 333001
  - Dress Code: Traditional Indian / Ethnic Elegance
- **Calendar Integration**:
  - Direct Google Calendar web link with pre-filled details.
  - One-click `.ics` file download (compatible with Apple Calendar, Outlook, and mobile calendars).
- **Google Maps Links**: Direct navigation links for both venues.

### 6. Venue & Travel Guide (Must-Have F5 & PRD Section 1a, 5.6)
- **Distance Advisory**: Clear notification that the venues are ~25 km apart (~35–40 minutes drive via State Hwy 8) with coordinated guest shuttle info.
- Travel options covered: By Air (Jaipur JAI / Delhi DEL), By Train (Jhunjhunu JJN station), By Road & Parking, and Accommodation arrangements.

### 7. RSVP System & Host Spreadsheet Export (Must-Have F6 & F7)
- Form fields: Full name, Attendance (Yes/No), Number of guests, Attending events checkboxes, Dietary preferences (Pure Veg, Jain Veg, Standard), Arrival & departure dates, Phone/WhatsApp number, Special notes.
- Submissions saved locally in `localStorage`.
- Immediate confirmation screen with response summary and ability to edit.
- **Host Portal**: "Export RSVPs (CSV)" button generates a clean spreadsheet file containing all submissions.

### 8. Wishes Wall (Should-Have S1)
- Interactive guestbook allowing family and friends to post blessings and memories.
- Displays author name, relationship, and heartfelt message.
- Pre-seeded with family blessings.

### 9. Photo Keepsake Gallery (PRD Section 5.9 & 7a)
- 12 placeholder slots with accessible Lightbox modal (keyboard ESC/arrow navigation, previous/next controls, and captions).

### 10. FAQ Accordion (Should-Have S6)
- Details about venue distance (~25 km), dress code, late February Rajasthan weather (24–27°C day, 12–15°C cool nights), child friendliness, and stay.

### 11. Bilingual Language Switch (Should-Have S3)
- Instant toggle between **English** and **हिन्दी (Hindi)** with complete translations for every chapter, schedule, muhurat time, and form labels.

### 12. Design Palette & Tokens (PRD Section 8)
- Muted red (`#9A4543`): Headings, seal, buttons, links, progress rail.
- Deep red (`#6F2F2F`): Button hover, text on light tints.
- Warm oat (`#EFE6D3`): Page background, section bands.
- Pale oat (`#F7F1E4`): Cards, forms, photo frames.
- Burnt pumpkin (`#D2782F`): Year counter, dividers, "25" motif, countdown numbers.
- Dark cocoa (`#3A2A26`): High-contrast readable body text.

---

## 📁 File Structure

```text
.
├── index.html       # Semantic, accessible mobile-first HTML5 markup
├── style.css        # CSS variables, animations, responsive rules (360px–1440px)
├── script.js        # Controller: Audio synth, timer, timeline, RSVP, CSV export
├── data.js          # Centralized configuration & bilingual dictionaries
├── og-preview.svg   # 1200x630 Open Graph share preview card
└── README.md        # Documentation and deployment instructions
```

---

## 🚀 How to Customize Content

All text, dates, chapter titles, quotes, and photo labels live in `data.js`.
To customize the names or photos, simply edit `data.js` without touching HTML or CSS layout!

### Replacing Placeholder Photos
Every photo has a reserved slot with the specified aspect ratio (e.g., 3:2, 4:5, 16:9). To insert real photos, replace the `.photo-slot` contents with standard `<img>` tags pointing to WebP images under 300 KB.

---

## 🌐 Deploying to Cloudflare Pages (PRD Section 9)

1. Push this directory to a GitHub repository or upload directly via the Cloudflare Pages dashboard:
   - Framework preset: `None` (Static HTML)
   - Build command: `None`
   - Output directory: `.`
2. The site will deploy instantly to `your-subdomain.pages.dev` with zero build steps and lightning-fast loading!
