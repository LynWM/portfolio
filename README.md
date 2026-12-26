# Lynette Murathimi | Portfolio

Personal portfolio website for Lynette Murathimi, a junior software engineer who builds web and mobile products with a focus on UI and user experience.

**Live site:** [add link after deploying]

## Features

- Single-page home with Hero, About, Skills, Projects, Services and Contact sections
- Project carousel (scroll-snap) with a full case study page for each project
- Contact form powered by Formspree, with a honeypot field for spam protection
- Downloadable CV
- Responsive layout with a mobile menu
- Accessibility basics: skip link, keyboard-friendly carousel, labelled icon buttons, reduced-motion support

## Tech stack

- [React](https://react.dev/) with [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Lucide](https://lucide.dev/) icons, plus brand icons from [Simple Icons](https://simpleicons.org/)
- [Formspree](https://formspree.io/) for the contact form
- Barlow font via Google Fonts

## Getting started

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The site runs at `http://localhost:5173`.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Environment variables

The contact form needs a Formspree endpoint. Create a `.env` file in the project root:

```
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

Restart the dev server after changing `.env`. The file is ignored by Git, so set the same variable in your hosting provider's settings when you deploy.

## Project structure

```
public/
  Lynette_Murathimi.pdf      CV (used by the Download CV buttons)
  lynette-illustration.png   Hero illustration
  projects/                  Project screenshots
src/
  components/                Navbar, Footer, Hero, About, Skills, Projects,
                             ProjectCard, Services, Contact, BrandIcons,
                             ScrollToHash
  data/                      All site content (see below)
  pages/                     Home, CaseStudy
  App.jsx                    Routes
  index.css                  Tailwind theme and shared styles
  main.jsx                   Entry point
```

## Editing content

Content lives in `src/data/`, so most updates don't need any component changes:

| File | Controls |
| --- | --- |
| `about.js` | Quick facts and interests in the About section |
| `skills.js` | Skill groups and the certification line |
| `projects.js` | Project cards and case study pages |
| `services.js` | Service cards |
| `socials.js` | Email address, LinkedIn and GitHub links |

**Adding a project:** add an object to the array in `projects.js`. The card and its case study page at `/projects/<slug>` appear automatically. Any field left empty (live link, code link, design decision, and so on) is hidden rather than shown blank.

**Updating the CV:** replace `public/Lynette_Murathimi.pdf`, keeping the same filename.

## Deployment

Deployed on Vercel (Netlify works the same way).

1. Push the repository to GitHub.
2. Import it in Vercel. The Vite preset is detected automatically.
3. Under **Project Settings → Environment Variables**, add `VITE_FORMSPREE_ENDPOINT` with your Formspree URL.
4. Deploy. After changing a variable later, redeploy so the build picks it up.

Because the site uses client-side routing, add a rewrite so direct visits to `/projects/<slug>` don't return a 404. On Vercel, create `vercel.json` in the project root:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

## Contact

- Email: lynmurathimi@gmail.com
- LinkedIn and GitHub: see the links on the site