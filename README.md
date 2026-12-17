# Ritesh Professional Portfolio

Static executive consulting and business services portfolio built for GitHub Pages.

## Local preview

```powershell
python -m http.server 4173
```

Open `http://localhost:4173`.

## GitHub Pages deployment

1. Create a GitHub repository and push this project to its `main` branch.
2. In GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Push any change to `main` or run the **Deploy portfolio to GitHub Pages** workflow manually.

The included workflow deploys the repository root, including `index.html`, `styles.css`, `script.js`, and the profile image.
