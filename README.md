# Siddharth Patel - Interactive 3D Portfolio Website

A premium, modern, and highly interactive developer portfolio built with React.js, Vanilla CSS, and WebGL (Three.js), customized to show competencies in Generative AI, Multi-Agent systems, and full-stack engineering.

## 🚀 Key Features

1. **Neural Constellation Canvas**: A high-performance interactive 3D particle network built with Three.js that orbits gently, moves towards the visitor's cursor, warps speed on window scroll, and creates shockwaves on mouse click.
2. **Interactive Terminal Interface**: A gamified command console in the Hero section where visitors can type diagnostics commands (`help`, `about`, `skills`, `experience`, `projects`, `contact`, `hack`, `clear`) to extract information.
3. **Cybernetic Boot Loader**: A mock developer console sequence that boots up on initial load, loading modules and initializing shaders before revealing the site.
4. **Competency Matrix**: Beautiful glassmorphic grid sections highlighting core skill clusters with glowing state animations.
5. **Career Logs Timeline**: A custom chronological timeline detailing achievements at Sarjen Systems, Curio AI, and DJ's Outsourcing.
6. **Flagship Deployments Showcase**: Interactive card panels detailing Vectorless RAG (PageIndex architecture) and TaskForge AI orchestration.

---

## 🛠️ Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Dev Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Compile Production Bundle
```bash
npm run build
```

---

## 🌐 Publish Online (FREE Hosting via GitHub Pages)

You can publish this portfolio for free on GitHub Pages in 4 easy steps:

### Step 1: Create a GitHub Repository
Go to [GitHub](https://github.com) and create a new public repository named `portfolio` (or any name you like).

### Step 2: Initialize Git and Commit Code
In your local terminal inside the `PORTFOLIO` folder, run:
```bash
git init
git add .
git commit -m "feat: initial interactive portfolio release"
```

### Step 3: Link Repository and Push
Copy your repository URL from GitHub and run:
```bash
# Replace with your repository URL
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
git branch -M main
git push -u origin main
```

### Step 4: Publish to GitHub Pages!
Run the deploy script:
```bash
npm run deploy
```
This single command will automatically build the assets and push them to a secure `gh-pages` branch on GitHub. 

🎉 **Done!** Your website will be live at:
`https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`
*(Make sure to enable GitHub Pages in your Repository Settings -> Pages, selecting the `gh-pages` branch if it doesn't automatically activate).*
