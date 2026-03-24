# Alwin Jomon — Portfolio

Modern animated React portfolio website.

## 🔗 Live Demo: [https://alwinj00.github.io/alwin-portfolio/](https://alwinj00.github.io/alwin-portfolio/)

---

## 🚀 Run Locally in VS Code

### Prerequisites
- **Node.js** (v16 or higher) → https://nodejs.org/en/download
- **VS Code** → https://code.visualstudio.com

### Steps

1. **Open VS Code** and open this folder:
   - `File` → `Open Folder` → select `alwin-portfolio`

2. **Open the integrated terminal:**
   - Press `` Ctrl + ` `` (backtick) or go to `Terminal` → `New Terminal`

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

5. Open **http://localhost:3000** in your browser — the site will hot-reload on any changes.

---

## 🌐 Host on GitHub Pages (Free)

### Step 1 — Create a GitHub repository
1. Go to https://github.com/new
2. Name it `alwin-portfolio` (or any name you like)
3. Set it to **Public**
4. Click **Create repository**

### Step 2 — Install the GitHub Pages package
In your VS Code terminal:
```bash
npm install --save-dev gh-pages
```

### Step 3 — Update `package.json`
Add these two lines to `package.json`:

**At the top level** (add `"homepage"` field):
```json
"homepage": "https://alwinj00.github.io/alwin-portfolio",
```

**Inside `"scripts"`** (add deploy scripts):
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build",
```

### Step 4 — Push your code to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/alwinj00/alwin-portfolio.git
git push -u origin main
```

### Step 5 — Deploy!
```bash
npm run deploy
```

### Step 6 — Enable GitHub Pages
1. Go to your repo on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select branch: `gh-pages` / folder: `/(root)`
4. Click **Save**

⏳ Wait ~2 minutes, then visit:
**https://alwinj00.github.io/alwin-portfolio**

---

## 🔁 Update Your Portfolio

Whenever you make changes:
```bash
npm run deploy
```
That's it — changes go live automatically.

---

## 📁 Project Structure

```
alwin-portfolio/
├── public/
│   └── index.html          ← HTML shell
├── src/
│   ├── App.js              ← All components & logic
│   ├── App.css             ← All styles & animations
│   ├── index.js            ← React entry point
│   └── index.css           ← Global reset
└── package.json
```
