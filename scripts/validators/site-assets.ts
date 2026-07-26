/**
 * Confirm the static assets every page depends on are present in public/.
 */
import path from 'node:path';

import {
  PUBLIC_DIR,
  createIssueCollector,
  fileExists,
  type ValidatorResult,
} from './shared.ts';

const REQUIRED_ASSETS = ['favicon.svg', 'robots.txt'] as const;

export async function validateSiteAssets(): Promise<ValidatorResult> {
  const { issues, error } = createIssueCollector();

  for (const asset of REQUIRED_ASSETS) {
    const full = path.join(PUBLIC_DIR, asset);
    if (!(await fileExists(full))) {
      error(`public/${asset}`, 'required site asset is missing');
    }
  }

  return { name: 'Site Assets', issues };
}
