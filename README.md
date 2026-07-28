# cybulski.co

A one-page personal site. No build step, no dependencies, no analytics, no third-party requests.

```
index.html          the page
styles.css          all of it
main.js             the Warsaw clock, and the email
favicon.svg         KC monogram
apple-touch-icon.png
og-image.png        1200×630 social card
fonts/              self-hosted woff2 subsets (~42 KB, 4 files)
_render/            sources for og-image.png and apple-touch-icon.png
```

## Design

| | |
|---|---|
| Paper | `#F4F1EC` |
| Ink | `#1A1917` |
| Display | Instrument Serif |
| Micro | IBM Plex Mono |

The name is sized `clamp(3rem, min(25vw, 30vh), 22rem)` — width sets the scale on
phones, height sets it on desktop, so the type fills the measure at any aspect
ratio without ever making the page scroll.

The entrance is held until `document.fonts.ready` so the reveal happens once
rather than re-flowing mid-animation. It always resolves — there's a 1.2 s
timeout, and a `<noscript>` block that shows everything if JS never runs.
`prefers-reduced-motion` turns all of it off.

## The email address

`krzysztof@cybulski.co` appears in **no** served file. `main.js` holds two
base64 halves and joins them with `String.fromCharCode(64)` on the first sign of
a human — pointer, focus, scroll, or keypress — then sets a real `mailto:` on the
anchor, so it stays a normal, cmd-clickable, keyboard-accessible link.

To verify after any change:

```sh
curl -s https://cybulski.co/ https://cybulski.co/main.js \
  | grep -Eo '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'
# should print nothing
```

## Local

```sh
python3 -m http.server 8765
# → http://localhost:8765
```

Paths are root-absolute (`/styles.css`), so open it through a server, not
`file://`.

## Deploying

Pushing to `main` on `krzysztofcybulski/krzysztofcybulski.github.io` publishes to
<https://krzysztofcybulski.github.io> automatically. `.nojekyll` is present so
GitHub serves the files as-is.

### Pointing cybulski.co at it

1. Cloudflare DNS — and set both records to **DNS only** (grey cloud), not
   proxied. GitHub terminates TLS itself; the orange cloud causes a redirect
   loop.

   | Type | Name | Value |
   |---|---|---|
   | `CNAME` | `@` | `krzysztofcybulski.github.io` |
   | `CNAME` | `www` | `krzysztofcybulski.github.io` |

2. Repo → Settings → Pages → **Custom domain** → `cybulski.co` → Save. That
   commits a `CNAME` file for you; don't add one by hand before DNS resolves, or
   the `github.io` URL will redirect to a domain that isn't answering yet.
3. Wait for the check to pass, then tick **Enforce HTTPS**.
4. In Cloudflare, set SSL/TLS mode to **Full (strict)**.

## Licenses

Instrument Serif and IBM Plex Mono are SIL Open Font License 1.1 — see
`fonts/OFL-*.txt`.
