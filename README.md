# Ayush Singh – Portfolio (React + Vite)

Live site: https://my-portfolio-one-gilt-ttfd260nsb.vercel.app/

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Add your resume
Put your PDF at `public/resume.pdf`. The "Resume" buttons download it.

## Edit content
Everything lives in `src/data/portfolioData.js`. To show project buttons, add
`github: 'https://...'` and/or `demo: 'https://...'` to a project. They only appear when set.

## Contact form
No email backend is connected. Until you add one, a valid submission opens the visitor's email app (mailto).
To send real emails with EmailJS: `npm i @emailjs/browser`, create a service + template at emailjs.com, then in
`src/pages/Contact.jsx` replace the mailto lines in `submit` with:
`emailjs.send('SERVICE_ID','TEMPLATE_ID',{name:form.name,email:form.email,subject:form.subject,message:form.message},'PUBLIC_KEY')`
(or POST to a Spring Boot `/api/contact` endpoint).

## GitHub
```bash
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/ayushsinghcoder11/portfolio.git
git push -u origin main
```

## Deploy on Vercel
1. Go to vercel.com, sign in with GitHub, click **Add New → Project**, import the repo.
2. Framework preset: **Vite** (build `npm run build`, output `dist`). Click **Deploy**.
`vercel.json` already rewrites all routes to `index.html`, so direct URLs like `/projects` work.
