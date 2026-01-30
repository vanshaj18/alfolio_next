# Migration Guide

This guide will help you migrate your content from the Jekyll site to the Next.js version.

## Quick Start

1. **Install dependencies:**
   ```bash
   cd new_version
   npm install
   ```

2. **Copy content files:**
   ```bash
   # Option 1: Use the migration script
   ./scripts/migrate-content.sh
   
   # Option 2: Manual copy
   cp -r ../_posts/* content/posts/
   cp -r ../_news/* content/news/
   cp -r ../_projects/* content/projects/
   cp -r ../_pages/* content/pages/
   cp ../_bibliography/*.bib content/bibliography/
   ```

3. **Copy assets:**
   ```bash
   cp -r ../assets/img/* public/assets/img/
   cp -r ../assets/pdf/* public/assets/pdf/
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

## Content File Changes

### Frontmatter

The frontmatter format remains mostly the same, but note:

- **Arrays**: Use YAML array syntax `tags: [tag1, tag2]` instead of space-separated strings
- **Liquid templates**: Remove Liquid template syntax like `{% include figure.html %}` and replace with HTML `<img>` tags or use the `<Figure>` component
- **Dates**: Keep the same date format, but ensure they're valid ISO dates

### Example Conversion

**Before (Jekyll):**
```markdown
---
tags: formatting links
---
{% include figure.html path="assets/img/photo.jpg" %}
```

**After (Next.js):**
```markdown
---
tags: [formatting, links]
---
<img src="/assets/img/photo.jpg" alt="" class="img-fluid" />
```

Or use the Figure component in React:
```tsx
<Figure path="assets/img/photo.jpg" alt="Description" />
```

## Known Differences

1. **Liquid Templates**: The Next.js version doesn't support Liquid templates. You'll need to:
   - Replace `{% include %}` with React components or HTML
   - Replace `{{ site.variable }}` with direct values or use the config
   - Remove `{% for %}` loops (handled in React components)

2. **Image Paths**: 
   - Jekyll: `assets/img/image.jpg`
   - Next.js: `/assets/img/image.jpg` (note the leading slash)

3. **Links**:
   - Jekyll: `{{ post.url | relative_url }}`
   - Next.js: `/blog/${post.slug}` or use Next.js `<Link>` component

4. **Markdown Processing**:
   - The Next.js version uses `remark` and `rehype` instead of Kramdown
   - Some syntax differences may exist

## Building for Production

```bash
npm run build
```

This creates a static export in the `out` directory that can be deployed to any static hosting service.

## Troubleshooting

### Images not loading
- Ensure images are in `public/assets/img/`
- Use absolute paths starting with `/` in markdown
- Check browser console for 404 errors

### Styles not applying
- Ensure SCSS is compiling correctly
- Check that `styles/main.scss` is imported in `app/layout.tsx`
- Verify Bootstrap CSS is loading

### Markdown not rendering
- Check frontmatter format (must be valid YAML)
- Ensure file has `.md` extension
- Check console for parsing errors

### Dark mode not working
- Ensure `theme.js` and `dark_mode.js` are in `public/assets/js/`
- Check that scripts are loading in browser DevTools
- Verify `enable_darkmode: true` in `lib/config.ts`

## Next Steps

1. Review all content files for Liquid template syntax
2. Test all pages and links
3. Verify images and PDFs are accessible
4. Test dark mode toggle
5. Check responsive design on mobile devices
6. Build and test production build
