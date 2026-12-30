import type { WorkerConfig } from '@flarewatch/shared';

export const workerConfig: WorkerConfig = {
  hubLocation: 'enam',
  monitors: [
    {
      id: 'home-assistant',
      name: 'Home Assistant',
      method: 'HEARTBEAT',
      periodSeconds: 300,
      graceSeconds: 120,
    },
    {
      id: 'brain-server',
      name: 'Brain Server',
      method: 'HEARTBEAT',
      periodSeconds: 300,
      graceSeconds: 120,
    },
    {
      id: 'nightly-backup',
      name: 'Nightly Backup',
      method: 'HEARTBEAT',
      periodSeconds: 86400,
      graceSeconds: 3600,
    },
  ],
};
