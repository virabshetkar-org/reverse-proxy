import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export interface MFEMetadata {
  location: string;
  module: string;
  path: string;
}

export interface MFEConfig {
  mfes?: Record<string, MFEMetadata>;
  defaultRoute?: string;
  region?: string;
}

export const getManifestFromMFEConfig = (mfeConfig: MFEConfig) => {
  let res: Record<string, string> = {};
  for (const key in mfeConfig.mfes) {
    if (!Object.hasOwn(mfeConfig.mfes, key)) continue;
    const mfeMetadata = mfeConfig.mfes[key];
    res[key] = mfeMetadata.location;
  }

  return res;
};

export const getRoutesFromMFEConfig = (mfeConfig: MFEConfig) => {
  let res: Routes = [];
  for (const key in mfeConfig.mfes) {
    if (mfeConfig.mfes.hasOwnProperty(key)) {
      const mfeMetadata = mfeConfig.mfes[key];
      res.push({
        path: mfeMetadata.path,
        loadChildren: () => loadRemoteModule(key, mfeMetadata.module).then((r) => r.routes),
      });
    }
  }
  if (mfeConfig.defaultRoute) {
    res.push({
      path: '',
      pathMatch: 'full',
      redirectTo: mfeConfig.defaultRoute,
    });
  }
  return res;
};
