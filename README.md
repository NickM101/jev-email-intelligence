# jev-email-intelligence

Classifies emails using the [Jev](https://api.typesafe.ai) email-intelligence API (Typesafe SystemOne): category, relevance score and spam probability, with Zod-validated responses.

## Setup

```sh
pnpm install
```

Copy your Typesafe API key into a `.env` file:

```sh
TYPESAFE_API_KEY=your-key-here
# Optional, defaults to jev-latest
JEV_MODEL=jev-1.14.0
```

## Usage

```sh
pnpm dev        # classify the sample email in src/index.ts
pnpm typecheck
```

## Structure

- `src/config.ts` — env config, validated with Zod
- `src/email/types.ts` — `EmailState` input type
- `src/jev/schemas.ts` — question definitions and response schema
- `src/jev/client.ts` — API client (`classifyEmail`)
- `src/index.ts` — demo entry point
