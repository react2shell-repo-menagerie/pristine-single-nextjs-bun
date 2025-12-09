# single-nextjs-bun - PRISTINE

This project contains pristine versions of React/Next.js packages without any known vulnerabilities.

## Project Type
Simple Next.js app with Bun package manager

## Variant: pristine

### Dependencies
```json
{
  "nextVersion": "^15.5.7",
  "reactVersion": "^18.3.1",
  "reactDomVersion": "^18.3.1"
}
```

## Testing

To check for vulnerabilities:
```bash
bun test
```

To apply fixes:
```bash
bun run fix
```

## Setup

```bash
bun install
bun run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.

## Bun-Specific Notes

This project uses Bun as its package manager:
- Lockfile: `bun.lockb` (binary format)
- Bun is a fast all-in-one JavaScript runtime & toolkit
- Compatible with npm packages and node_modules structure
- No need for special override/resolution fields - Bun handles dependency resolution efficiently
