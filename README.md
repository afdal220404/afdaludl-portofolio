# AFDALUDL Portfolio

Dark, motion-driven single-page developer portfolio built with React, Vite, Tailwind CSS v4, Motion for React, Lenis, and Lucide React.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## First content updates
1. Replace `public/images/profile/profile-placeholder.svg` with your professional portrait. Update the image path in `src/components/home/Hero.jsx` if the filename changes.
2. Add real project screenshots under `public/images/projects/`.
3. Update project descriptions and links in `src/data/projects.js`.
4. Update skills in `src/data/skills.js`.
5. Update work history in `src/data/experience.js`.
6. Replace `your.email@example.com` in `src/components/contact/Contact.jsx`.
7. Add your PDF CV at `public/cv-afdal.pdf` and add a download link when ready.
8. Replace the generic GitHub URL with your actual profile URL.

## Notes
- Project images are intentionally placeholders until real screenshots are supplied.
- Do not publish confidential employer/client screenshots or source code without permission.
- The contact email and GitHub profile are placeholders and must be updated before launch.
- The custom cursor and advanced motion details can be added in the next implementation milestone.
