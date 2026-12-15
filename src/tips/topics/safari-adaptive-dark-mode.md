<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do I turn off Safari's Adaptive Dark Mode for one website?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Open the site in Safari, click the menu icon next to the address bar, and open the Adaptive Dark Mode sub-menu. It has three buttons: On, Off, and Disable for this website. Choose Disable for this website. That page returns to its normal look while Adaptive Dark Mode keeps working on other sites."
          }
        },
        {
          "@type": "Question",
          "name": "Why does Adaptive Dark Mode look wrong on some sites?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Adaptive Dark Mode darkens sites automatically, so it has to decide the colors for every page on its own. That works well most of the time, but on some sites the result can be off, such as text that is harder to read or an image that does not look right. You can turn it off for those sites, or use an extension like Dark Reader for a theme you can adjust."
          }
        },
        {
          "@type": "Question",
          "name": "Should I use Adaptive Dark Mode or Dark Reader for Safari?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Start with Adaptive Dark Mode, since it is built into Safari and free. If some sites still look wrong, or you want to adjust brightness, contrast and colors or set preferences per site, Dark Reader for Safari builds an adjustable dark theme for each page."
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

<p style="opacity: 0.7; font-size: 0.9rem;">Last updated 15 December 2026. Tested on Safari 27.3.</p>

Safari 27.3 added **Adaptive Dark Mode**, which automatically darkens websites that don't offer a dark theme of their own. It handles most pages well, but because it has to decide the colors for every site on its own, the result on some sites isn't what you want — text that's harder to read, or an image or logo that looks off.

Here's how to fix it, starting with the options already built into Safari.

## Turn off Adaptive Dark Mode for one site

To fix a single site that doesn't look right, turn Adaptive Dark Mode off just for that page:

1. Open the site in Safari.
2. Click the **menu icon** next to the address bar and open the **Adaptive Dark Mode** sub-menu.
3. It has three buttons — **On**, **Off**, and **Disable for this website**. Choose **Disable for this website**.

That page returns to its normal appearance while Adaptive Dark Mode keeps working everywhere else.

## Turn off Adaptive Dark Mode everywhere

To stop Safari darkening sites altogether, open the same **Adaptive Dark Mode** sub-menu and choose **Off**. Sites that ship their own dark theme will still follow your system setting.

## Check the site's own dark mode

Many sites include a dark theme of their own that follows your system appearance. If a page looks wrong only with Adaptive Dark Mode on, turn the feature off for that site and look for a dark mode option in the site's settings — a theme the site designed itself usually looks better than any automatic one.

## When Safari's built-in mode is enough

For plain, text-heavy pages, Adaptive Dark Mode is quick and needs nothing installed. If most sites look fine and only a few don't, the per-site switch above may be all you need.

## For more control: Dark Reader for Safari

Adaptive Dark Mode is automatic and applies to any site. [Dark Reader for Safari](https://apps.apple.com/us/app/dark-reader-for-safari/id1438243180?platform=iphone&ct=safari-adm-article) takes a different approach: it builds a dark theme for each page that you can adjust, which helps on sites where the built-in mode doesn't look right.

<a href="https://apps.apple.com/us/app/dark-reader-for-safari/id1438243180?platform=iphone&ct=safari-adm-article" target="_blank"
    rel="noopener" data-s="drsafari-tips-adaptive-badge">
    <img src="/images/app-store-badge.svg" width="200" alt="Download Dark Reader for Safari on the App Store" />
</a>

With Dark Reader you can:

- Adjust brightness, contrast and sepia
- Turn it on or off for individual sites
- [Set any background and text colors](/tips/safari-adaptive-dark-mode-colors/), or pick one of the designed color schemes

It's available for iPhone, iPad and Mac.

To set it up:

1. Install Dark Reader for Safari from the App Store.
2. Open **Safari → Settings → Extensions** and turn on Dark Reader.
3. Allow it to run on the sites you visit.
4. Tap the Dark Reader icon to fine-tune any page.

Turn Safari's Adaptive Dark Mode off first (see above) so the two don't darken pages at the same time.

## FAQ

### How do I turn off Adaptive Dark Mode for one site?

Open the site in Safari, click the **menu icon** next to the address bar, open the **Adaptive Dark Mode** sub-menu, and choose **Disable for this website** — its three buttons are On, Off, and Disable for this website.

### Should I use Adaptive Dark Mode or Dark Reader?

Start with Adaptive Dark Mode — it's built in and free. If some sites still look wrong, or you want to adjust colors, brightness and per-site settings, use Dark Reader for Safari.

### Does Dark Reader work on iPhone and iPad?

Yes. Dark Reader for Safari is available on iPhone, iPad and Mac.

## Related

- [How to change the dark mode colors in Safari](/tips/safari-adaptive-dark-mode-colors/)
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
