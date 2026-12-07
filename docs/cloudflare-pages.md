# Cloudflare deploy notes

This repo is a **static** site (HTML/CSS/JS at the repository root).

## Workers Builds (current Git deploy)

Your Cloudflare log runs `npx wrangler deploy`. That needs a Workers static-assets config (not Pages-only `pages_build_output_dir`).

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Install / build | `npm clean-install` is fine (no app build step) |
| Deploy command | `npx wrangler deploy` or `npm run deploy` |

In-repo: `wrangler.toml` uses:

```toml
[assets]
directory = "."
```

`_headers` stays at the asset root for cache/security headers.

## Classic Pages Git (optional)

If you use **Pages** without a wrangler deploy step:

| Setting | Value |
| --- | --- |
| Framework preset | **None** |
| Build command | *(leave empty)* |
| Build output directory | `/` |

Do **not** set Deploy command to `npx wrangler deploy` unless `wrangler.toml` has `[assets]` as above.

## Verify after deploy

1. Open the deployment URL from Cloudflare.
2. Confirm **Lịch Việt** brand, month grid, and day detail load.
3. Navigate months and select a day; check mobile sheet on a phone viewport.
4. Optional: attach a custom domain under the project’s **Custom domains**.
