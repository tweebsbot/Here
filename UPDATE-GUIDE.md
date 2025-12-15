# Tweebsbot Makes... - Content Update Guide

This guide explains how to add new posts, update existing content, and deploy changes to your site.

---

## Table of Contents

1. [Quick Start - Adding a New Post](#quick-start---adding-a-new-post)
2. [Folder Structure](#folder-structure)
3. [Detailed Instructions](#detailed-instructions)
4. [Content Components Reference](#content-components-reference)
5. [Deploying to GitHub Pages](#deploying-to-github-pages)
6. [Customization](#customization)

---

## Quick Start - Adding a New Post

### Step 1: Create the Post File

1. Copy `templates/post-template.html`
2. Rename it to something descriptive: `posts/my-new-project.html`
3. Open and edit the following:
   - `<title>` tag in `<head>`
   - `<h1>` title in post header
   - Category, date, and tags
   - Main content in `<article class="post-content">`

### Step 2: Add a Card to the Homepage

1. Open `index.html`
2. Find `<section class="posts-grid">`
3. Copy the card template from `templates/card-template.html`
4. Paste it at the TOP of the posts-grid section (newest first)
5. Update the image, title, link, description, and tags

### Step 3: Add Images (Optional)

1. Place images in `assets/images/`
2. Use descriptive filenames: `esp32-wiring-diagram.jpg`
3. Reference in HTML: `<img src="../assets/images/esp32-wiring-diagram.jpg" alt="...">`

### Step 4: Add PDFs (Optional)

1. Place PDFs in `assets/pdfs/`
2. Reference using the download-link component (see below)

---

## Folder Structure

```
Tweebsbot Site/
├── index.html              # Homepage with post cards
├── about.html              # About page
├── css/
│   └── style.css          # All styles (edit for customization)
├── js/
│   └── main.js            # Mobile nav toggle
├── posts/                  # Individual post pages
│   ├── esp32-weather-station.html
│   ├── python-file-organizer.html
│   └── ...
├── assets/
│   ├── images/            # Post images, diagrams, photos
│   └── pdfs/              # Downloadable PDFs
├── templates/             # Copy these for new content
│   ├── post-template.html # Template for new posts
│   └── card-template.html # Template for homepage cards
└── UPDATE-GUIDE.md        # This file
```

---

## Detailed Instructions

### Creating a New Post

1. **Copy the template:**
   ```
   Copy: templates/post-template.html
   To:   posts/your-post-name.html
   ```

2. **Update the header section:**
   ```html
   <title>Your Title - Tweebsbot Makes...</title>
   ...
   <h1>Your Post Title</h1>
   <div class="post-meta">
       <span class="post-category">Electronics</span>
       <span class="post-date">December 14, 2024</span>
   </div>
   <div class="post-tags mt-1">
       <span class="tag">ESP32</span>
       <span class="tag">Arduino</span>
   </div>
   ```

3. **Write your content** inside `<article class="post-content">`:
   - Use `<h2>` for main sections
   - Use `<h3>` for subsections
   - Use `<p>` for paragraphs
   - See components reference below for special elements

### Adding Images to Posts

**In a post file (posts/xxx.html):**
```html
<img src="../assets/images/your-image.jpg" alt="Descriptive alt text">
<p class="image-caption">Caption text appears below the image</p>
```

**In index.html:**
```html
<img src="assets/images/your-image.jpg" alt="...">
```

Note: Posts use `../assets/` (go up one directory), index uses `assets/` directly.

### Adding Downloadable Files

```html
<a href="../assets/pdfs/filename.pdf" class="download-link">
    <span class="download-icon">📄</span>
    <div class="download-info">
        <span class="download-name">filename.pdf</span>
        <span class="download-size">PDF - 245 KB</span>
    </div>
</a>
```

### Updating the Homepage

The homepage (`index.html`) shows cards for each post. To add a new card:

1. Open `index.html`
2. Find `<section class="posts-grid">`
3. Add new cards at the TOP (newest first):

```html
<article class="post-card">
    <div class="post-card-image">
        <img src="assets/images/project-thumb.jpg" alt="Project name">
    </div>
    <div class="post-card-content">
        <div class="post-meta">
            <span class="post-category">Electronics</span>
            <span class="post-date">2024-12-14</span>
        </div>
        <h2><a href="posts/your-post.html">Post Title</a></h2>
        <p>Short description of the post.</p>
        <div class="post-tags">
            <span class="tag">Tag1</span>
            <span class="tag">Tag2</span>
        </div>
    </div>
</article>
```

---

## Content Components Reference

### Text Formatting

```html
<!-- Paragraph -->
<p>Regular paragraph text.</p>

<!-- Bold and italic -->
<p>This is <strong>bold</strong> and <em>italic</em> text.</p>

<!-- Inline code -->
<p>Use the <code>functionName()</code> function.</p>

<!-- Link -->
<p>Visit <a href="https://example.com">Example Site</a>.</p>
```

### Lists

```html
<!-- Unordered list -->
<ul>
    <li>Item one</li>
    <li>Item two</li>
</ul>

<!-- Ordered list -->
<ol>
    <li>Step one</li>
    <li>Step two</li>
</ol>
```

### Code Blocks

```html
<pre><code>function hello() {
    console.log("Hello, World!");
}
</code></pre>
```

For HTML code, escape angle brackets:
- `<` becomes `&lt;`
- `>` becomes `&gt;`

### Info Boxes

```html
<!-- Blue info box -->
<div class="info-box">
    <p class="info-box-title">Note</p>
    <p>Information message here.</p>
</div>

<!-- Yellow warning box -->
<div class="info-box warning">
    <p class="info-box-title">Warning</p>
    <p>Warning message here.</p>
</div>

<!-- Green tip/success box -->
<div class="info-box success">
    <p class="info-box-title">Tip</p>
    <p>Helpful tip here.</p>
</div>
```

### External Links List

```html
<ul class="links-list">
    <li>
        <a href="https://example.com" target="_blank" rel="noopener">
            <span><strong>Link Title</strong> - Description</span>
            <span class="link-arrow">&rarr;</span>
        </a>
    </li>
    <li>
        <a href="https://another.com" target="_blank" rel="noopener">
            <span><strong>Another Link</strong> - Description</span>
            <span class="link-arrow">&rarr;</span>
        </a>
    </li>
</ul>
```

### GitHub Repository Card

```html
<div class="github-card">
    <div class="github-card-header">
        <span class="github-card-icon">📦</span>
        <a href="https://github.com/user/repo" class="github-card-title">user/repo</a>
    </div>
    <p class="github-card-description">Repository description.</p>
</div>
```

### Images with Captions

```html
<img src="../assets/images/diagram.jpg" alt="Wiring diagram">
<p class="image-caption">Figure 1: Wiring diagram for the project</p>
```

---

## Deploying to GitHub Pages

### Initial Setup

1. Create a new GitHub repository
2. Name it `username.github.io` for a user site, or any name for a project site
3. Push all files to the repository:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/repo-name.git
git push -u origin main
```

4. Go to repository Settings → Pages
5. Set Source to "Deploy from a branch"
6. Select "main" branch and "/ (root)" folder
7. Save

Your site will be live at:
- User site: `https://username.github.io`
- Project site: `https://username.github.io/repo-name`

### Updating the Live Site

After making changes locally:

```bash
git add .
git commit -m "Add new post about XYZ"
git push
```

Changes typically appear within 1-2 minutes.

---

## Customization

### Changing Colors

Edit `css/style.css` and modify the CSS variables at the top:

```css
:root {
    --bg-primary: #0d1117;      /* Main background */
    --bg-secondary: #161b22;    /* Header/footer background */
    --text-primary: #e6edf3;    /* Main text color */
    --accent-primary: #58a6ff;  /* Links, highlights */
    --accent-secondary: #3fb950; /* Category labels */
    /* ... more variables */
}
```

### Changing Fonts

The site uses Google Fonts. To change fonts:

1. Choose fonts at [fonts.google.com](https://fonts.google.com)
2. Update the `<link>` tag in all HTML files
3. Update the `--font-sans` and `--font-mono` variables in `style.css`

### Updating Site Name

Search and replace "Tweebsbot Makes..." in all HTML files.

### Updating GitHub Link

Search and replace `https://github.com/tweebsbot` with your GitHub URL in all HTML files.

### Adding New Categories

Categories are just text in the `<span class="post-category">` element. Use consistent naming:
- Electronics
- Programming
- Resources
- Tutorial
- (Add your own)

---

## Tips

1. **Use descriptive filenames** - `esp32-oled-project.html` not `project1.html`
2. **Optimize images** - Resize large images before uploading (1200px width max)
3. **Test locally** - Open HTML files in browser before pushing
4. **Keep backups** - Git history is your backup, commit often
5. **Validate HTML** - Use [validator.w3.org](https://validator.w3.org/) if needed

---

## Troubleshooting

**Images not showing:**
- Check the path (`../assets/images/` in posts, `assets/images/` in index)
- Verify the filename matches exactly (case-sensitive)

**Styles not applying:**
- Check the CSS link path in the `<head>` section
- Hard refresh the browser (Ctrl+Shift+R)

**Mobile menu not working:**
- Ensure `js/main.js` is linked at the bottom of the HTML file
- Check browser console for JavaScript errors

---

Happy building!
