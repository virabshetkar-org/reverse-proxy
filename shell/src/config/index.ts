export type MFEMetadata = {
  location: string;
  module: string;
  path: string;
};

export type MFEConfig = {
  mfes?: Record<string, MFEMetadata>;
  defaultRoute?: string;
  region?: string;
};

export const getManifestFromMFEConfig = (mfeConfig: MFEConfig) => {
  let res: Record<string, string> = {};
  for (const key in mfeConfig.mfes) {
    if (!Object.hasOwn(mfeConfig.mfes, key)) continue;
    const mfeMetadata = mfeConfig.mfes[key];
    res[key] = mfeMetadata.location;
  }

  return res;
};
