# Git Repository Restructuring Plan

## Problem Summary
- **Current Git Root:** `C:/Users/KUSHAL` (wrong - user home directory)
- **Target Git Root:** `c:/Users/KUSHAL/OneDrive/Desktop/devops/LAB_EXPERIMENTS`
- **Issue:** Git is tracking entire user profile instead of project files
- **Status:** 65 untracked files from user profile, no commits

---

## Step-by-Step Execution Plan

### Phase 1: Remove Incorrect Git Repository

#### Step 1.1: Navigate to User Home and Remove Git
```cmd
cd C:/Users/KUSHAL
rmdir /s /q .git
```
**Purpose:** Remove the incorrectly placed .git directory from user home

#### Step 1.2: Verify Removal
```cmd
dir C:/Users/KUSHAL | findstr ".git"
```
**Expected:** No output (git directory removed)

---

### Phase 2: Initialize Correct Git Repository

#### Step 2.1: Navigate to Project Directory
```cmd
cd c:/Users/KUSHAL/OneDrive/Desktop/devops/LAB_EXPERIMENTS
```

#### Step 2.2: Initialize New Git Repository
```cmd
git init
```
**Creates:** New .git directory at correct project level

#### Step 2.3: Configure Git User (if not already set)
```cmd
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

---

### Phase 3: Create .gitignore

Create a `.gitignore` file at `c:/Users/KUSHAL/OneDrive/Desktop/devops/LAB_EXPERIMENTS/.gitignore` with the following content:

```gitignore
# ================================
# System Files
# ================================
*.dat
*.regtrans-ms
NTUSER.*
Thumbs.db
Desktop.ini
.DS_Store

# ================================
# Screenshots (Binary Files)
# ================================
*.png
*.jpg
*.jpeg
*.gif
*.bmp
*.ico

# ================================
# Build Artifacts & Dependencies
# ================================
node_modules/
__pycache__/
*.pyc
*.pyo
*.class
*.o
*.so
*.exe
dist/
build/
target/

# ================================
# Environment Files (Sensitive)
# ================================
.env.local
.env.*.local
*.pem
*.key

# ================================
# IDE & Editor Files
# ================================
.vscode/
.idea/
*.swp
*.swo
*~
.project
.settings/
.classpath

# ================================
# OS Files
# ================================
.DS_Store
Thumbs.db
```

---

### Phase 4: Add and Commit Files

#### Step 4.1: Check Git Status
```cmd
git status
```
**Expected:** Should show project files only (not user profile files)

#### Step 4.2: Add All Project Files
```cmd
git add .
```

#### Step 4.3: Verify Staged Files (Optional)
```cmd
git status --short
```

#### Step 4.4: Make Initial Commit
```cmd
git commit -m "Initial commit: Docker experiments project"
```

---

### Phase 5: Verification

#### Step 5.1: Verify Git Root Location
```cmd
git rev-parse --show-toplevel
```
**Expected Output:** `c:/Users/KUSHAL/OneDrive/Desktop/devops/LAB_EXPERIMENTS`

#### Step 5.2: Check Commit History
```cmd
git log --oneline
```
**Expected:** Should show initial commit

#### Step 5.3: Verify Tracked Files
```cmd
git ls-files
```
**Expected:** Should list only project files:
- dental-clinic-website/ (index.html, style.css, script.js)
- exp1*/ (Dockerfile, index.html)
- exp2/ (Dockerfile, package.json, server.js)
- exp3/ (docker-compose.yml)
- exp4/ (Dockerfile, index.js, package.json)
- exp5/ (docker-compose.yml, app/Dockerfile, app/main.py)
- exp7/ (.env, app.js, desktop.ini, docker-compose.yml, Dockerfile, package-lock.json, package.json)

#### Step 5.4: Verify No Screenshots/Binaries Tracked
```cmd
git ls-files | grep -E "\.(png|jpg|exe|mkv)$"
```
**Expected:** No output (binary files should be ignored)

---

### Phase 6: Branch Configuration

#### Step 6.1: Rename Master to Main (Optional Best Practice)
```cmd
git branch -m master main
```

---

## Final Structure

```
c:/Users/KUSHAL/
├── (no .git here - GOOD!)

c:/Users/KUSHAL/OneDrive/Desktop/devops/LAB_EXPERIMENTS/
├── .git/              (NEW - correctly placed)
├── .gitignore         (NEW - excludes screenshots/binaries)
├── dental-clinic-website/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── exp1[Explore Docker Hub using pre-built Docker images]/
│   ├── Dockerfile
│   └── index.html
├── exp2/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
├── exp3/
│   └── docker-compose.yml
├── exp4/
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
├── exp5/
│   ├── docker-compose.yml
│   └── app/
│       ├── Dockerfile
│       └── main.py
├── exp6/
│   └── (empty - screenshots only, ignored)
└── exp7/
    ├── .env
    ├── app.js
    ├── desktop.ini
    ├── docker-compose.yml
    ├── Dockerfile
    ├── package-lock.json
    └── package.json

exp8/ (not shown in structure - screenshots only, ignored)
```

---

## What NOT to Commit (Handled by .gitignore)
- ❌ Screenshots (*.png files in exp1-exp8)
- ❌ System files (NTUSER.DAT, .regtrans-ms)
- ❌ Binary executables (.exe, .mkv)
- ❌ User profile directories (Desktop/, Documents/, Downloads/)
- ❌ Build artifacts (node_modules would be created if npm install runs)
- ❌ IDE configuration (.vscode/, .idea/)

---

## Commands Summary (Copy-Paste Ready)

```cmd
REM Phase 1: Remove incorrect git
cd C:/Users/KUSHAL
rmdir /s /q .git

REM Phase 2: Initialize correct git
cd c:/Users/KUSHAL/OneDrive/Desktop/devops/LAB_EXPERIMENTS
git init

REM Phase 3: Verify and configure
git config user.name "Your Name"
git config user.email "your.email@example.com"

REM Phase 4: Commit files
git add .
git commit -m "Initial commit: Docker experiments project"

REM Phase 5: Verify
git rev-parse --show-toplevel
git log --oneline
git ls-files
```
