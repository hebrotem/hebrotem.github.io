# Academic website — Temitope Amosa (Jon Barron-style layout)

A plain HTML/CSS/JS site for GitHub Pages. No build step, no Jekyll.

## Put it online (about 5 minutes)

1. On GitHub, create a public repository named exactly `<your-username>.github.io`.
2. Upload everything in this folder (keep the `assets/` folder and the `.nojekyll` file).
3. Open **Settings → Pages**, set **Source** to "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io`.

## Edit content

Everything you'll change is in `assets/data.js`:

| To change | Edit |
|---|---|
| Name, role, email, profile links, CV | top of the file |
| Subtitle, bio | `subtitle`, `bio` (simple <a href> links allowed) |
| Research section | `research.intro`, `research.items` |
| News | `news` (newest first) |
| Papers | `publications` — set `featured: true` to show under "Selected"; your name is bolded automatically |
| Students | hidden for now; set `showStudents: true` and fill `students` (`status: "alumni"` moves someone to "Former students") |
| Awards, service | `awards`, `service` |

Search the file for `TODO` to find every placeholder.

Photos: drop them in `assets/img/` and point `photo` (yours or a student's) at the path. Square images work best. A PDF CV goes at `assets/cv.pdf` with `cv: "assets/cv.pdf"`.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```
