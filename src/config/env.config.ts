import { z } from 'zod';

export const envSchema = z.object({
  MONGODB_URI: z.string().min(1, 'MONGODB_URI is required'),
  JWT_SECRET: z.string().min(1, 'JWT_SECRET is required'),
  JWT_EXPIRES_IN: z.string().min(1, 'JWT_EXPIRES_IN is required'),
  JWT_REFRESH_SECRET: z.string().min(1, 'JWT_REFRESH_SECRET is required'),
  JWT_REFRESH_EXPIRES_IN: z
    .string()
    .min(1, 'JWT_REFRESH_EXPIRES_IN is required'),
  PORT: z.coerce.number().int().positive(),
});

export type EnvVars = z.infer<typeof envSchema>;

export function validateEnv(env: NodeJS.ProcessEnv): EnvVars {
  const result = envSchema.safeParse(env);

  if (!result.success) {
    console.error(
      '❌ Environment validation failed. Missing or invalid variables:\n',
    );
    for (const issue of result.error.issues) {
      const path = issue.path.length ? issue.path.join('.') : '(root)';
      console.error(`   ❌ ${path}: ${issue.message}`);
    }
    console.error('\nCopy `.env.example` to `.env` and fill every variable.');
    process.exit(1);
  }

  return result.data;
}
