# Adi Reddy Jakkireddy — 3D Portfolio

A personal portfolio built with **React, Three.js (react-three-fiber), drei and Framer Motion**.

The hero features **DevBot**, a 3D avatar built entirely in code (no model files):
- follows your cursor with its head and eyes, blinks and waves
- glows when hovered and does a backflip when clicked
- floats on a hover platform with your tech stack orbiting around it

Other touches: typewriter role line, 3D tilt cards with a cursor glow, an animated career timeline, a tech marquee, a 3D "signal orb" in the contact section, a scroll progress bar, a responsive mobile menu, and reduced-motion support.

## Run it locally

Requires Node.js 18+.

```bash
cd my-portfolio
npm install
npm run dev        # open the URL it prints (usually http://localhost:5173)
```

Production build:

```bash
npm run build      # outputs to dist/
npm run preview    # serve the built site locally
```

## Edit your content

All text lives in **`src/data.js`**: profile, roles, about, stats, skills, experience, projects, education and the tech labels orbiting the avatar.

- To show your phone number in the Contact section, set `showPhone: true`.
- Your resume PDF is in `public/Adi_Reddy_Jakkireddy_Resume.pdf`. Replace it with the same name to update the download.
- Project "View on GitHub" links point to your profile. Change `link` per project once the repos are public.

## Customize the look

- Colors and fonts: CSS variables at the top of `src/index.css`
- Avatar colors and animation: `COLORS` and the `useFrame` loop in `src/components/Avatar.jsx`
- Camera distance and lights: `src/components/AvatarCanvas.jsx`

## Deploy (free)

- **Vercel**: push to GitHub → import the repo at vercel.com → framework "Vite" → Deploy.
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages**: add `base: '/<repo-name>/'` to `vite.config.js`, build, and publish `dist`.

## Project structure

```
src/
  data.js                # all site content
  App.jsx                # page layout
  index.css              # theme & styles
  hooks.js               # typewriter, reduced-motion, mobile hooks
  components/
    Avatar.jsx           # 3D DevBot (procedural geometry)
    AvatarCanvas.jsx     # hero 3D scene: lights, sparkles, controls
    SignalOrb.jsx        # 3D orb in the contact section
    Hero, About, Skills, Experience, Projects, Education, Contact, Footer, Navbar
    TiltCard, Section, Icon, CursorGlow
```
