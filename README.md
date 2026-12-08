# AI Portfolio – Laurin Heiler

A static portfolio site with my AI projects. It has no build step and no framework.

| File | What it is |
|---|---|
| `projects.js` | **All content.** Add or edit a project here. |
| `index.html` | Page layout (hero, themes, project grid) |
| `app.js` | Renders filters, stats and project cards from `projects.js` |
| `style.css` | Styling |
| `.github/workflows/pages.yml` | Publishes the site to GitHub Pages on every push to `main` |

## Add a project

Copy one block in `projects.js`, give it a new `id`, set `group` (`a1`, `a2`, `a3` or a new
group added to `GROUPS`) and fill in the fields. The counts in the header update automatically.

## Preview locally

```
python -m http.server 8765
```

Then open http://localhost:8765.
