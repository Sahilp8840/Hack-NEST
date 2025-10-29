
import { z } from 'zod';

export const AiPromptSchema = z.object({
  prompt: z.string().min(3, { message: "Prompt must be at least 3 characters long." }),
});

export type AiPromptFormValues = z.infer<typeof AiPromptSchema>;
