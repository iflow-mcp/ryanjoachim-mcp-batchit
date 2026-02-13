import { z } from 'zod';

const ServerTypeSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("filesystem"),
    config: z.object({
      rootDirectory: z.string().optional(),
    }),
  }),
  z.object({
    type: z.literal("database"),
    config: z.object({
      database: z.string(),
    }),
  }),
]);

console.log('Schema created successfully');
