export type Environment = 'local' | 'staging' | 'production';

export function getCurrentEnvironment(): Environment {
  return (process.env.ENVIRONMENT as Environment) || 'local';
}

/**
 * Pick the env-specific slice of a data object.
 * Data shape: { local: {...}, staging: {...}, production: {...} }
 */
export function getEnvData<T>(data: Record<string, T>): T {
  const env = getCurrentEnvironment();
  const envData = data[env];
  if (envData === undefined) {
    throw new Error(`No test data found for environment: "${env}"`);
  }
  return envData;
}
