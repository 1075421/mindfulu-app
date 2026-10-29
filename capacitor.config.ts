import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.p21e29742a040497abb3b61622677afbf',
  appName: 'calm-inner-light',
  webDir: 'dist',
  // Never set this flag for a store archive: release uses bundled dist assets.
  ...(process.env.CAPACITOR_LIVE_RELOAD === 'true' ? {
    server: {
      url: 'https://21e29742-a040-497a-bb3b-61622677afbf.lovableproject.com?forceHideBadge=true',
      cleartext: true,
    },
  } : {}),
  ios: { contentInset: 'never', preferredContentMode: 'mobile' },
};

export default config;
