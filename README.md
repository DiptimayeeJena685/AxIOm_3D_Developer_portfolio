# AXIOM — Interactive Developer Portfolio

A complete, original dark-futuristic portfolio starter built with Next.js App Router, React, TypeScript, Three.js and React Three Fiber. The 3D hero is generated procedurally; no paid model, remote image, remote font or proprietary design asset is required.

## Preview

![AXIOM desktop hero](docs/desktop-preview.png)

[Mobile preview](docs/mobile-preview.png) · [Full-page preview](docs/full-page-preview.png)

## Quick start (Windows or macOS/Linux)

1. Install **Node.js 20.9+** (a supported LTS release is recommended) from https://nodejs.org.
2. Extract this ZIP and open the `axiom-portfolio` directory in Visual Studio Code or your editor.
3. Open the integrated terminal and run:

```bash
npm ci
npm run dev
```

4. Visit http://localhost:3000.

For a production build:

```bash
npm run typecheck
npm test
npm run build
npm start
```

## What is included

- Responsive one-page portfolio: Home, About, Skills, Projects, Journey, and Contact.
- Interactive real-time Three.js hero: procedural knot and orbit geometry, pointer response, drag-to-rotate, animated particle field and lighting.
- Reduced-motion preference support, pause/resume, an alternate ice-blue accent theme, and a static fallback if WebGL is unavailable.
- GSAP scroll entrances, Framer Motion interactions, and interactive skill categories.
- Three honest case-study routes describing the actual portfolio and its two built-in studies.
- Validated contact form with React Hook Form and shared Zod validation.
- Next.js metadata, semantic navigation, skip link, and keyboard focus styles.
- Local fonts, custom graphics, responsive CSS, and Tailwind CSS configuration (custom component styling uses CSS design tokens).
- Unit tests, Playwright browser tests, and a GitHub Actions verification workflow.

## Make it your own

The portfolio intentionally does **not** claim a real identity, employer, degree, job dates, skill proficiency percentages, social links, or résumé you haven't supplied.

Edit `src/data/portfolio.ts`:

| Field | What to add |
| --- | --- |
| profile.name | Your full name |
| profile.role | Your actual professional role |
| profile.headlineLead / headlineTail / headlineAccent / tagline / about | Your verified introduction |
| profile.email / location | Contact details you want public |
| profile.resumeHref | Add your actual PDF under `public/` and configure the path |
| socials | Your actual GitHub, LinkedIn, etc. URLs |
| projects | Verified project details and links |
| timeline | Actual employment, education and milestone entries |
| skillGroups | The areas you can confidently demonstrate |

The existing case studies describe working features of this exact codebase. Replace or extend them with your real work. Add your own images in `public/images/` and 3D models in `public/models/` if desired.

Brand and SEO metadata are in `src/app/layout.tsx`; the home hero is in `src/components/sections/Hero.tsx`; the favicon is `src/app/icon.svg`; theme tokens are in `src/app/globals.css`.

## Enable actual contact email delivery

Without credentials, the contact form validates inputs and copies the prepared message. It never claims to have sent an email. To enable delivery through Resend:

1. Create and verify a sender/domain in your Resend account.
2. Copy `.env.example` to `.env.local`.
3. Set `RESEND_API_KEY`, `CONTACT_FROM` and `CONTACT_TO`. Use your authorized sender address and own recipient address.
4. Restart the dev server or redeploy.
5. Test sending to your own address and configure production rate limiting or bot protection at your hosting edge before making email sending public.

The server route validates request bodies, rejects excess data, checks a honeypot field and keeps the provider key server-side. Provider delivery is not verified by the starter project because account credentials were not provided. Do not commit `.env.local`.

## Folder structure

```text
src/
  app/
    api/contact/        Contact API
    projects/[slug]/   Case-study routes
    about/             Redirect to About section
    projects/          Redirect to work section
    contact/           Redirect to contact section
    page.tsx           Home page
    layout.tsx         Shared root and metadata
    globals.css        Theme and responsive styling
  components/
    3d/                Dynamically loaded R3F scene
    layout/            Navbar, footer, preferences
    sections/          Home / About / Skills / Work / Journey / Contact
    ui/                Cards, visuals, headings and animations
  data/portfolio.ts    Editable portfolio content
  lib/contact.ts       Shared validation
  types/portfolio.ts   Data types
public/                 Your static assets
tests/                  Unit tests
e2e/                    Browser tests
```

## Verify the portfolio

```bash
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production server itself. Run browser tests without contact credentials to exercise preview mode. Use the existing `CHROMIUM_EXECUTABLE` environment variable if you need to use a locally installed browser binary.

Before publishing:
- Replace the editable fields with verified personal information.
- Check links, résumé, contact delivery and project details.
- Test keyboard navigation, mobile devices, reduced motion and WebGL fallback.
- Run the checks above and review dependencies for current security updates.

## Deploy to Vercel

1. Initialize a Git repository in this folder, make a commit, and push to your own GitHub repository.
2. Import that repository into Vercel and select the Next.js framework preset.
3. If you want contact delivery, add the three environment variables from `.env.example` to your deployment settings. Otherwise email delivery remains disabled and copy mode works.
4. Deploy and test the resulting URL before adding it to your CV or publishing your custom domain.

The source is supplied locally; no GitHub repository, domain or cloud deployment has been created for you.

## Design decisions

The project uses an original AXIOM visual identity rather than reproducing the example sites. It uses procedural geometry so it is interactive and lightweight; project-card artwork illustrates actual features rather than impersonating client screenshots. The journey section starts with a real portfolio milestone and is ready for verified work/education entries.
