<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can you change the colors in Safari's Adaptive Dark Mode?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Adaptive Dark Mode darkens sites automatically and only offers three buttons: On, Off, and Disable for this website. There are no background or text color settings. To choose your own dark mode colors in Safari, use an extension such as Dark Reader for Safari."
          }
        },
        {
          "@type": "Question",
          "name": "How do I set my own dark mode colors in Safari?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Install Dark Reader for Safari, open it on any page, and open Settings. Set the background and text colors, then fine-tune them with the hue, saturation and lightness sliders. You can enable it per site or pick a saved theme preset."
          }
        }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "name": "Dark Reader for Safari",
      "operatingSystem": "iOS, iPadOS, macOS",
      "applicationCategory": "BrowserApplication",
      "url": "https://apps.apple.com/us/app/dark-reader-for-safari/id1438243180"
    }
  ]
}
</script>

# How to change the dark mode colors in Safari

<p style="opacity: 0.7; font-size: 0.9rem;">Last updated 15 December 2026. Tested on Safari 27.3.</p>

Safari's **Adaptive Dark Mode** darkens websites for you, but it doesn't let you choose the colors. Its control has only three buttons — **On**, **Off**, and **Disable for this website** — and no setting for the background or text color. If you want dark pages in your own colors, you need an extension that builds the theme itself, such as **[Dark Reader for Safari](https://apps.apple.com/us/app/dark-reader-for-safari/id1438243180?platform=iphone&ct=safari-adm-colors)**.

## Adaptive Dark Mode has no color settings

The built-in feature is automatic by design: it decides the colors for every site so you don't have to. That keeps it simple, but it also means there's no way to make the background a little lighter, warm up the text, or match a palette you prefer. For that, you need a tool that lets you set the colors directly.

If a site looks broken rather than just the wrong color, start with [how to fix Safari's Adaptive Dark Mode](/tips/safari-adaptive-dark-mode/).

## Set your own background and text colors with Dark Reader

<a href="https://apps.apple.com/us/app/dark-reader-for-safari/id1438243180?platform=iphone&ct=safari-adm-colors" target="_blank"
    rel="noopener" data-s="drsafari-tips-colors-badge">
    <img src="/images/app-store-badge.svg" width="200" alt="Download Dark Reader for Safari on the App Store" />
</a>

Dark Reader builds a dark theme for each page and gives you direct control over the colors:

<img src="/images/dr-ios-3.png" alt="Dark Reader for Safari on iPhone: Background color and Text color with Hue, Saturation and Lightness sliders" style="width: 100%; max-width: 15rem; border-radius: 0.75rem; box-shadow: 0 0 0 0.0625rem var(--color-hover);" loading="lazy" />

1. Install Dark Reader for Safari from the App Store.
2. Open a website, open the Dark Reader menu, and tap **Settings**.
3. Set the **Background color** and **Text color**.
4. Fine-tune with the **Hue**, **Saturation** and **Lightness** sliders until the page looks right.

## Save a preset or per-site colors

Once you've found colors you like, keep them. Dark Reader can enable or disable per website, and you can pick a saved theme under **Choose a theme**:

<img src="/images/dr-ios-2.png" alt="Dark Reader for Safari on iPhone: On, Auto and Off, per-site toggle, and theme presets under Choose a theme" style="width: 100%; max-width: 15rem; border-radius: 0.75rem; box-shadow: 0 0 0 0.0625rem var(--color-hover);" loading="lazy" />

It works on iPhone, iPad and Mac.

## FAQ

### Can I change the colors in Adaptive Dark Mode?

No. Adaptive Dark Mode only has On, Off, and Disable for this website — there's no color setting. To choose colors, use Dark Reader for Safari.

### How do I set custom dark mode colors in Safari?

Install Dark Reader for Safari, open it on a page, and in **Settings** set the background and text colors, then adjust the hue, saturation and lightness sliders. You can enable it per site or pick a preset.

## Related

- [Safari 27.3 Adaptive Dark Mode not working? Here's the fix](/tips/safari-adaptive-dark-mode/)
- [How to adopt your website for Adaptive Dark Mode and Dark Reader](/tips/dark-mode-for-developers/)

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
