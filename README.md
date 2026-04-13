# Northline Labs

Production-ready marketing site and launch assets for Northline Labs, an AI-enabled digital consultancy for growing SMBs.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- MDX content collections

## Local setup

1. Install dependencies:

```bash
corepack yarn install
```

2. Copy environment values:

```bash
cp .env.example .env.local
```

3. Start development:

```bash
corepack yarn dev
```

## Environment variables

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CALENDLY_URL`
- `FORMSPREE_ENDPOINT`
- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_CLARITY_ID`
- `NEXT_PUBLIC_META_PIXEL_ID`
- `NEXT_PUBLIC_LINKEDIN_PARTNER_ID`

## Content editing

- Blog posts live in [content/blog](/Users/jonathan.lemor/Desktop/Consulting/content/blog)
- Case studies live in [content/case-studies](/Users/jonathan.lemor/Desktop/Consulting/content/case-studies)
- Shared site content and structured data live in [data/site.ts](/Users/jonathan.lemor/Desktop/Consulting/data/site.ts)

## Deploy

Deploy on Vercel or Netlify. Set environment variables in the hosting provider, then run the standard Next.js build.
