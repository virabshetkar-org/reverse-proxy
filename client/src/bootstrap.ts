import { bootstrapApplication } from '@angular/platform-browser';
import { createAppConfig } from './app/app.config';
import { App } from './app/app';
import { MFEConfig } from './config';

export const bootstrapApp = async (mfeConfig: MFEConfig) => {
  await bootstrapApplication(App, createAppConfig(mfeConfig)).catch(console.error);
};
