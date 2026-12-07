# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Deploy to Vercel

All page data, Reel covers, illustrations, favicon, and the Storyline PDF are committed locally in this repository. No Lovable CDN connection is needed to display the site.

1. Push this repository to GitHub and import it into Vercel.
2. Keep the included `vercel.json` build command: `bun run build`.
3. Deploy. When Vercel sets its `VERCEL` environment variable, the build automatically uses Nitro's `vercel` preset and generates Vercel's serverless output.

The category recommendation feature uses Lovable AI Gateway. Configure its required gateway credentials in Vercel if you use that feature outside Lovable; the rest of the site does not require them.
