---
title: "Markdown Style Guide"
description: "A quick reference for the Markdown syntax I use to write blog posts on this site."
pubDate: 2026-12-01T12:00:00
author: "Healing Praises"
tags: ["tutorial"]   
image:
  url: "/MarkdownLogo.svg"
  alt: "Markdown logo"
---

<img src="/MarkdownLogo.svg" alt="Markdown Logo" style="max-width: 300px; height: auto; display: block; margin: 0 auto; border-radius: 12px;" />

A quick reference for the Markdown syntax I use to write blog posts. Everything below is standard Markdown that Astro renders automatically.

## Text Formatting

| Result | Syntax |
|---|---|
| **Bold** | `**bold**` |
| *Italic* | `*italic*` |
| ***Bold italic*** | `***both***` |
| ~~Strikethrough~~ | `~~strikethrough~~` |
| `Inline code` | `` `code` `` |

## Headings

Use hash marks before your text:

- One hash = Heading 1 (use sparingly — your post title is already an h1)
- Two hashes = Heading 2 (main sections)
- Three hashes = Heading 3 (subsections)
- Four hashes = Heading 4 (rarely needed)

**Rule of thumb:** Use `##` for your main sections and `###` for subsections. Skip `#` entirely in your post body — Astro already renders your frontmatter `title` as the page's `<h1>`.

## Links

Syntax:

    [Link text](https://example.com)

Renders as: [Link text](https://example.com)

## Images

Syntax:

    ![Alt text describing the image](/image-file.png)

Put the image file in your `public/` folder and reference it with a leading `/`.

### A note on images in my blog posts

There are two places an image can appear:

1. **On the blog listing page** (`/blog`) — comes from the `image` field in frontmatter
2. **On the individual post page** — comes from an `<img>` tag in the post body

You need **both** if you want the image to show in both places:

    ---
    image:
      url: "/my-image.png"
      alt: "Description"
    ---

    <img src="/my-image.png" alt="Description" style="max-width: 300px; height: auto; display: block; margin: 0 auto; border-radius: 12px;" />

    Your post content starts here...

The frontmatter `image` field handles the thumbnail on the listing page. The `<img>` tag in the body handles the image at the top of the post itself.   

## Lists

### Unordered (bullet) list

Syntax:

    - First item
    - Second item
    - Third item

Renders as:

- First item
- Second item
- Third item

### Ordered (numbered) list

Syntax:

    1. First step
    2. Second step
    3. Third step

Renders as:

1. First step
2. Second step
3. Third step

### Nested list

Syntax:

    - Parent item
      - Child item (indent with 2 spaces)
      - Another child

Renders as:

- Parent item
  - Child item
  - Another child

## Blockquotes

Syntax:

    > This is a quoted passage.
    > It can span multiple lines.

Renders as:

> This is a quoted passage.
> It can span multiple lines.

## Code Blocks

For multi-line code, use triple backticks. Syntax:

    ```
    const greeting = "Hello, world!";
    console.log(greeting);
    ```

You can specify a language after the opening backticks for syntax highlighting:

    ```javascript
    function hello() {
      return "world";
    }
    ```

## Tables

Syntax:

    | Column 1 | Column 2 | Column 3 |
    |----------|----------|----------|
    | Cell A   | Cell B   | Cell C   |
    | Cell D   | Cell E   | Cell F   |

Renders as:

| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Cell A   | Cell B   | Cell C   |
| Cell D   | Cell E   | Cell F   |

## Horizontal Rule

Three dashes on their own line creates a divider:

    ---

---

## Embedding a YouTube Video

Paste the embed code directly into your Markdown. Astro treats it as raw HTML:

    <iframe src="https://www.youtube.com/embed/VIDEO_ID" width="560" height="315" frameborder="0" style="border-radius: 12px;"></iframe>

## Frontmatter (the top of every post)

Every post starts with YAML frontmatter between two sets of `---`:

    ---
    title: "My Post Title"
    pubDate: 2026-12-01
    description: "A short one-sentence summary for SEO."
    image:
      url: "/my-image.png"
      alt: "Description of the image"
    ---

| Field | Purpose |
|---|---|
| `title` | Shows in the browser tab, blog list, and as the page heading |
| `pubDate` | Format: YYYY-MM-DD. Shows under the title |
| `description` | Your SEO meta description (keep under 160 characters) |
| `image` | The hero image at the top of the post (file must be in `public/`) |

## What I Actually Use (My Personal Cheat Sheet)

For most posts, I only need:

- `##` and `###` for sections
- `**bold**` for emphasis
- `-` for bullet lists
- `> ` for quotes
- `[text](url)` for links
- `<iframe>` for YouTube embeds
- A blank line between paragraphs (that's it — no extra tags needed)

Everything else is for specific situations. When in doubt, keep it simple.  
