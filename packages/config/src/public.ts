import type { PageConfig } from '@flarewatch/shared';

export const pageConfig: PageConfig = {
  title: 'Homelab Status',
  timezone: 'America/New_York',
  visibility: 'private',
  links: [
    { label: 'GitHub', link: 'https://github.com/mccannical/flarewatch' },
    { label: 'Cloudflare', link: 'https://www.cloudflare.com/' },
  ],
  group: {
    'Core Infrastructure': ['home-assistant', 'brain-server'],
    'Scheduled Jobs': ['nightly-backup'],
  },
};
