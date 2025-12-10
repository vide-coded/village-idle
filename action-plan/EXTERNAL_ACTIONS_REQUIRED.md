# 🔧 External Actions Required - Cannot Be Fixed with Code

**Target Audience**: Project Owner / Team Lead  
**Priority**: ❗ READ THIS FIRST BEFORE DEVELOPERS START

---

## ⚠️ Overview

Several issues identified in the code review **cannot be fixed by developers alone**. These require external setup, third-party accounts, or infrastructure decisions that must be completed by the project owner.

**BLOCKING ISSUES**: Some development work cannot proceed until these are completed.

---

## 🚨 CRITICAL - BLOCKS SPRINT 2 (Week 2)

### 1. Firebase Project Setup (ISSUE_001)

**What's Needed**: Real Firebase project with valid credentials

**Current State**:
- `src/lib/firebase.ts` has mock/placeholder configuration
- Comments say "TODO: Replace with actual Firebase configuration"
- Environment variables use demo/default values

**What You Must Do**:

#### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" or use existing project
3. Project name suggestion: `village-idle-game` or your preferred name
4. Enable Google Analytics: **Optional** (recommended for later)
5. Wait for project creation (~30 seconds)

#### Step 2: Enable Authentication
1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Enable **Anonymous Sign-in**:
   - Click "Sign-in method" tab
   - Enable "Anonymous"
   - Click "Save"
4. (Optional) Enable **Email/Password** for future upgrades

#### Step 3: Create Firestore Database
1. In Firebase Console, go to **Firestore Database**
2. Click "Create Database"
3. Choose **Start in test mode** (for development)
   - Production mode requires security rules (we'll set this later)
4. Select location: Choose nearest to your users (e.g., `europe-west1`)
5. Wait for database creation (~1 minute)

#### Step 4: Get Configuration Values
1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click the **Web app** icon `</>`
4. Register app:
   - App nickname: `village-idle-web` (or your choice)
   - Check "Also set up Firebase Hosting" if you want (optional)
5. **Copy the configuration object**:

```javascript
// It will look like this:
const firebaseConfig = {
  apiKey: "AIzaSyB...",
  authDomain: "village-idle-xxxx.firebaseapp.com",
  projectId: "village-idle-xxxx",
  storageBucket: "village-idle-xxxx.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};
```

#### Step 5: Create Environment Files

**Create `.env.local` in project root**:
```bash
# Firebase Configuration
VITE_FIREBASE_API_KEY=AIzaSyB...your-actual-key
VITE_FIREBASE_AUTH_DOMAIN=village-idle-xxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=village-idle-xxxx
VITE_FIREBASE_STORAGE_BUCKET=village-idle-xxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abcdef123456
```

**Create `.env.production` (for later)**:
```bash
# Same as above, but for production Firebase project
# (You may use same project or create separate staging/prod projects)
```

**⚠️ SECURITY**: 
- Add `.env.local` to `.gitignore` (should already be there)
- **NEVER** commit these files to git
- Share credentials securely with team (1Password, Bitwarden, etc.)

#### Step 6: Set Firestore Security Rules (Later)

For now, test mode is fine. Before production, you must update security rules:

```javascript
// In Firebase Console > Firestore Database > Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own save data
    match /saves/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Public read for game configuration (if you add this later)
    match /config/{document=**} {
      allow read: if true;
      allow write: if false; // Only admin can write
    }
  }
}
```

**Estimated Time**: 20-30 minutes (if you've never done it before)  
**Blocks**: ISSUE_001, Sprint 2 development  
**Cost**: **FREE** for Spark plan (sufficient for MVP)

---

## 🟡 HIGH PRIORITY - Recommended Before Sprint 3

### 2. Error Monitoring Setup (Optional but Recommended)

**Why**: Catch bugs in production that you miss in testing

**Options**:

#### Option A: Sentry (Recommended)
1. Go to [sentry.io](https://sentry.io)
2. Create free account (50k events/month free)
3. Create new project: "Village Idle Game"
4. Select platform: "React"
5. Copy DSN: `https://xxxxx@sentry.io/xxxxx`
6. Add to `.env.local`:
   ```bash
   VITE_SENTRY_DSN=https://xxxxx@sentry.io/xxxxx
   ```

**Benefits**:
- Automatic error reporting
- Stack traces with source maps
- User context (which browser, OS, etc.)
- Performance monitoring

**Estimated Time**: 15 minutes  
**Cost**: FREE (for MVP scale)

#### Option B: Skip for Now
- You can add this later
- But you'll have no visibility into production errors

---

### 3. Analytics Setup (Optional)

**Why**: Understand how users play your game

**Options**:

#### Option A: Use Firebase Analytics (Easy)
- Already included if you enabled it in Step 1
- No additional setup required
- Automatically tracks page views, sessions

#### Option B: Use Custom Analytics (e.g., PostHog, Amplitude)
- More control, better reports
- Requires separate setup (similar to Sentry)

**Recommendation**: Start with Firebase Analytics (it's already there!), upgrade later if needed.

**Estimated Time**: Already done (if you enabled it)  
**Cost**: FREE

---

### 4. Hosting Decision

**What's Needed**: Decide where to deploy the game

**Options**:

#### Option A: Vercel (Recommended for React/Vite)
- **Pros**: Zero config, automatic deployments, free tier
- **Setup**: Connect GitHub repo, click deploy
- **Cost**: FREE (for hobby projects)
- **Time**: 10 minutes

#### Option B: Firebase Hosting
- **Pros**: Same ecosystem as backend, good CDN
- **Setup**: `firebase init hosting`, `firebase deploy`
- **Cost**: FREE (for low traffic)
- **Time**: 15 minutes

#### Option C: Netlify
- **Pros**: Similar to Vercel, great for static sites
- **Setup**: Connect repo, configure build
- **Cost**: FREE (for personal projects)
- **Time**: 10 minutes

**Recommendation**: Use **Vercel** (fastest setup) or **Firebase Hosting** (keeps everything in Firebase ecosystem).

**Estimated Time**: 10-15 minutes  
**When**: Before production launch (Sprint 3 end)

---

## 🟢 MEDIUM PRIORITY - Nice to Have

### 5. Domain Name (Optional)

**Current**: Will deploy to `your-app.vercel.app` or `your-app.web.app`  
**Custom Domain**: `villageidle.com` or similar

**What to Do**:
1. Buy domain from provider (Namecheap, Google Domains, Cloudflare)
2. Point DNS to your hosting (Vercel/Firebase/Netlify provide instructions)
3. Enable SSL (automatic on all platforms)

**Cost**: ~$10-15/year  
**Time**: 30 minutes + DNS propagation (up to 48h)  
**When**: After MVP launch, if you want professional domain

---

### 6. CI/CD Pipeline Setup (Recommended)

**Why**: Automatic testing and deployment

**What to Set Up**:

#### GitHub Actions (Recommended)
Create `.github/workflows/test.yml`:
```yaml
name: Test & Build

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run test # (when you add tests)
```

**Benefits**:
- Catch TypeScript errors before merge
- Ensure builds don't break
- Run tests automatically

**Estimated Time**: 20 minutes  
**When**: Sprint 2 or 3  
**Cost**: FREE (GitHub Actions free for public repos)

---

### 7. Environment Variable Management (Team)

**If Working with a Team**:

Use a secret management tool:
- **1Password**: Team plan, share vault
- **Bitworm**: Free for small teams
- **Doppler**: Syncs env vars across team
- **GitHub Secrets**: Store in repo secrets (for CI/CD)

**Solo Developer**: `.env.local` is fine (just don't commit it!)

---

## 📋 Checklist Before Starting Development

### Before Sprint 1 (Week 1):
- [ ] Team has access to codebase
- [ ] Development environment set up (Node, npm/pnpm, Git)
- [ ] VSCode with recommended extensions
- [ ] Can run `npm run dev` successfully

### Before Sprint 2 (Week 2):
- [x] **BLOCKING**: Firebase project created
- [x] **BLOCKING**: Firebase Authentication enabled
- [x] **BLOCKING**: Firestore database created
- [x] **BLOCKING**: `.env.local` file configured with Firebase credentials
- [ ] (Optional) Error monitoring configured
- [ ] (Optional) Analytics configured

### Before Sprint 3 (Week 3):
- [ ] Hosting platform chosen and configured
- [ ] (Optional) CI/CD pipeline set up
- [ ] (Optional) Domain name purchased and configured

### Before Production Launch:
- [ ] Firestore security rules updated (no more test mode!)
- [ ] Firebase project moved to production plan (if needed for traffic)
- [ ] Environment variables for production configured
- [ ] Error monitoring enabled in production
- [ ] Analytics working
- [ ] Backup strategy defined

---

## 💰 Cost Summary

### MVP Phase (Free):
- Firebase Spark Plan: **$0/month** ✅
  - Auth: 50k MAU free
  - Firestore: 1GB storage, 50k reads/day
  - Hosting: 10GB storage, 360MB/day transfer
- Vercel Hobby: **$0/month** ✅
- GitHub Actions: **$0/month** ✅ (public repo)
- Sentry Developer: **$0/month** ✅

**Total**: **$0/month** 🎉

### If You Scale (Optional):
- Firebase Blaze Plan: **Pay as you go** (only if you exceed free tier)
- Custom domain: **~$10-15/year**
- Premium monitoring: **~$20+/month** (only if needed)

**Recommendation**: Start free, upgrade only when you have users and revenue.

---

## 📞 Support Resources

### Firebase Help:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Console](https://console.firebase.google.com/)
- [Firebase Discord](https://discord.gg/firebase)

### Deployment Help:
- [Vercel Documentation](https://vercel.com/docs)
- [Firebase Hosting Guide](https://firebase.google.com/docs/hosting)

### Getting Stuck?
- Check Firebase Console for error messages
- Look at browser console for JavaScript errors
- Firebase initialization errors usually mean bad credentials

---

## ✅ Verification Checklist

After completing Firebase setup, verify:

```bash
# 1. Check .env.local file exists
ls -la .env.local  # Should show the file

# 2. Start dev server
npm run dev

# 3. Open browser console (F12)
# You should see:
# ✅ "Firebase initialized successfully"
# ❌ NOT: "Firebase configuration error" or "apiKey undefined"

# 4. Test anonymous sign-in (open browser)
# Open DevTools > Application > IndexedDB
# After page load, should see: firebase:authUser: {...}

# 5. Test Firestore connection (developers will add this)
# They'll create a test write to Firestore to verify connectivity
```

---

## 🚀 Ready to Go?

Once you've completed the **CRITICAL** section:
1. ✅ Notify developers that Firebase is configured
2. ✅ Share `.env.local` credentials securely
3. ✅ Developers can start Sprint 2 work on ISSUE_001

**Estimated Total Time**: 30-45 minutes for critical setup

**Next Step**: Review [SPRINT_1_CRITICAL.md](./SPRINT_1_CRITICAL.md) to understand what developers will work on first.
