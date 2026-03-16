# Astro Component Guidelines

## File Structure

- Use `.astro` extension for Astro components
- Place pages in `src/pages/` directory (file-based routing)
- Place layouts in `src/layouts/` directory
- Place reusable components in `src/components/`

## Component Patterns

- Use the frontmatter (---) section for imports and logic
- Import the site config from `@/config` for site-wide settings
- Use `@/` alias for imports from the `src/` directory
- Prefer TypeScript for type safety

## Example Astro Component

```astro
---
import Layout from '@/layouts/Layout.astro'
import {siteConfig} from '@/config'

const {title = siteConfig.name} = Astro.props
---

<Layout title={title}>
  <div class="container max-w-4xl mx-auto px-4 py-8">
    <slot />
  </div>
</Layout>
```

## SEO & Metadata

- Always include proper meta tags using the configured props for the Layout.astro Wrapper

## Styling

- Use UnoCSS utility classes (Tailwind-compatible)
- Follow mobile-first responsive design patterns
- Consistency, reference other files and be consistent for sizing, color, etc.
- Don't make up your own style decisions, like do not randomly add a rounded border if you don't see that anywhere else.
- Do not use ANY plain css. Only UnoCSS utility classes for styling.

## More

- Only use astro Picture element for photos in any .astro file, never use <img> tags without asking.
