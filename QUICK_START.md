# 🚀 QUICK START - COPY & PASTE THESE COMMANDS

## STEP 1: Test Locally (Copy all lines together)

```bash
cd D:\cuz\Passion-Preservation-System
npm install
npm run build
npm run dev
```

**Then open browser: http://localhost:3000**

---

## STEP 2: Setup Git & GitHub (Copy all lines together)

```bash
cd D:\cuz\Passion-Preservation-System
git init
git add .
git commit -m "Initial commit - Passion Preservation System ready for deployment"
```

**Then:**
1. Go to https://github.com/new
2. Repository name: `passion-preservation-system`
3. Click "Create repository"
4. Copy the commands it shows and run them

---

## STEP 3: Deploy to Vercel

**No commands needed! Just:**
1. Go to https://vercel.com
2. Login with GitHub
3. Click "New Project"
4. Select your GitHub repository
5. Add environment variables (from .env file):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_OPENAI_API_KEY`
6. Click "Deploy"

---

## ⚡ ONE-LINE COMMANDS

### Build the app
```bash
npm run build
```

### Start development server
```bash
npm run dev
```

### Check for errors
```bash
npm run build
```

### Redeploy (after making changes)
```bash
git add . && git commit -m "Update" && git push
```
*Vercel will automatically redeploy!*

---

## 🎯 WHAT YOU NEED

**Your .env file already has:**
- ✅ VITE_SUPABASE_URL
- ✅ VITE_SUPABASE_ANON_KEY
- ✅ VITE_OPENAI_API_KEY

**Just copy these to Vercel when deploying!**

---

## ✅ VERIFICATION COMMANDS

### Check if build works
```bash
npm run build
```
**Expected:** "✓ built in X seconds"

### Check if dev server starts
```bash
npm run dev
```
**Expected:** "Local: http://localhost:3000/"

### Check git status
```bash
git status
```
**Expected:** "On branch main" or "nothing to commit"

---

## 🆘 IF SOMETHING FAILS

### Build fails?
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Can't push to GitHub?
```bash
# Check git remote
git remote -v

# If no remote, add it:
git remote add origin https://github.com/YOUR-USERNAME/passion-preservation-system.git
git push -u origin main
```

### Vercel deployment fails?
1. Check environment variables are added
2. Check build logs in Vercel dashboard
3. Try building locally first: `npm run build`

---

## 🎉 DONE!

After following the guide, your app will be live at:
**https://your-project-name.vercel.app**

Share this URL with anyone to use your app!
