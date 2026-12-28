# play

Little no-login PWAs, served at https://play.saltymermaid.dev as a static-assets Cloudflare Worker (no script).
Plain static files: no build step, no backend, no secrets. Anyone with the link can open them,
so nothing personal goes here.

## Layout

    index.html          launcher listing the apps
    _headers            response headers (noindex, no-cache on service workers)
    wrangler.jsonc      Cloudflare config, including the play.saltymermaid.dev domain
    .assetsignore       files never uploaded (README, config, .git)
    <app>/index.html    the app (one self-contained page)
    <app>/manifest.webmanifest, sw.js, icon.svg, icon-192.png, icon-512.png, apple-touch-icon.png

Each folder is its own installable app: the manifest and service worker are scoped to it.

## Adding an app

1. Copy an existing folder (e.g. `pool/`) to `<new>/`.
2. Replace `index.html` with the new app. Keep the `<head>` install tags and the
   `serviceWorker.register("sw.js")` line at the bottom.
3. In `sw.js`, rename the cache prefix (`pool-v1` → `<new>-v1`, and the `startsWith`).
4. Edit `manifest.webmanifest` (name, colours) and the icons. Render PNGs from `icon.svg` on a Mac:

       qlmanage -t -s 512 -o /tmp <new>/icon.svg && cp /tmp/icon.svg.png <new>/icon-512.png
       sips -z 192 192 <new>/icon-512.png --out <new>/icon-192.png
       sips -z 180 180 <new>/icon-512.png --out <new>/apple-touch-icon.png

5. Add it to the launcher `index.html`, commit, then deploy:

       npx wrangler@4 deploy

All apps share one origin, so if an app uses `localStorage`, prefix keys with the app name
(`pool:scores`). Apps from Claude artifacts must not keep `window.claude.*` calls.

## Updating an app

Phones load the network copy when online, so a deploy shows up on the next open. Bump the cache
version in that app's `sw.js` (`pool-v1` → `pool-v2`) if you change the icons or manifest.

## Local preview

    python3 -m http.server 8090   # then http://localhost:8090

## License

[MIT](LICENSE)
