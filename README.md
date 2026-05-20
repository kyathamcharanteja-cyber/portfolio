# 🚀 Full-Stack Portfolio Website

A modern, professional portfolio website built with HTML, CSS, JavaScript (frontend) and Node.js + Express + MongoDB (backend).

---

## 📁 Folder Structure

```
portfolio/
├── frontend/          ← Open this in browser / deploy to Vercel
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── assets/
│       └── resume.pdf   ← Add your resume here!
├── backend/           ← Deploy this to Render
│   ├── server.js
│   ├── package.json
│   ├── .env.example   ← Copy to .env and fill values
│   └── routes/
│       └── contact.js
├── .gitignore
└── README.md
```

---

## ✏️ Step 1: Personalize the Website

Open `frontend/index.html` and replace:
- `Your Name` → your actual name (appears in navbar, hero, footer)
- `YN` → your initials (appears in logo and avatar)
- `your@email.com` → your email address
- `yourusername` → your GitHub username
- `yourprofile` → your LinkedIn profile URL
- `yourhandle` → your Twitter/X handle
- `Hyderabad, India` → your city

---

## 💻 Step 2: Install Software (One Time)

```bash
# Install Node.js from https://nodejs.org (download LTS version)

# Verify installation
node --version
npm --version

# Install Git from https://git-scm.com
git --version
```

---

## ⚙️ Step 3: Set Up Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:
```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
FRONTEND_URL=http://localhost:5500
```

---

## 🍃 Step 4: MongoDB Atlas (Free Database)

1. Go to https://www.mongodb.com/atlas → Sign Up Free
2. Create a free M0 cluster (choose Mumbai region)
3. Database Access → Add user (save username & password)
4. Network Access → Add IP → Allow from Anywhere (0.0.0.0/0)
5. Connect → "Connect your application" → Copy the URI
6. Paste URI into your `.env` file (replace `<password>` with your password)

---

## ▶️ Step 5: Run Locally

```bash
# Terminal 1 - Start backend
cd backend
node server.js
# Should show: ✅ MongoDB Connected! 🚀 Server on port 5000

# Terminal 2 - Open frontend
# Just open frontend/index.html in your browser
# OR install Live Server extension in VS Code
```

---

## 📤 Step 6: Upload to GitHub

```bash
# In your project root folder (portfolio/)
git init
git add .
git commit -m "Initial commit: Full-stack portfolio"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

---

## 🌐 Step 7: Deploy Frontend to Vercel (Free)

1. Go to https://vercel.com → Sign up with GitHub
2. New Project → Import your `portfolio` repository
3. Set **Root Directory** to: `frontend`
4. Click Deploy
5. Your live URL: `https://portfolio-abc.vercel.app`

---

## ⚙️ Step 8: Deploy Backend to Render (Free)

1. Go to https://render.com → Sign up with GitHub
2. New + → Web Service → Connect `portfolio` repo
3. Settings:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `node server.js`
4. Environment Variables (click Add):
   - `MONGODB_URI` = your Atlas connection string
   - `FRONTEND_URL` = your Vercel URL (e.g., https://portfolio-abc.vercel.app)
5. Click Create → Wait 3-5 minutes
6. Copy your Render URL (e.g., `https://portfolio-backend.onrender.com`)

---

## 🔗 Step 9: Connect Frontend to Backend

Open `frontend/script.js`, line 2:
```javascript
const API_URL = 'https://your-backend-name.onrender.com';
// Replace with your actual Render URL
```

Then push the update:
```bash
git add .
git commit -m "Add backend API URL"
git push
# Vercel auto-deploys within 2 minutes!
```

---

## 📝 How to Update Your Portfolio Later

```bash
# 1. Make changes in VS Code
# 2. Save files
# 3. Run these commands:
git add .
git commit -m "Update: describe what you changed"
git push
# Both Vercel and Render auto-update!
```

---

## 🐛 Common Errors

| Error | Fix |
|-------|-----|
| `Cannot find module` | Run `npm install` in backend folder |
| Contact form not working | Check MONGODB_URI in Render env vars |
| CORS error | Make sure FRONTEND_URL matches your Vercel URL exactly |
| Render slow first load | Normal! Free tier sleeps after 15min, takes 30s to wake |

---

## 🏆 Final Checklist Before Submitting

- [ ] Real name, email, social links added
- [ ] Resume PDF added to `frontend/assets/resume.pdf`
- [ ] Real projects added (not just the 3 examples)
- [ ] Contact form tested (send yourself a message)
- [ ] MongoDB Atlas shows messages being saved
- [ ] Tested on mobile phone
- [ ] Dark/Light mode works

---

Built with ❤️ — Your Name | 2026
