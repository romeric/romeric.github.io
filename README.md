# romeric.github.io

Plain HTML and one stylesheet. No build step: edit, commit, push.

| File | What it is |
| --- | --- |
| `index.html` | Home: about, news, publications, software |
| `goss.html`, `mixedps_elasticity.html` | Paper pages |
| `blog/_post-template.html` | Starting point for a blog post (not published, because of the leading `_`) |
| `assets/css/site.css` | All styling. Colours and fonts are in the first block |
| `assets/js/site.js` | Theme toggle, mobile menu, section highlighting |
| `assets/images/thumbs/` | The images pages actually load (small WebP copies) |

To preview locally, open `index.html` in a browser, or run `python -m http.server` in this folder and visit http://localhost:8000.

## Add a news item

In `index.html`, copy one `<li class="news-item">` block to the top of the `<ol class="news">` list and edit the date and text.
Tag styles: `tag` (paper), `tag tag-award`, `tag tag-talk`, `tag tag-teaching`.

## Add a paper

1. Put the PDF in `assets/docs/` and a thumbnail (about 1000 px wide, PNG, JPG or WebP) in `assets/images/thumbs/`.
2. In `index.html`, copy one `<article class="pub">` block into the right list (Journals, Conference Proceedings, Misc) and edit it.
3. No image? Use `<figure class="thumb plate" aria-hidden="true"><span>City<br>Year</span></figure>` instead.

To make a small WebP from a big image (optional; needs Python with Pillow):

```
python -c "from PIL import Image; im=Image.open('big.png'); im.thumbnail((1000,1000)); im.save('assets/images/thumbs/big.webp', quality=84)"
```

## Write a blog post

1. Copy `blog/_post-template.html` to `blog/my-post.html` (no leading underscore).
2. Edit the title, description and canonical address in `<head>`, then write the post. The template shows maths (`$...$`, `$$...$$`), code, figures and video.
3. The first time you add a post, paste this section into `index.html` just before the Open Source Software section, and add `<li><a href="#blog"><span class="num">V.</span>Blog</a></li>` to the sidebar `<nav>`:

```html
      <section class="section" id="blog">
        <div class="section-head"><h2>Blog</h2></div>
        <ol class="posts">
          <li>
            <time datetime="2027-01-15">Jan 2027</time>
            <div>
              <h3><a href="blog/my-post.html">Title of the post</a></h3>
              <p>One sentence about the post.</p>
            </div>
          </li>
        </ol>
      </section>
```

4. Add the page to `sitemap.xml`.

## Notes

- The theme follows the visitor's device setting until they press the toggle; their choice is remembered.
- Fonts (Fraunces, Newsreader, Courier Prime) come from Google Fonts; maths from KaTeX; code colours from highlight.js (blog only).
- Brand icons: Font Awesome Free, CC BY 4.0.
- Full-size originals of the paper images stay in `assets/images/` for regenerating thumbnails; pages load only `thumbs/`.
