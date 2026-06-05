# Deploy To Cloudflare Pages

This project is configured for Cloudflare Pages using Wrangler.
It now builds a safe `dist/` folder before deploy.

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

## Deploy (CLI)

```bash
npm run deploy
```

## Important: Cloudflare Dashboard command

Your error happened because Cloudflare executed `npx wrangler deploy` on a Pages project.
Use one of these settings instead:

- Build command: `npm run build`
- Build output directory: `dist`
- Deploy command (if you use one): `npx wrangler pages deploy dist --project-name portfolio`

If your project name is different, replace `portfolio` with your Pages project name.

## Local preview

```bash
npm run dev
```

## Notes

- `wrangler.toml` is configured with `pages_build_output_dir = "dist"`.
- The `_headers` file adds useful security and caching headers.
- If your Cloudflare project name is different, update the scripts in `package.json`.
- A fallback script `npm run deploy:worker` is available if you intentionally deploy as a Worker with static assets.
