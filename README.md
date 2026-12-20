# Zein Bazzi — professional portfolio

Static GitHub Pages website. No build step or external packages required.

## Updating
Copy these files into the root of your existing repository, retaining your existing `.git` folder. Commit and push to the GitHub Pages deployment branch. For local preview, open `index.html` in a browser.

The portrait uses `assets/zein-photo.jpeg` (the original JPEG). Keep the exact case and extension.

## Gallery
Four photographs are included. Original JPEGs remain in `assets/`; optimized WebP previews are in `assets/gallery/`. Clicking a photograph opens the original in a new tab.

To add a photograph, place it in `assets/gallery/` and add a figure inside `gallery-items` in `index.html`:

```html
<figure class="gallery-item">
    <a class="gallery-photo" href="assets/gallery/conference.jpg" target="_blank" rel="noopener">
        <img src="assets/gallery/conference.jpg" alt="Conference presentation" loading="lazy">
    </a>
    <figcaption>
        <strong>Conference name</strong>
        <span>Location · Presentation</span>
    </figcaption>
</figure>
```

Research figures remain in `assets/images/` for archival use; they are not displayed on the current website.


## Optional CV download
Once you have a current public-facing CV, save it as `assets/zein-bazzi-cv.pdf` and add this link inside the homepage `.actions` container, next to Explore my work:

```html
<a class="button" href="assets/zein-bazzi-cv.pdf" download>Download CV ↓</a>
```

No CV button is published until the PDF is available. Review the CV for private information before publishing it. The experience and publication counts are based on the existing portfolio and stated research experience; update them when needed.
