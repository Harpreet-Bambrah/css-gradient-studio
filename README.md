# CSS Gradient Studio

A browser-based linear gradient generator built with HTML, CSS, Bootstrap 5, and vanilla JavaScript. Try your gradient on a hero banner for the fictional Cedar Studio, then copy the CSS into your own project.


## Run locally

Open `index.html` in a browser. The editor works offline with its local styles. Bootstrap loads from a CDN when available. For clipboard support, serve the folder from localhost or use the HTTPS GitHub Pages demo.

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Try the editor

1. Pick **Peach Sunrise** or start with the default **Midnight Cyan** preset.
2. Adjust the angle, colours, and stop positions. Set both stops to the same position to create a hard edge.
3. Select **Copy CSS** and paste the declaration into a CSS rule.

```css
.hero {
  background: linear-gradient(130deg, #172554 0%, #06b6d4 100%);
}
```

## Publish on GitHub Pages

Push these files to the root of your repository. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, and save. Add the published URL to this README when the deployment finishes.
