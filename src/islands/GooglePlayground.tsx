import React, { useEffect, useState } from 'react';
import { PostHogProvider } from 'posthog-js/react';
import App from '../../App';

/**
 * The original Google-parody SPA, used as an Astro React island (client:only).
 * Rendered only in the browser so server/prerender builds never evaluate
 * browser-only code (posthog-js, framer-motion DOM APIs).
 */
export default function GooglePlayground() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-gray-500" aria-hidden="true">
        Loading interactive portfolio…
      </div>
    );
  }

  return (
    <PostHogProvider
      apiKey="phc_aYrxvW8tjCVyTC0Dgcqj2s7FGDeLXyb4ZKOVjc6uaTK"
      options={{
        api_host: 'https://us.i.posthog.com',
        defaults: '2025-05-24',
        capture_exceptions: true,
        debug: false,
      }}
    >
      <App />
    </PostHogProvider>
  );
}
