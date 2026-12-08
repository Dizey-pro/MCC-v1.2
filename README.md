# Missie Group of Christian Colleges — Chegutu Branch

Official web application for **Missie Group of Christian Colleges — Chegutu Branch** (`Number 1 Warwick Road, Chegutu, Zimbabwe`), offering complete ZIMSEC secondary education across **Forms 1–6**.

## Features

- **School Overview & Director's Address**: Campus video presentation, 5-campus overview, and Chegutu branch highlights.
- **Academics (Forms 1–6)**: Interactive curriculum tabs across Junior Secondary (Forms 1–2), O-Level (Forms 3–4), and A-Level Sixth Form (Forms 5–6).
- **Online Admissions Enquiry**: Form validation, reference code generation, WhatsApp direct send (`+263 780 706 904`), and local storage persistence.
- **School Life & Gallery**: Filterable campus photography with keyboard-accessible lightbox inspection and student clubs.
- **News, Circulars & Staff Desk**: Searchable official notices plus a staff notice and enquiry management modal.
- **FAQs**: Filterable Frequently Asked Questions covering admissions, ZIMSEC academics, official uniform, and campus safety.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run lint
npm run build
```

The production static bundle is output to `dist/`.

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` (or `master`) branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow automatically typechecks, builds `dist/`, and publishes the site with relative asset paths (`base: './'`), supporting both `https://<username>.github.io/<repo>/` and custom domains.
