# Mohammad Saad Ullah Mohajir — CSE CV Portfolio

Professional Computer Science & Engineering student CV portfolio for **Mohammad Saad Ullah Mohajir** (B.E. CSE at ISL Engineering College; Intermediate MPC at Hayaath Junior College — 7.5 GPA; 10th Grade SSC at Vidya Bharathi High School — 7.8 GPA).

Built with pure **HTML, CSS, JavaScript**, curated **images**, and a zero-dependency **Python 3** companion server & ATS resume utility, structured for one-click **GitHub Pages** publishing.

## Project Structure

```text
.
├── index.html                        # Main CV portfolio (Overview, Education, Projects, Skills, Contact, Print CV)
├── gallery.html                      # Dedicated Pictures & Media Gallery with fullscreen Lightbox
├── 404.html                          # Styled GitHub Pages 404 fallback page
├── style.css                         # Pure CSS design system (Light & Dark themes + Print ATS CV rules)
├── script.js                         # Interactive portfolio logic, filters, modals, and contact form
├── gallery.js                        # Gallery filtering, download links, and keyboard-accessible Lightbox
├── app.py                            # Zero-dependency Python 3 server, /api/contact endpoint, and CV CLI exporter
├── images/                           # Portraits and engineering project visuals (relative paths)
├── .nojekyll                         # Disables Jekyll on GitHub Pages
├── .gitignore                        # Keeps repo clean of build/cache/local inquiry files
└── .github/workflows/deploy-pages.yml # Automated GitHub Pages deployment workflow
```

## Publish on GitHub Pages

All links and image paths use relative `./` paths so the site works on both `https://<username>.github.io/` and `https://<username>.github.io/<repo-name>/`.

1. Create a new repository on GitHub and push these files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial CV portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose either:
   - **GitHub Actions** (uses `.github/workflows/deploy-pages.yml` automatically on every push to `main`), or
   - **Deploy from a branch** → select `main` and `/ (root)` → click **Save**.

Your portfolio will be live within ~1 minute at `https://<your-username>.github.io/<your-repo>/`.

## Run Locally with Python

Requires Python 3 (standard library only — no `pip install` needed):

```bash
# Start the local web server at http://127.0.0.1:8000
python3 app.py

# Export a clean plain-text ATS CV to Mohammad_Saad_CV.txt
python3 app.py --export-cv
```

When running via `python3 app.py`, contact form submissions are validated and saved locally to `inquiries.json`, and `/api/profile` and `/api/cv.txt` endpoints are available. When published statically on GitHub Pages, the site runs 100% client-side with zero backend required.
