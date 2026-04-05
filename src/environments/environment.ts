import type { AppEnvironment } from '../app/models';

/** Local development — defaults to sandbox tier; UAT override allowed. */
export const environment: AppEnvironment = {
  production: false,
  deploymentTier: 'sandbox',
  allowUatOverride: true,
  appVersion: '4.2.0',
  /** Empty = direct provider calls. For local gateway: `http://127.0.0.1:3456` */
  backendBaseUrl: '',
  preferTokenBackend: false,
};
