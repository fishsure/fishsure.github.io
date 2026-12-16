# Shuo Yu's Homepage

Academic homepage for Shuo Yu.

Visit: [https://fishsure.github.io](https://fishsure.github.io)

## Acknowledgments

Special thanks to my classmate [Daoyu Wang](https://github.com/Melmaphother) for his valuable assistance and support.

## Updating the site

Edit the profile and news in `src/profile.jsx` and `src/news.json`. The
publication and project lists live in `publications.json` and `projects.json`.

Run `pnpm install --frozen-lockfile` and `pnpm build`, then serve the
repository root with `python3 -m http.server 8000` to preview the site.
Commit the generated `index.html` and `site-assets/` alongside source
changes. GitHub Pages serves the `main` branch from the repository root.
