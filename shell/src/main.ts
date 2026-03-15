import { initFederation } from '@angular-architects/native-federation';
import { getManifestFromMFEConfig, MFEConfig } from './config';

const init = async () => {
  const res = await fetch('/config/federation.manifest.json');
  let data: MFEConfig = {};
  if (res.ok) {
    data = await res.json() as MFEConfig;
  }
  console.log(data);
  const manifest = getManifestFromMFEConfig(data);
  console.log(manifest);
  
  await initFederation(manifest);
  await import('./bootstrap');
};

init().catch(console.error);
