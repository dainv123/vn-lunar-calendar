# Lịch Việt

Static Vietnamese lunar calendar for **Cloudflare** (no backend).

Solar + lunar month grid, **chọn ngày theo việc** (Hoàng Đạo / Trực / kỵ nhật), Can Chi, tiết khí, giờ hoàng đạo, and Vietnamese holidays.

Ze Ri rules: [`docs/rules.md`](docs/rules.md) (APIs from [@lichta/core](https://lichta.zeforc.com/api)).

## Stack

- Plain HTML / CSS / ESM JavaScript
- [`@lichta/core`](https://www.npmjs.com/package/@lichta/core) via jsDelivr ESM (Dương ↔ Âm, Can Chi, Giờ Hoàng Đạo, Tiết Khí, Trực)
- [`vietnamese-days`](https://www.npmjs.com/package/vietnamese-days) via jsDelivr ESM (ngày lễ / lễ âm)

## Local preview

```bash
npm run preview
# → http://localhost:4173
```

Or any static file server from the repo root.

```bash
npm run smoke
```

## Cloudflare

Static root deploy via Workers assets (`wrangler.toml` → `[assets] directory = "."`).

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Deploy command | `npx wrangler deploy` or `npm run deploy` |
| App build | none (no bundler) |

`_headers` at the repo root covers cache/security. Notes: [`docs/cloudflare-pages.md`](docs/cloudflare-pages.md).

```bash
npm run deploy          # wrangler deploy (needs Cloudflare auth)
npm run preview         # local static server
```

## Design notes

Tokens live in `css/tokens.css` with comments naming the source skill for each family (elayadesign landing-page-design, ibelick baseline-ui, and project UI rules).
