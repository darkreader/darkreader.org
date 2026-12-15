<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I make my website support dark mode?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Provide a dark theme with the prefers-color-scheme CSS media query, and declare color-scheme: light dark so the browser knows your site handles both schemes. Once you ship a real dark theme, automatic features such as Safari's Adaptive Dark Mode defer to your design instead of applying their own filter."
      }
    },
    {
      "@type": "Question",
      "name": "How do I stop Dark Reader from changing my website?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Add the meta tag color-scheme with content set to dark to the page head. It tells Dark Reader your page is already dark, so it keeps your own design instead of generating a theme over it."
      }
    },
    {
      "@type": "Question",
      "name": "Can I add a dark mode toggle using Dark Reader?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The open-source darkreader npm package uses the same engine as the browser extension. Call enable(), auto() or disable() to generate a dark theme for your own site on demand."
      }
    }
  ]
}
</script>

# How to adopt your website for dark mode

Browsers and extensions now darken pages on their own — Safari's **Adaptive Dark Mode** and the **Dark Reader** extension among them. When your site ships its own dark theme, you decide how it looks. When it doesn't, an automatic filter decides for you, and the result can be inconsistent. Here's how to take control for both.

*Just browsing, not building a site? See [Safari Adaptive Dark Mode not working? Here's the fix](/tips/safari-adaptive-dark-mode/).*

## 1. Ship a real dark theme

Define your colors as variables and override them inside a `prefers-color-scheme: dark` media query:

```css
:root {
  --bg: #ffffff;
  --text: #1a1a1a;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #181a1b;
    --text: #e8e6e3;
  }
}

body {
  background: var(--bg);
  color: var(--text);
}
```

## 2. Declare that you support both schemes

Set `color-scheme` so the browser renders form controls, scrollbars and system defaults to match — and knows it doesn't need to darken the page for you:

```css
:root {
  color-scheme: light dark;
}
```

Once a genuine dark theme is in place, Safari's Adaptive Dark Mode and similar auto-darkening features step aside and show your design instead of a generated one.

## 3. Tell Dark Reader you already have dark mode

Dark Reader generates its own theme by default. Declaring your color scheme in the `<head>` tells both the browser and Dark Reader that your site already handles dark mode, so it won't darken the page a second time:

```html
<meta name="color-scheme" content="dark">
```

Use `content="dark"` for a page that is already dark, or `content="light dark"` if you switch themes based on the visitor's preference.

## 4. Optional: add a dark mode toggle with Dark Reader

The extension's engine is open source and published as the [`darkreader`](https://www.npmjs.com/package/darkreader) npm package, so you can offer the same one-click dark mode on your own site:

```js
import { enable, auto, disable } from 'darkreader';

// Follow the system setting
auto({ brightness: 100, contrast: 90, sepia: 10 });

// Or wire it to a button
enable({ brightness: 100, contrast: 90, sepia: 10 });
disable();
```

## Quick checklist

- A dark theme built with `prefers-color-scheme`
- `color-scheme` declared in CSS or a `<meta name="color-scheme">` tag
- `content="dark"` on pages that are already dark, so Dark Reader skips them
- Tested in Safari with Adaptive Dark Mode on, and with the Dark Reader extension installed

## FAQ

### How do I stop Dark Reader from changing my website?

Add `<meta name="color-scheme" content="dark">` to the page head. It tells Dark Reader your page is already dark, so it keeps your own design instead of generating a theme over it.

### Will my dark theme turn off Safari's Adaptive Dark Mode?

When your site declares a dark theme through `prefers-color-scheme` and `color-scheme`, automatic darkening defers to it, so visitors see the theme you designed rather than a filtered version.

## Related

- [Safari 27.3 Adaptive Dark Mode not working? Here's the fix](/tips/safari-adaptive-dark-mode/)
- [How to change the dark mode colors in Safari](/tips/safari-adaptive-dark-mode-colors/)

<style>
    darkreader-ios-static,
    darkreader-ios-side {
        display: none;
    }

    /* Hide the support-us donate mascot on this page. */
    darkreader-donate-mascot {
        display: none;
    }

    /* Hide the right-side "buy" block for Safari users (the audience this page
       sends to the Safari app). @supports (-webkit-hyphens: none) matches Safari
       and iOS WebKit browsers only. With the side column gone, collapse the grid
       to a single centered column so the content isn't left-aligned. */
    @supports (-webkit-hyphens: none) {
        .page-grid-side {
            display: none;
        }
        .page-grid-body {
            grid:
                "v2" auto
                "header" auto
                "inside" auto
                "content" auto
                "footer" auto
                / auto;
            max-width: 40rem;
        }
    }
</style>
