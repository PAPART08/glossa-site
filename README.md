# Glossa website

The landing page for Glossa, a free Bible study app for the commentaries you already own.
It is published with GitHub Pages at https://papart08.github.io/glossa-site/.
Downloads are on the [Releases](https://github.com/PAPART08/glossa-site/releases/latest) page.

Plain HTML, CSS and JavaScript, with no build step. To preview it locally:

```bash
python3 -m http.server 8750 --directory .
```

The demo text in `assets/passages.js` comes from the Bibles bundled with Glossa: BSB and KJV (public domain) and
*Ang Pulong sa Dios* (CC BY-SA 4.0), with cross references from OpenBible.info (CC BY). The site's code is under
the MIT License (`LICENSE`); bundled texts, data and fonts keep their own licenses (`NOTICE.md`,
`assets/fonts/OFL.txt`).
