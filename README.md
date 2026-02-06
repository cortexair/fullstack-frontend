# Fullstack Frontend

Next.js frontend that uses shared types from `@cortexair/fullstack-types`.

## Setup

```bash
pnpm install
pnpm dev
```

## Type Safety

Types are imported from the shared npm package:

```typescript
import type { User, Item, ApiResponse } from '@cortexair/fullstack-types';
```

## Keeping Types in Sync

When types change:
1. Publish new version of `@cortexair/fullstack-types`
2. Update dependency version here
3. Fix type errors
4. Deploy

This requires coordination between frontend and backend teams.
