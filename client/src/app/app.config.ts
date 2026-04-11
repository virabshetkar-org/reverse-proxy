import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { getRoutesFromMFEConfig, MFEConfig } from '../config';
import { MFE_CONFIG } from './shared/components/navbar/navbar.component';

export const createAppConfig = (mfeConfig: MFEConfig) => {
  const appConfig: ApplicationConfig = {
    providers: [
      provideBrowserGlobalErrorListeners(),
      provideZonelessChangeDetection(),
      provideRouter(getRoutesFromMFEConfig(mfeConfig)),
      { provide: MFE_CONFIG, useValue: mfeConfig },
    ],
  };
  return appConfig;
};
