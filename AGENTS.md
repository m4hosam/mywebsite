# Personal portfolio website

This is a single-page portfolio built with React 18 and Create React App (`react-scripts`). It uses Material UI and Emotion for component styling and Framer Motion for animation. `src/index.js` mounts `src/Components/App.js`, which assembles the page.

## Where to edit

Paths below are relative to `src/Components/` unless shown otherwise.

| Change | Files |
| --- | --- |
| Hero copy and animated skill sphere | `Bio/Bio.jsx`, `Bio/TagSphere.jsx`, `Bio/sphereStyles.css` |
| About copy and portrait | `About/About.jsx` |
| Work history and employer tabs | `Experience/Experience.jsx` |
| Project entries and images | `Projects/Projects.jsx`, `assets/` |
| Shared project card layout and styles | `Projects/ProjectCard.jsx`, `Projects/styles.css` |
| Page layout, navigation, and contact | `App.js`, `Navbar/Navbar.jsx`, `Footer.jsx` |
| Site metadata, global styles, and static assets | `public/index.html`, `public/index.css`, `public/Images/` at the project root |

The navbar generates hash links from its labels. If a section is renamed, update both the navbar link and the matching section ID. Desktop and mobile Resume buttons both import `assets/resume.pdf`. For a résumé refresh, replace that asset with the reviewed PDF built from `../CV_English_LaTeX/cv.tex`.

Follow the surrounding Material UI `sx` patterns and global CSS custom properties for visual changes. Match import paths to the actual filename casing so builds work on case-sensitive systems.

## Run and verify

Run commands from `mywebsite/`. Use `npm ci` to install from `package-lock.json` when dependencies are missing. Start local development with `npm start` at `http://localhost:3000`, and use `npm run build` to verify the production bundle. Use `npm test -- --watchAll=false` when running Jest tests. The project currently has a Jest setup file and no test suites.

For visible changes, check the affected section at desktop and mobile widths. Verify any affected navigation anchors, project links, and Resume buttons in the running site.
