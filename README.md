# Zein Bazzi — professional portfolio

Static GitHub Pages website. No build step or external packages required.

## Updating
Copy these files into the root of your existing repository, retaining your existing `.git` folder. Commit and push to the GitHub Pages deployment branch. For local preview, open `index.html` in a browser.

The portrait uses `assets/zein-photo.jpeg` (the original JPEG). Keep the exact case and extension.

## Gallery
Add photographs to `assets/gallery/` and insert figures inside the `gallery-items` div in `index.html`:

```html
<figure>
    <img src="assets/gallery/conference.jpg" alt="Conference presentation" loading="lazy">
    <figcaption>Conference name · Location · Year</figcaption>
</figure>
```

The placeholder disappears automatically when gallery images are added. Research figures are included in `assets/images/` and displayed when the findings section is expanded.
