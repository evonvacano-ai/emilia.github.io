# SPEC: Emilia's Personal Website

Status: specification only. The website has not been built yet.

## 1. Purpose and audience

- **Audience:** friends, family and the general public.
- **Main goal:** make it easy for visitors to contact Emilia.
- **Secondary goal:** show a small set of projects (4 to 8).
- **Tone:** friendly, personal, short sentences.

## 2. Content

Single page (`index.html`) with four sections in this order. Values marked **TBD** are placeholders that Emilia must supply before launch.

### Home (hero)
- Name: Emilia **(TBD: full name as it should appear)**
- One-line tagline **(TBD)**
- Call-to-action button that scrolls to Contact ("Get in touch")

### About
- Short bio, 2 to 4 sentences **(TBD)**
- Optional photo **(TBD)**, with meaningful `alt` text

### Projects
- 4 to 8 cards in a responsive grid
- Each card has: title, one- or two-sentence description, link
- Project list **(TBD)**; use clearly marked placeholder cards until real ones exist
- Project links may be external (absolute URLs are fine for external sites; see section 5)

### Contact
- Email link (`mailto:`) **(TBD: address)**
- Social links **(TBD: which networks and URLs)**
- No contact form

## 3. Design

- **Style:** minimal and clean, with generous whitespace and simple typography.
- **Theme:** light only. No dark mode and no theme toggle.
- **Colors:** white or near-white background, dark gray text, one restrained accent color **(TBD)**. Define all colors as CSS custom properties in `:root`.
- **Typography:** system font stack only (no web fonts). Comfortable line length (about 65 characters) and a clear heading hierarchy.
- **Layout:** mobile-first and responsive. Sticky top navigation. Content column centered with a maximum width.
- **Accessibility:**
  - Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`)
  - Text contrast of at least WCAG AA
  - Visible focus styles
  - Skip-to-content link
  - `alt` text on every meaningful image
  - Full keyboard operability
  - Honor `prefers-reduced-motion`

## 4. Behavior (JavaScript)

All in `js/main.js`, vanilla JS, no libraries.

1. **Smooth scroll:** nav links scroll smoothly to their section (CSS `scroll-behavior: smooth`, disabled under reduced motion).
2. **Active nav highlight:** an `IntersectionObserver` marks the nav link of the section currently in view with `aria-current="true"` and an active style.
3. **Mobile menu toggle:** a hamburger button shows or hides the nav on small screens, updates `aria-expanded`, and closes after a link is chosen or on `Escape`.
4. **Scroll fade-in:** sections and cards fade and slide in once as they enter the viewport (`IntersectionObserver`). With reduced motion, content is shown immediately. Without JavaScript, content must still be visible.

## 5. Technical approach

- Plain HTML, CSS and JavaScript. No framework, no build step, no package manager.
- Files live in this folder (repo root):

```
index.html        start page
css/style.css     all styles
js/main.js        all behavior
images/           photo and project images
```

- **Relative paths for all links and images** (per `CLAUDE.md`), for example `css/style.css`, `images/me.jpg`, `#about`. Links to other websites (social profiles, external projects) are the only exception, since they must be absolute URLs.
- Hosted on GitHub Pages from `main`; `index.html` at the root is the entry point.
- Works by opening `index.html` directly in a browser.
- Images optimized for the web, with `width` and `height` set and `loading="lazy"` below the fold.
- Each page includes `<meta name="viewport">`, a `<title>`, and a meta description.

## 6. Must NOT be on the site

- No home address, phone number or birthday.
- No other exclusions were requested. The email address is public by design, so it can be picked up by spam bots; that is accepted.

## 7. Open items for Emilia

- Full name and tagline
- Bio text and optional photo
- Project list (4 to 8: title, description, link)
- Email address and social links
- Accent color

## 8. Acceptance checklist

- [ ] `index.html` opens as the start page with Home, About, Projects and Contact.
- [ ] Layout works at phone, tablet and desktop widths.
- [ ] Smooth scroll, active nav highlight, mobile menu and fade-in all work.
- [ ] Everything is usable with keyboard only and with reduced motion enabled.
- [ ] Content is visible with JavaScript disabled.
- [ ] All internal links and image paths are relative and none are broken.
- [ ] No address, phone number or birthday appears anywhere.
- [ ] No external libraries, fonts or trackers are loaded.
