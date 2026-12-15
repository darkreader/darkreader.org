<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Why doesn't Safari 27.3 Adaptive Dark Mode work on some websites?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Adaptive Dark Mode applies the same darkening filter to every page. Simple pages look fine, but sites with custom colors, images and background graphics can end up with washed-out text, inverted images and logos, or a white flash as the page loads. There is no per-site control or brightness adjustment to correct it."
          }
        },
        {
          "@type": "Question",
          "name": "How do I fix Safari Adaptive Dark Mode problems?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Install Dark Reader for Safari from the App Store, then open Safari, go to Settings, then Extensions, and turn it on. Dark Reader builds a dark theme for each page instead of applying one blanket filter, and adds per-site settings, brightness and contrast controls, and image and logo protection."
          }
        },
        {
          "@type": "Question",
          "name": "Is Dark Reader better than Safari's built-in Adaptive Dark Mode?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "On sites where Adaptive Dark Mode washes out text or inverts images, yes. Dark Reader builds a readable dark theme for each page and lets you adjust brightness and contrast, choose any background and text colors, switch it off for individual sites, and keep images and logos looking natural."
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

# Safari 27.3 Adaptive Dark Mode not working? Here's the fix

Safari 27.3 added **Adaptive Dark Mode**, which darkens sites that don't ship a dark theme of their own. It's fine on plain pages, but on many real sites it washes out text, inverts images and logos, or flashes white as the page loads — with no way to correct it.

If that's happening to you, install **[Dark Reader for Safari](https://apps.apple.com/us/app/dark-reader-for-safari/id1438243180)**. It builds a dark theme for each page instead of applying one blanket filter, and lets you fix anything that still looks off.

## Why Adaptive Dark Mode looks broken on some sites

The built-in feature runs the same darkening filter on every page. That works for simple text, but real sites use colors, images and background graphics the filter can't read, so you get:

- Washed-out, low-contrast text
- Inverted or discolored images, logos and icons
- A white flash before the page turns dark
- No per-site control, and no brightness or contrast adjustment

## Fix it with Dark Reader for Safari

<a href="https://apps.apple.com/us/app/dark-reader-for-safari/id1438243180" target="_blank"
    rel="noopener" data-s="drsafari-tips-adaptive-badge">
    <img src="/images/app-store-badge.svg" width="200" alt="Download Dark Reader for Safari on the App Store" />
</a>

1. Install Dark Reader for Safari from the App Store.
2. Open **Safari → Settings → Extensions** and turn on Dark Reader.
3. Allow it to run on the sites you visit.
4. Tap the Dark Reader icon to fine-tune any page.

## What you get over the built-in option

- A dark theme generated per page, not one blanket filter
- Brightness, contrast and sepia sliders
- Per-site on/off and custom settings
- Image and logo protection, so photos stay natural
- Any background and text colors you like, or a ready-made preset

It works the same on iPhone, iPad and Mac, so your settings follow you everywhere you use Safari.

## FAQ

### Should I turn off Safari's Adaptive Dark Mode?

Yes. Switch it off so the two don't darken the page at once, then let Dark Reader take over.

### Does it work on iPhone and iPad?

Yes. Dark Reader for Safari runs on iOS, iPadOS and macOS, and your per-site settings carry across them.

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
