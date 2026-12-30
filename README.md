# Rubato Blog — editorial Grav theme

An editorial blog theme for Grav, inspired by Rubato’s visual identity: warm grid paper, dark ink, bright yellow accents, signal red, and Archivo Black and Schibsted Grotesk typography. The theme is reusable: the site name, navigation, introductory copy, links, logo and browser icons can all be configured in Grav.

## Installation

1. Copy the rubato-grav-theme folder into your Grav site’s user/themes/ directory.
2. In user/config/system.yaml, set pages.theme to rubato-grav-theme.
3. Create a journal page using the Journal template, then add child pages using the Article template.
4. The optional demo pages are available in _demo/pages/01.blog/; you can also write your own content.

The Grav site title is used as the default header name. Theme settings can override it, change the journal path and label, add a header action link, and upload a logo, favicon or Apple touch icon. The journal page has editable intro text and an optional feature block. Articles use Grav Markdown and provide fields for category, summary, cover image, image caption and author.

## Templates and files

- templates/blog.html.twig: journal landing page and article listing.
- templates/item.html.twig: article page.
- templates/default.html.twig: simple content page.
- blueprints/blog.yaml and blueprints/item.yaml: editorial fields in the Grav Admin.
- blueprints.yaml: theme settings, including logo and browser icons.
- css/theme.css: responsive visual styles.
- images/favicon.svg: default favicon used when no custom icon is uploaded.
- _demo/pages/01.blog/: optional Grav demo content with a journal page and two generic sample articles.

## Browser icons and logo

Open Configuration → Themes → Rubato Blog. Upload a PNG, SVG or ICO file under Favicon. The included SVG is used by default. An optional 180 × 180 px PNG can be uploaded as the Apple touch icon for iOS home screen bookmarks. The optional site logo appears in the header and footer in place of the text site name. Uploads are stored in the theme folder, so keep a copy before replacing or updating the theme.

## Customization

Site-wide identity and navigation settings are in Configuration → Themes → Rubato Blog. Home page copy and the optional feature block are edited on the journal page itself. No plugins are required. The theme loads its fonts from Google Fonts; replace the font link in templates/partials/base.html.twig if you prefer to host them locally.

## Grav Repository listing

The package includes the GPM metadata, a Grav theme PHP class, a compatible version declaration, and square listing images. The theme demo URL is https://rubato.video. Optional sample pages are packaged in `_demo/` for Grav's demo-content installer.
