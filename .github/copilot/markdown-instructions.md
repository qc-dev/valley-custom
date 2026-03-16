# Markdown Content Guidelines

## Frontmatter

- Always include complete frontmatter with all required fields
- Use the `MarkdownLayout` for blog posts and content pages
- Frontmatter must be at the very top of the file

## Required Frontmatter Fields

```yaml
---
layout: ../../layouts/MarkdownLayout.astro
title: Your Post Title
author: Author Name
description: A brief description for SEO and social sharing
image:
  url: 'https://example.com/image.jpg'
  alt: 'Image description'
pubDate: 2025-01-15
tags: ['tag1', 'tag2', 'tag3']
---
```

## Content Structure

- Use `##` for main headings (h2) - `#` is reserved for the title
- Use `###` for subheadings (h3)
- Use `####` for sub-subheadings (h4)
- Wrap code in triple backticks with language identifier
- Use lists (ordered and unordered) for better readability

## Example Markdown Post

```markdown
---
layout: ../../layouts/MarkdownLayout.astro
title: Getting Started with Astro
author: John Doe
description: Learn how to build fast websites with Astro
image:
  url: '/blog-images/astro-intro.jpg'
  alt: 'Astro logo'
pubDate: 2025-01-15
tags: ['astro', 'tutorial', 'web-development']
---

## Introduction

This is an introduction to the topic. Use **bold** for emphasis and _italics_ for subtle emphasis.

### Key Concepts

- First concept with clear explanation
- Second concept with details
- Third concept with examples

### Ordered Steps

1. Step one in your process
2. Step two with instructions
3. Step three to complete the task

## Code Examples

Include code with proper syntax highlighting:

\`\`\`typescript
const greeting = "Hello, Astro!"
console.log(greeting)
\`\`\`

\`\`\`javascript
function calculate(a, b) {
return a + b
}
\`\`\`

## Links and Images

Add [links to other pages](/about) or [external resources](https://astro.build).

Images should have descriptive alt text:
![Descriptive alt text](/path/to/image.jpg)

## Conclusion

Wrap up with key takeaways and next steps.
```

## Typography

- The `prose` class is automatically applied to markdown content
- Headings are automatically styled with proper sizing and spacing
- Lists (ul/ol) are automatically styled with bullets/numbers
- Code blocks have syntax highlighting

## Best Practices

- Write clear, descriptive headings
- Use proper heading hierarchy (don't skip levels)
- Keep paragraphs focused and concise
- Use lists to break up dense information
- Always include meaningful alt text for images
- Use inline code with backticks for technical terms: `variable`
- Include code language identifier for syntax highlighting
- Add descriptive frontmatter for SEO
- Use tags to categorize content
- Keep image URLs relative to public/ folder or use absolute URLs
