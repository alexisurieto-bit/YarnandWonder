# Yarn & Wonder by Ivie — local setup

## Requirements

- Bun (recommended; this project includes `bun.lock`)
- A backend environment for saved order/contact requests and owner-notification emails

## Install dependencies

```sh
bun install
```

## Configure the environment

```sh
cp .env.example .env
```

Fill in `.env` with your own backend values. Never commit this file or share private keys. The real `.env` is intentionally not included in this source archive.

## Run the development server

```sh
bun run dev
```

## Create a production build

```sh
bun run build
```

## Preview the production build

```sh
bun run preview
```

## Run tests

```sh
bun run test
```

## Notes

- Product and gallery images use the included Lovable asset pointer files.
- Order requests and contact messages need the backend environment configured; the website's visual pages can be run without sharing the original project's credentials.
- No `node_modules`, build output, Git metadata, caches, or real environment secrets are included.
