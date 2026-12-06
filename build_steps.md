# Build Steps for Seed

Seed is built from one codebase into two targets that share the same UI.

## Website (Cloudflare)

 - pnpm build
 - Output: `dist` — deployed by `npx wrangler deploy` (see `wrangler.jsonc`)

## Google Chrome extension

 - pnpm build:extension
 - cd dist-extension
 - zip -r ../extension.zip .

Extension-only files (manifest, background/content scripts, icons) live in `extension/`
and are copied into `dist-extension` only by the extension build.
On the website, the Forms tab works but "Inject into form" is disabled, since it needs Chrome extension APIs.
