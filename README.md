# Ronna's Journey Blog ♡

SE101 Final Project: a blog about my journey as a Computer Science student, from 1st year to OJT.

**Live site:** _paste your Vercel/Netlify URL here_

## Features
- 4 year-level posts, 3 OJT posts, 1 final reflection
- Home, Posts, About, and Contact pages with a responsive navigation menu
- Extra features: dark/light mode, post search + filter, reading progress bar, OJT hours progress bar, contact form validation, back-to-top button, scroll animations

## Tech
Plain HTML, CSS, and JavaScript. No frameworks, templates, or website builders.

## Folder structure
```
index.html, posts.html, post.html, about.html, contact.html
css/style.css     all styling (pink theme, dark mode, responsive rules)
js/posts.js       the blog posts (data)
js/blog.js        renders posts, search/filter, contact form
js/main.js        theme toggle, mobile menu, back-to-top, animations
```

## Add a new post
Open `js/posts.js`, copy one post object, change the `id`, and save.

## Run locally
Open `index.html` in a browser, or run `python -m http.server`.

## Deploy
Push to GitHub, then import the repo in Vercel or Netlify (no build command, publish directory is the root).
