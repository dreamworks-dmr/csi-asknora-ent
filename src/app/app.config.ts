import { APP_INITIALIZER, ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { environment } from '../environments/environment';
import { APP_ENVIRONMENT } from './tokens/environment.token';
import { StorageService } from './services/storage.service';
import { SecretsYamlVaultService } from './services/secrets-yaml-vault.service';
import { appRoutes } from './app.routes';

export function storageIdbHydrateFactory(storage: StorageService): () => Promise<void> {
  return () => storage.hydrateIndexedDbFallback();
}

export function secretsYamlVaultHydrateFactory(vault: SecretsYamlVaultService): () => Promise<void> {
  return () => vault.hydrateFromStorage();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes, withComponentInputBinding()),
    provideHttpClient(),
    provideAnimations(),
    { provide: APP_ENVIRONMENT, useValue: environment },
    {
      provide: APP_INITIALIZER,
      useFactory: storageIdbHydrateFactory,
      deps: [StorageService],
      multi: true,
    },
    {
      provide: APP_INITIALIZER,
      useFactory: secretsYamlVaultHydrateFactory,
      deps: [SecretsYamlVaultService],
      multi: true,
    },
  ],
};
