# Dhyanam Bhavsar · SOC Analyst L1 Portfolio

A personal portfolio site for an entry-level SOC Analyst. It's built on the
[vCard personal portfolio](https://github.com/codewithsadee/vcard-personal-portfolio) template by
codewithsadee (MIT licence, see `LICENSE`).

It's plain HTML, CSS and JavaScript with no build step, so it runs as-is on GitHub Pages.

## Pages

Each page has its own link, so you can send a recruiter straight to it:

| Page | Link | What's on it |
| --- | --- | --- |
| About | `/#about` | Summary, what I do, internship highlights, tools |
| Resume | `/#resume` | SOC internship, education, grouped technical skills |
| Projects | `/#projects` | Home SOC Lab, NSM Security Dashboard, Phishing Analysis Platform (click a card for details) |
| Certifications | `/#certifications` | Security+, ISC2 CC, SC-200 (in progress), blue team labs |
| Contact | `/#contact` | Email, phone, LinkedIn, location, message form |

## Publish on GitHub Pages

1. Create a new repository on GitHub. Name it `Dhyanam-Bhavsar.github.io` to get the site at
   `https://dhyanam-bhavsar.github.io/`. Any other name works too and puts the site at
   `https://<your-username>.github.io/<repo-name>/`.
2. Upload everything in this folder (`index.html`, `assets/`, `README.md`, `LICENSE`). Use
   **Add file → Upload files** on GitHub, or run:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/Dhyanam-Bhavsar/Dhyanam-Bhavsar.github.io.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**. Under *Build and deployment*, choose
   **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two, GitHub shows the live URL on that same page.

To preview it on your own computer, open `index.html` in a browser, or run `python3 -m http.server`
in this folder and visit http://localhost:8000.

## Change the color

Open `assets/css/style.css`. Near the top you'll find:

```css
--accent-hue: 178;
```

It's set to `178` (teal-cyan). Change it to another number and save. The highlights, buttons, icons, project images and browser-tab
icon all switch to the new color. The number is a position on the color wheel (0 to 360).
These look good on the dark background:

| Number | Color |
| --- | --- |
| 178 | Teal-cyan (current) |
| 45 | Gold (the template's original) |
| 25 | Orange |
| 0 | Red |
| 150 | Green |
| 170 | Teal |
| 195 | Cyan |
| 215 | Blue |
| 245 | Indigo |
| 270 | Purple |
| 320 | Pink |

The red alert labels inside the project images stay red whatever you pick.

## Before you share it

- **Avatar.** The sidebar uses the template's cartoon avatar (`assets/images/my-avatar.png`). To use a
  different picture, replace that file with a square image of the same name.
- **Project screenshots (optional).** The project images are illustrations drawn in `index.html`.
  To use real screenshots, put them in `assets/images/` and replace a project's
  `<svg class="thumb" …>…</svg>` with `<img src="./assets/images/your-screenshot.png" alt="…">`.
  The pop-up picks up whichever one is there.
- **Resume PDF (optional).** Put your resume PDF in `assets/` and add a link to it, for example in the
  Resume section.

## Contact form

GitHub Pages can't run a server, so the form opens the visitor's email app with the message already
filled in. To get messages without relying on their email app, sign up for a form service such as
[Formspree](https://formspree.io), set the form's `action` to the endpoint it gives you, add
`method="POST"`, and remove the `form.addEventListener("submit", …)` block in `assets/js/script.js`.

## What changed from the template

- All placeholder content replaced with resume content.
- *Testimonials* became **Internship highlights**. *Clients* became **Tools I work with**.
  *Blog* became **Certifications**. The *map* became direct contact cards.
- Skill progress bars became grouped skill tags.
- Project cards open a details pop-up with the tech stack and what was built.
- One `--accent-hue` setting controls the whole color theme (see *Change the color*).
- Icons and artwork are self-hosted: the Ionicons SVGs needed, the service icons and the project images
  are inlined as a sprite at the top of `index.html`, so the site doesn't depend on an
  icon CDN and everything follows the accent color. To add an icon, copy its SVG from
  [ionicons.com](https://ionicons.com) into a new `<symbol id="i-name" viewBox="0 0 512 512">…</symbol>`
  in that sprite, then use `<svg class="ion" aria-hidden="true"><use href="#i-name"></use></svg>`.
- Pages are reachable by URL hash (`#resume`, `#projects`, …), and the browser back button works.
- The Escape key closes the project pop-up, and animations are switched off for visitors who ask
  for reduced motion.
