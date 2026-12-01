<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project conventions

## Mobile first

- Build from the smallest viewport up: base classes target phones (~320–390px), then layer enhancements with `sm:`, `md:` and `lg:` variants. Do not use `max-*` variants or desktop-down patches to make mobile fit.
- Check every UI change at 320, 390, 768, 1024 and 1920px wide before calling it done.
- Keep tap targets at least 40×40px and never put a required action behind a hover-only state.

## shadcn/ui first

- This is a shadcn/ui project (`components.json`, style `aria-maia`) built on React Aria Components with Tailwind CSS v4 tokens in `app/globals.css`.
- Use the primitives in `components/ui/` before writing custom markup. Add missing ones with `npx shadcn@latest add <component>` instead of hand-rolling equivalents.
- Use `Button` for actions and `LinkButton` (`components/ui/button.tsx`) for navigation. Both are React Aria components, so prefer `onPress` over `onClick` where it applies.
- Use semantic tokens (`bg-background`, `text-muted-foreground`, `border-border`), `size-*` for square dimensions, `cn()` for conditional classes, and `data-icon` on icons inside buttons. Lucide is the icon library.
- Page content lives in a `mx-auto w-full max-w-[1920px]` container with responsive horizontal padding.

