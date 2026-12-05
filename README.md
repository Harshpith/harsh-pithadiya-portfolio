# Harsh Pithadiya — Portfolio rebuild

## What is included
- React + TypeScript + Vite starter
- Responsive editorial-style portfolio
- THREAD & NEEDLE flagship case-study section
- WASTE360 project section
- Education, NPTEL certificate, badminton, and contact details
- Accessibility basics (skip link, semantic sections, keyboard-focusable navigation, reduced-motion support)

## Apply this rebuild to your existing project

1. Open Terminal and go to your current portfolio project folder.
2. Make a backup before replacing files:

```bash
cp -R src "src-backup-before-rebuild"
cp index.html "index-backup-before-rebuild.html"
cp package.json "package-backup-before-rebuild.json"
```

3. Extract this ZIP somewhere convenient. Copy the included `src` folder, `index.html`, `package.json`, and `tsconfig.json` into your project folder, replacing the old versions.
4. Ensure `public/nptel-certificate.pdf` is present (included in this ZIP).
5. Install dependencies and run:

```bash
npm install
npm run dev
```

6. When ready to verify a production build:

```bash
npm run build
```

## Important content notes
- The THREAD & NEEDLE dashboard graphic is an illustrative portfolio mockup, not a screenshot of the live application. Replace it with genuine screenshots before publishing.
- WASTE360 is described only as a SIH 2026 website project; add your exact role and features when you can verify them.
- TypeScript is marked as a current learning area, not an established professional skill.
- The portfolio does not invent a phone number, deployed URL, or WASTE360 repository link.
