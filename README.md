# Portfolio Flask App

This repository contains a simple Flask portfolio web application with a contact form and admin message viewer.

## Local setup

1. Create a virtual environment:
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
2. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
3. Run the app:
   ```powershell
   python app.py
   ```
4. Open `http://127.0.0.1:5000` in your browser.

## GitHub deployment

This app is a Python Flask application and cannot run directly on GitHub Pages because it requires server-side Python.

### To publish the source on GitHub

1. Create a new repository on GitHub.
2. Add it as a remote and push your local code:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

### To deploy from GitHub

Use a cloud platform that supports Python apps and can connect to your GitHub repository, such as:
- Render
- Fly.io
- Azure App Service
- Railway
- Vercel (with serverless Python support via a custom adapter)

For example, on Render:
- Connect your GitHub repo.
- Set the build command to `pip install -r requirements.txt`.
- Set the start command to `python app.py`.

## GitHub Actions

The workflow in `.github/workflows/python-app.yml` checks the repository on every push and validates the Python install.
