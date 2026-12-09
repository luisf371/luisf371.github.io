# tekky.cc - Chrome Extensions Portfolio

Portfolio website showcasing Chrome extensions for productivity and enhanced browsing experience.

**Live Site:** [https://tekky.cc](https://tekky.cc)

## 📦 Featured Extensions

1. **sSummarizer** (`v2.1`) - AI-powered page, YouTube, and Reddit summarization
2. **sYoutubePlaylist** (`v0.7`) - YouTube subscription playlist groups and feed filter bar
3. **sRedditHighlighter** (`v1.5.1`) - Highlights new Reddit comments since your last visit
4. **sNeatBookmarks** (`v1.4`) - Tree-style bookmark management popup
5. **sBookmarkCleaner** (`v1.3`) - Find dead bookmarks (`404`, `410`, DNS errors), duplicates, and sort folders
6. **sGestures** (`v1.3.1`) - Mouse gestures and rocker-click navigation
7. **sTabControl** (`v1.5`) - New-tab placement, post-close focus, and duplicate-tab prevention
8. **sUndoClose** (`v1.3`) - Restore recently closed tabs with searchable local history
9. **sExport Tabs** (`v0.4.1`) - Export and restore windows and tab groups as plain text

Source repository: [luisf371/Chrome-Extensions](https://github.com/luisf371/Chrome-Extensions)

## 🛠️ Tech Stack

- **Pure HTML/CSS/JavaScript** - No frameworks, no build process
- **GitHub Pages** - Static site hosting
- **Cloudflare** - DNS, CDN, SSL, and Web Analytics
- **Security** - CSP headers, HTTPS enforcement, privacy-focused analytics

## 🏗️ Project Structure

```
.
├── index.html              # Homepage
├── extensions/             # Individual extension pages
├── blog/                   # Blog section (placeholder)
├── assets/
│   ├── css/               # Stylesheets
│   ├── js/                # JavaScript
│   └── images/            # Icons, screenshots
├── CNAME                  # Custom domain
├── robots.txt             # SEO
├── sitemap.xml            # SEO
└── _headers               # Security headers
```

## 🚀 Deployment

This site is automatically deployed via GitHub Pages when changes are pushed to the `master` branch.

### Local Setup

1. Clone the repository
2. Open `index.html` in a browser (no build process needed)
3. For local testing: Use any static file server

### GitHub Pages Configuration

- **Source:** Deploy from branch `master` / root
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

