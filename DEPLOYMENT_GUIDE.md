# 🚀 GitHub + Vercel Deployment Guide
## ExpenseIQ — Step-by-Step Submission Guide

---

## PART 1: Push to GitHub

### Step 1 — Create a GitHub Repository

1. Go to https://github.com and sign in
2. Click the **"+"** icon → **"New repository"**
3. Fill in:
   - **Repository name:** `expense-tracker`
   - **Description:** `Personal Expense Tracker built with React + Vite — Marketing Mojito Internship Assignment`
   - **Visibility:** ✅ Public
4. **Do NOT** check "Add README" (you already have one)
5. Click **"Create repository"**
6. Copy the repo URL shown (e.g. `https://github.com/yourusername/expense-tracker.git`)

---

### Step 2 — Initialize Git in Your Project

Open your terminal inside the `expense-tracker` folder and run these commands **one by one**:

```bash
# Initialize git in the project folder
git init

# Stage all files
git add .

# Make your first commit
git commit -m "feat: initial commit — expense tracker with currency conversion"

# Rename branch to main (modern standard)
git branch -M main

# Link to your GitHub repo (replace URL with yours)
git remote add origin https://github.com/yourusername/expense-tracker.git

# Push code to GitHub
git push -u origin main
```

✅ Your project is now live on GitHub!

---

### Step 3 — Update README with your details

Open `README.md` and replace these placeholders:
- `https://your-project.vercel.app` → with your Vercel URL (after deployment below)
- `https://github.com/yourusername/expense-tracker` → your actual GitHub URL
- `[Your Name]`, `your.email@example.com`, LinkedIn/GitHub links

Then run:
```bash
git add README.md
git commit -m "docs: update README with live links and author info"
git push
```

---

## PART 2: Deploy on Vercel

### Step 1 — Sign Up / Log In to Vercel

1. Go to https://vercel.com
2. Click **"Sign Up"** → choose **"Continue with GitHub"**
3. Authorize Vercel to access your GitHub

---

### Step 2 — Import Your Project

1. On the Vercel dashboard, click **"Add New..."** → **"Project"**
2. Find your `expense-tracker` repository in the list
3. Click **"Import"**

---

### Step 3 — Configure & Deploy

Vercel auto-detects Vite. Confirm these settings:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

4. Click **"Deploy"**
5. Wait ~1 minute for the build to complete
6. You'll see a success screen with your live URL like:
   `https://expense-tracker-yourname.vercel.app`

---

### Step 4 — Make the URL Public

The URL is already public by default on Vercel's free tier. Share it as-is.

---

### Step 5 — Future Updates (Auto-deploy)

After connecting GitHub to Vercel, **every `git push` auto-deploys** — no manual steps needed.

```bash
# Make changes to your code, then:
git add .
git commit -m "fix: improve mobile responsiveness"
git push
# Vercel automatically redeploys in ~60 seconds
```

---

## PART 3: Submission Email

**Subject:** `Web Developer Intern – Assignment Submission + [Your Name]`

**Email body:**

```
Hi Team,

Please find my submission for the Web Developer Intern assignment below:

🔗 Live App: https://expense-tracker-yourname.vercel.app
📁 GitHub: https://github.com/yourusername/expense-tracker

Brief Note:
I built a personal Expense Tracker using React 18 + Vite with plain CSS.
The app allows users to add, categorize, and delete expenses across 5 
categories (Food, Travel, Marketing, Utilities, Other), view a live 
running total, see a category-wise spending breakdown with progress bars, 
and convert the total into 6 foreign currencies using the Frankfurter API.

API Used: Frankfurter.app (free, no key required — ECB exchange rates)

Challenges: Handling the async API gracefully with loading/error states 
without breaking the UI. Solved it using a cancellation flag in useEffect 
to prevent stale state updates.

What I'd improve with more time: Add expense editing, date filtering, 
a bar/pie chart for visual breakdown, and CSV export.

Attach: [your-resume.pdf]

Warm regards,
[Your Name]
```

---

## PART 4: Best Practices Checklist

✅ Repository is **public**  
✅ All code is committed and pushed  
✅ README.md has live demo link, features, tech stack, and setup steps  
✅ Live URL is working and accessible  
✅ App is responsive on both desktop and mobile  
✅ No hardcoded secrets or API keys in the code  
✅ .gitignore excludes `node_modules` and `dist`

---

## Commit Message Guide

Follow this pattern for professional commits:

```bash
feat: add expense deletion with confirmation
fix: handle Frankfurter API timeout gracefully
style: improve mobile layout for expense cards
docs: update README with deployment link
refactor: extract currency formatting into utility function
```

---

## Pro Tips for Recruiters

1. **Pin the repo** on your GitHub profile
2. Add a **GIF/screenshot** to the README
3. Add the project to your **portfolio website**
4. Make sure the live URL opens without errors on mobile
