# Push this project to a new GitHub repo

## 1. Install Git (if needed)

- Download **Git for Windows**: https://git-scm.com/download/win  
- Run the installer (defaults are fine).  
- **Close and reopen** Cursor/terminal so it picks up the new `git` command.

## 2. Create the new repo on GitHub

- Go to https://github.com/new  
- Choose a **repository name** (e.g. `airbnb` or `airbnb-ui-clone`).  
- Leave it **empty**: do **not** add a README, .gitignore, or license.  
- Click **Create repository**.

## 3. Run these commands in your project folder

Open a terminal in Cursor (or PowerShell) and run:

```powershell
cd "C:\Users\Hadas Rubin\Desktop\airbnb"

git init
git add .
git commit -m "Initial commit: Airbnb UI clone with filters and AI assistant"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

**Replace** `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and the repo name you created (e.g. `https://github.com/hadasrubin/airbnb.git`).

## 4. If GitHub asks you to sign in

- **HTTPS**: GitHub may ask for username + **Personal Access Token** (not your password).  
  Create a token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token. Give it `repo` scope.  
- **SSH**: If you use SSH keys, use the SSH URL instead:  
  `git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git`

## 5. Notes

- A root **.gitignore** was added so `.env` and `node_modules` are not pushed (keeps your Firecrawl API key private).  
- If you get "git is not recognized", Git is not in your PATH: finish step 1 and restart the terminal.
