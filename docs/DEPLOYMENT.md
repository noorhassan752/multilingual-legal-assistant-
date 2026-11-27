# Deploy for free: GitHub → Vercel

This app is frontend-only (HTML, CSS, JavaScript, React). There is **no server, no database and no secret keys**, so deployment takes about 15 minutes.

---

## Part A - Push the code to GitHub

### A1. Create an EMPTY repository
1. On https://github.com click **+** → **New repository**.
2. Name: `multilingual-legal-assistant`. Visibility: **Public**.
3. Leave **Add README = Off**, **.gitignore = No .gitignore**, **License = No license**. The project already has all three, and anything GitHub adds will make your first push get rejected.
4. Click **Create repository**.

### A2. Open a terminal INSIDE the project folder
Unzip `multilingual-legal-assistant.zip`. Windows often creates a folder inside a folder, so open the **inner** `multilingual-legal-assistant` folder, click the File Explorer address bar, type `cmd` and press Enter.

Check you are in the right place:
```cmd
dir
```
You must see `package.json`, `README.md`, `src`, `docs`, `public` and `tests`. **Do not run any Git command until you do.** Running `git add .` in your user folder (`C:\Users\YourName`) would try to add your whole computer profile.

### A3. Tell Git who you are (once per computer)
```cmd
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

### A4. Commit, check, push
```cmd
git init
git add .
git commit -m "Initial commit: Multilingual Legal Assistant"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/multilingual-legal-assistant.git
```

Safety check before pushing:
```cmd
git ls-files | findstr /i "node_modules dist/ .env"
git ls-files | find /c /v ""
```
The first must print **nothing**; the second should print **36**. (Git Bash / Mac: `git ls-files | grep -E "node_modules|dist/|\.env"` and `git ls-files | wc -l`.)

```cmd
git push -u origin main
```
Sign in through the browser if asked (or use a Personal Access Token, never your password).

Refresh GitHub: at the top level you should see `docs`, `public`, `src`, `tests`, `README.md`, `package.json` and the other files - **not** a single folder containing them.

| Command | What it does |
|---|---|
| `git init` | Turns the folder into a Git repository |
| `git add .` | Stages every file not listed in `.gitignore` (so `node_modules`, `dist`, `.env` are skipped) |
| `git commit -m "..."` | Saves a snapshot with a message |
| `git branch -M main` | Names the branch `main` |
| `git remote add origin URL` | Links your folder to the GitHub repository |
| `git push -u origin main` | Uploads your commits; afterwards just type `git push` |

**Later changes:** `git add .` → `git commit -m "What changed"` → `git push`. Vercel redeploys automatically.

| Git error | Fix |
|---|---|
| `Please tell me who you are` | Do step A3, then commit again |
| `remote origin already exists` | `git remote set-url origin https://github.com/YOU/multilingual-legal-assistant.git` |
| `rejected (fetch first)` | The GitHub repo isn't empty: `git pull origin main --allow-unrelated-histories --no-rebase --no-edit`, then `git push` |
| `src refspec main does not match any` | Run `git add .` and `git commit` first |
| Warnings about `AppData` during `git add` | You are in the wrong folder. Stop, run `rmdir /s /q .git` there, and go back to A2 |

---

## Part B - Deploy on Vercel

1. Go to https://vercel.com → **Sign Up** → **Continue with GitHub**.
2. **Add New...** → **Project** → **Import** `multilingual-legal-assistant`.
3. Vercel detects **Vite** automatically. Check:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variables | none needed |

4. Click **Deploy**. After about a minute you get a public URL like `https://multilingual-legal-assistant.vercel.app`.
5. Test it: click **Kiswahili**, open a situation, and press **F5**. It should reload, not show 404 (`vercel.json` handles that).

### Alternative: Netlify
**Add new site** → **Import from Git** → choose the repo → Build command `npm run build`, Publish directory `dist` → Deploy. `public/_redirects` handles refreshes.

---

## Optional: AI answers, document explanation and translation

Nothing to configure on Vercel. Each user adds their own free key from https://console.groq.com/keys in the app's **Settings** page; it is stored only in their browser. For your demo, add your key on your own laptop before presenting, and remove it afterwards on any shared computer.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Vercel build fails with "vite: not found" or "Could not resolve" | Make sure `package.json`, `package-lock.json` and the whole `src` folder are on GitHub, then redeploy |
| Vercel can't find `package.json` | Your files are one folder too deep on GitHub. Set **Root Directory** to that folder, or move the files to the top level |
| Refreshing a page shows 404 | `vercel.json` is missing from the repo |
| Language or AI key reset | Settings live in each browser. Choose the language again and re-add the key |
| AI shows "key was rejected" | Copy the key again from console.groq.com (starts with `gsk_`) |
| AI shows "free-tier limit reached" | Wait a minute; the app shows matching guides meanwhile |

## Free-tier notes
- **Vercel Hobby:** free for personal, non-commercial projects; the site never sleeps.
- **Groq free tier:** per-minute and per-day limits; the app falls back to guide search automatically.
