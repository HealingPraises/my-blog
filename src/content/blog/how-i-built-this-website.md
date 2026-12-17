---
title: 'How I Built This Website for Free'
description: 'The step-by-step story of how I went from zero to a live blog + YouTube companion site, spending $0 on hosting.'
pubDate: 2026-11-30T12:00:00
author: "Healing Praises"
tags: ["tutorial"]
image:
  url: "/ProfilePicture.png"
  alt: "Healing Praises"
---
<img src="/ProfilePicture.png" alt="Healing Praises" style="max-width: 300px; height: auto; display: block; margin: 0 auto; border-radius: 12px;" />

When I started this project, I had no idea how to build a website from scratch. So I did what any beginner does — I "Googled" (on Brave) "free web hosting" and got lost in a rabbit hole of options.

Here's the story of how I ended up with a live blog that supports my new upcoming YouTube channel, and how it cost me exactly $0.

## The Hosting Search

I started by comparing the usual suspects:

- **WordPress.com** — has a free plan, but it's limited to a subdomain, no plugins, and shows ads.
- **Weebly** — generous free tier with basic ecommerce, but the platform has been in maintenance mode since Square acquired it in 2018.
- **FreeHosting.com** — 10 GB storage, no ads, but no free SSL (a real problem in 2026).
- **InfinityFree** — free SSL, PHP/MySQL, no ads, but a 50,000 daily hit cap and a history of random account suspensions.

Then I discovered that my blog didn't need any of that. A blog with embedded YouTube videos is a **static site** — just HTML files being served to browsers. No database, no PHP, no server-side code.

That changed everything.

## Why Cloudflare Pages

For static sites, **Cloudflare Pages** is the clear winner:

- Unlimited bandwidth and requests
- Free SSL
- No ads, no subdomain branding
- No credit card required
- Auto-deploys every time I push code

The only "catch" is that you need to know how to build a static site. That's where Astro came in.

## What Is Astro?

Astro is a free, open-source web framework that turns your Markdown files into fast, SEO-friendly HTML pages. The key idea: it sends **zero JavaScript** to the browser by default. Your blog posts are just text files that get compiled into finished web pages.

It's owned by Cloudflare (since January 2026) and used by companies like Visa, IKEA, and NBC News. It's MIT-licensed, so it's free forever.

## What I Installed

Everything was free. Here's the list:

| Tool | What it does |
|---|---|
| **Node.js** | The runtime that lets me build the site |
| **VS Code** | The code editor where I write everything |
| **Git** | Tracks my changes so I can push updates |
| **Astro** | The framework that turns my Markdown into a website |
| **GitHub** | Stores my code and triggers auto-deploys |
| **Cloudflare Pages** | Hosts the site for free |

I installed Node.js first (it includes `npm`, which I use to install Astro), then VS Code, then Git. Astro itself isn't "installed" — I just ran one command:

`npx create astro@latest`


I picked the **Blog** template, and it set up everything: a folder structure, a sample post, a header, a footer, and a build system.

## Customizing the Site

This is where it got fun (and where I made a lot of typos).

### The Homepage

I replaced the default "Hello, Astronaut!" content with my profile picture and a description of what Healing Praises is. I copied my profile picture into the `public/` folder and referenced it with an `<img>` tag.

### The Header

I changed the site title in a file called `consts.js` (one line: `SITE_TITLE = "Healing Praises Blog"`). I removed the social media icons that linked to Astro's own accounts. I spent way too long trying to get the title on the left and the nav links centered — it involved a CSS property called `position: absolute` and a typo where I typed `abslute` instead of `absolute`.

### The About Page

I replaced the placeholder text with my actual bio and added my profile picture as the hero image. I had to figure out that images in the blog template need to go in `src/assets/` (not `public/`) and be imported with JavaScript.

### The Footer

I deleted all the Astro social links and just kept the copyright line.

### The Blog Post Layout

I adjusted the CSS so the hero image displays as a square instead of a wide rectangle. This took several attempts — I tried `aspect-ratio`, `object-fit: contain`, and `max-height` before realizing the real fix was just setting equal width and height values on the `<Image>` component.

## Getting It Live

Once I was happy with how it looked at `localhost:4321` (my local preview), I pushed it to the internet in two steps:

1. **GitHub** — I created a free account, made a new repository, and pushed my code with `git push`.
2. **Cloudflare Pages** — I connected my GitHub repo in the Cloudflare dashboard, set the build command to `npm run build`, and hit deploy.

About 30 seconds later, my site was live at a `workers.dev` URL.

## My Workflow Now

### After turning on my computer

1. Open **VS Code**
2. **File → Open Folder** → select my `my-blog` folder
3. Press **Ctrl+`** to open a terminal
4. Type `npm run dev` and wait for `http://localhost:4321/` to appear

That's it. My local preview is back up, and I can start editing.

### Publishing a post or making a change

1. Write my post in a Markdown file (just plain text with some formatting symbols)
2. Save it (Ctrl+S)
3. Check it at `localhost:4321` to make sure it looks right
4. Run `git add .` → `git commit -m "what I changed"` → `git push`
5. Refresh my live URL — it's updated within 30 seconds

No dashboard, no uploading files, no paying anyone.

## Getting Found in Search Engines

Once my site was live, I needed to tell search engines it existed.

### Google

I went to **search.google.com/search-console**, signed in with my business Google account, added my site as a "URL prefix" property, verified it with an HTML meta tag (pasted into my site's `BaseHead.astro` file), and submitted my sitemap. Google started crawling my pages within a few days.

### Bing, Yahoo, and DuckDuckGo

I went to **bing.com/webmasters** and clicked "Import from Google Search Console." That one step covers Bing, Yahoo, and DuckDuckGo — they all share the same index.

### Brave Search

I went to **search.brave.com/submit-url** and pasted my homepage URL. No account needed. I submit each new post's URL there too (optional but speeds things up).

That's it. No paid ads, no SEO plugins, no backlink building. Just telling the search engines where I am.

## Adding More to the Site

Once the basic blog was live, I added a **Recipes** section — a separate tab in the header with its own listing page and individual recipe pages. It turned out to be the same workflow as adding a blog post, just in a different folder (`src/content/recipes/` instead of `src/content/blog/`). No new hosting, no new accounts, no new infrastructure.

I also added a **search box** to both the Blog and Recipes pages. I originally tried Pagefind (a free, no-backend search tool), but Cloudflare's build system kept injecting a server adapter that broke it. I ended up replacing it with a simple 5-line JavaScript filter that just hides list items that don't match what you type. For a small site, that's all you need.

I also changed the **color scheme** from the template's default blue to a warm brown that matches my brand. That was just editing hex codes in a few CSS files — the accent color, the body background, the footer, and the header.   

I also added a "Get in touch" email link to the footer — just an mailto: tag, no form, no service. Visitors click it and their email app opens with my address pre-filled.

Finally, I added a **tag system** to both blog posts and recipes. Each post has a `tags` field in its frontmatter (like `["bread", "dinner", "whole grain"]`), and the listing pages display clickable filter buttons that show or hide posts based on the selected tag. The buttons are generated automatically from whatever tags exist — so when I add a new recipe with a tag I haven't used before, a new button appears with no code changes.   

## What I Learned

- "Static" doesn't mean boring. I can still have images, embedded videos, forms, and interactive elements.
- I don't need WordPress, a page builder, or a $12/month hosting plan.
- The hardest part wasn't the technology — it was all the small typos (`abslute`, `lem`, `NOvember`, `create-asto`) that made me feel like I was speaking a foreign language.
- Asking for help and pasting the exact error message is the fastest way to fix things.


## What's Next

- Writing regular blog posts that pair with my YouTube videos
- Adding a custom domain (about $10/year)
- Maybe adding a newsletter signup
- Figuring out how to make the site look good on mobile

And that's how I ended up with this live website that costs nothing to run. If you're a creator thinking about building a companion site for your channel, you don't need a computer science degree. You just need a free afternoon and the willingness to make a lot of typos and ask your Ai agent for help. 

I use Brave. I asked the Brave Ai to write this summary of my experience today. I made a few corrections and here it is.
