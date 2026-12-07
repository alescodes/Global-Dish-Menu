# Global Dish Menu

An interactive, one-page international food menu by **Alescode**.

Browse **100 dishes from 23 countries**, including Nigeria, Spain, and Japan.

## Features

- Expandable menu, dish search, and country filters
- Preparation times, ingredients, and cooking instructions
- Illustrative food photography
- Delivery and pickup area browsing, including Lagos neighborhoods
- Favorites saved on your device
- Chef inquiry drafts saved on your device
- Responsive white, green, black, and orange design

## Preview status

This repository contains the source code. The website has **not been published**.
No custom domain or public website URL has been configured.

Delivery and pickup coverage is sample data, not confirmed service availability.
Food photos are illustrative and may not depict the exact dish.
Chef inquiry drafts are stored in the browser only: no message is sent, no chef is contacted, and no booking is made.

## Run locally

Use Node.js 24 and pnpm.

```sh
pnpm install
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/world-table run dev
```

Open the local address printed by Vite.

The food website is frontend-only and does not require API keys or a database.
The workspace also includes shared API and database scaffolding for future development.

## Checks and build

```sh
pnpm run typecheck
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/world-table run build
```

The static website build is written to `artifacts/world-table/dist/public`.

## Project structure

- `artifacts/world-table/` — website
- `artifacts/world-table/src/data/` — dish catalogue and sample location coverage
- `artifacts/world-table/src/components/` — dish details, menu cards, and inquiry form
- `artifacts/world-table/public/images/` — illustrative food images
- `artifacts/api-server/` — API scaffolding
- `lib/` — shared workspace packages

## Future updates

Make changes to the website source, run the checks, and commit and push them to this repository.
Uploading code does not publish the website.
