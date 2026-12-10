# tekky.cc - Developer Portfolio

A portfolio of Chrome extensions, Windows apps, and plugins built by **luisf371**.

**Live Site:** [https://tekky.cc](https://tekky.cc)

## ✨ How the homepage works (data-driven — edit one file)

The homepage renders itself from a single file: **[`data/projects.json`](data/projects.json)**.
There is no build step and no framework — just edit the JSON, commit, and push.

To **add or change a project**, edit `data/projects.json`:

```jsonc
{
  "id": "myproject",                 // unique slug
  "name": "myProject",
  "category": "extension",           // an "id" from "categories" (drives the filter tabs and card ribbon)
  "version": "1.0",                  // optional; shown as "v1.0" on the card
  "tagline": "One or two sentences shown on the card.",
  "banner": "assets/images/extensions/myproject/marquee.png",  // wide 5:2 preview image
  "icon": "assets/images/icons/myproject.png",                 // shown instead when there is no banner
  "page": "extensions/myproject.html",                         // detail page the card opens
  "store": "https://chromewebstore.google.com/detail/..."      // optional Chrome Web Store link
}
```

- **Filter tabs** appear automatically for whichever `category` values are in use.
- **Cards** open `page` when clicked. They don't link to the source, so each detail page should carry that link.
- An extension without `store` shows "Coming soon to the Chrome Web Store".
- The **intro text** at the top of the page lives in `index.html`, not in the JSON.

## 📦 Projects

1. **sSummarizer** - AI-powered page, YouTube, and Reddit summarization
2. **sYoutubePlaylist** - YouTube subscription playlist groups and feed filter bar
3. **sTabControl** - New-tab placement, post-close focus, and duplicate-tab prevention
4. **sRedditHighlighter** - Highlights new Reddit comments since your last visit
5. **sNeatBookmarks** - Tree-style bookmark management popup
6. **sBookmarkCleaner** - Find dead bookmarks (`404`, `410`, DNS errors), duplicates, and sort folders
7. **sGestures** - Mouse gestures and rocker-click navigation
8. **sUndoClose** - Restore recently closed tabs with searchable local history
9. **sExport Tabs** - Export and restore windows and tab groups as plain text
10. **sWinShortcuts** - Per-application keyboard and mouse remapping for Windows
11. **NppMarkdownReader** - Notepad++ plugin that shows Markdown as a reading view in the same pane
12. **AI Usage** - Stream Deck plugin for Claude Code, Codex, Copilot, and Antigravity quotas
13. **Audio Master** - Stream Deck plugin for outputs, per-app volume, Discord, and game/chat balance

Versions live in `data/projects.json`. Extension source: [luisf371/Chrome-Extensions](https://github.com/luisf371/Chrome-Extensions)

## 🛠️ Tech Stack

- **Pure HTML/CSS/JavaScript** - No frameworks, no build process
- **GitHub Pages** - Static site hosting
- **Cloudflare** - DNS, CDN, SSL, and Web Analytics
- **Security** - CSP headers, HTTPS enforcement, privacy-focused analytics

## 🏗️ Project Structure

```
.
├── index.html              # Homepage (renders from data/projects.json)
├── data/
│   └── projects.json       # ★ Single source of truth for all projects
├── extensions/             # Individual extension detail pages
├── apps/                   # Individual desktop-app detail pages
├── plugins/                # Individual plugin detail pages
├── blog/                   # Blog section
├── assets/
│   ├── css/                # Stylesheets (main.css, home.css, extension.css, blog.css)
│   ├── js/                 # main.js (nav/theme) + home.js (project renderer)
│   └── images/             # Icons, screenshots
├── CNAME                   # Custom domain
├── robots.txt              # SEO
├── sitemap.xml             # SEO
└── _headers                # Security headers
```

## 🚀 Deployment

This site is automatically deployed via GitHub Pages when changes are pushed to the `main` branch.

### Local Setup

1. Clone the repository
2. Serve the folder with any static file server (no build process needed), e.g. `python3 -m http.server 8000`, then open <http://localhost:8000>
3. Don't open `index.html` directly from disk — the homepage `fetch()`es `data/projects.json`, which browsers block on `file://` (see [`LOCAL_DEVELOPMENT.md`](LOCAL_DEVELOPMENT.md))

### GitHub Pages Configuration

- **Source:** Deploy from branch `main` / root
- **Custom domain:** tekky.cc
- **Enforce HTTPS:** Enabled

### Cloudflare Configuration

- **DNS:** A records pointing to GitHub Pages IPs
- **SSL/TLS:** Full (strict) mode
- **HSTS:** Enabled with preload
- **Web Analytics:** Privacy-focused tracking

## 🔒 Security Features

- Content Security Policy (CSP)
- HTTPS enforcement
- Security headers (X-Frame-Options, X-Content-Type-Options, etc.)
- Subresource Integrity (SRI) for external scripts
- Email obfuscation

## 📝 License

This portfolio website code is open source. Individual Chrome extensions have their own licenses - see respective repositories.

## 📧 Contact

- **GitHub:** [https://github.com/luisf371](https://github.com/luisf371)
- **Email:** contact [at] tekky [dot] cc

## 📝 Blog

The portfolio includes a fully functional manual blog system:

- **Write posts in HTML** using the provided template
- **No build process** - matches the static HTML/CSS/JS approach
- **Dynamic listing** - posts automatically appear on blog index
- **Easy to use** - copy template, edit, add to JSON, deploy

See **BLOG_INSTRUCTIONS.md** for detailed instructions on adding blog posts.

**Quick start:**
```bash
cp blog/post-template.html blog/my-post.html
# Edit my-post.html and blog/posts.json
git add blog/ && git commit -m "Add blog post" && git push
```

