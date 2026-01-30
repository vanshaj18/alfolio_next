# Google Analytics Setup

## Configuration

Google Analytics can be configured in two ways:

### Option 1: Configuration File (Recommended)

Edit `lib/config.ts`:

```typescript
export const siteConfig = {
  // ... other config
  enable_google_analytics: true,
  google_analytics: "G-XXXXXXXXXX", // Your GA4 Measurement ID
  // or for Universal Analytics: "UA-XXXXXXXXX"
};
```

### Option 2: Environment Variables

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Or for Universal Analytics:

```bash
NEXT_PUBLIC_GA_ID=UA-XXXXXXXXX
```

## Google Analytics ID Formats

- **GA4 (Google Analytics 4)**: `G-XXXXXXXXXX` (recommended)
- **Universal Analytics**: `UA-XXXXXXXXX` (legacy, being phased out)

## Features

- ✅ Automatic page view tracking
- ✅ Route change tracking (SPA navigation)
- ✅ Async script loading (non-blocking)
- ✅ Privacy-friendly (respects Do Not Track if configured)
- ✅ Works with both GA4 and Universal Analytics

## Testing

1. Enable analytics in config
2. Add your Google Analytics ID
3. Build and deploy: `npm run build`
4. Visit your site and check Google Analytics Real-Time reports

## Privacy

The implementation loads Google Analytics scripts asynchronously and tracks page views. For GDPR compliance, consider:
- Adding a cookie consent banner
- Respecting Do Not Track headers
- Using Google Analytics with IP anonymization

To enable IP anonymization, modify the `gtag('config')` call in `components/GoogleAnalytics.tsx`:

```typescript
gtag('config', gaId, {
  page_path: pathname,
  anonymize_ip: true, // Add this
});
```
