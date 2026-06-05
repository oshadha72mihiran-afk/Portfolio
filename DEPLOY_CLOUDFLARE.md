# Deploy To Cloudflare Pages

This project is configured for Cloudflare Pages using Wrangler.

## One-time setup

1. Install dependencies:

```bash
npm install
```

2. Authenticate Wrangler:

```bash
npx wrangler login
```

3. (Optional) Create the Pages project once from CLI if it does not exist yet:

```bash
npx wrangler pages project create portfolio
```

## Deploy

```bash
npm run deploy
```

## Local preview

```bash
npm run dev
```

## Notes

- `wrangler.toml` is already configured with `pages_build_output_dir = "."`.
- The `_headers` file adds useful security and caching headers.
- If your Cloudflare project name is different, update the scripts in `package.json`.
