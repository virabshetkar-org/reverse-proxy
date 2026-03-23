import { initFederation } from '@angular-architects/native-federation';
import { getManifestFromMFEConfig, MFEConfig } from './config';

const init = async () => {
  const res = await fetch('/config/frontend/federation.manifest.json');
  let data: MFEConfig = {};
  if (res.ok) {
    data = (await res.json()) as MFEConfig;
  }

  const manifest = getManifestFromMFEConfig(data);

  await initFederation(manifest);
  const { bootstrapApp } = await import('./bootstrap');
  await bootstrapApp(data);
};

init().catch(console.error);
