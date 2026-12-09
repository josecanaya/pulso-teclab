import { z } from 'zod';
export const querySchema = z.object({
  text: z
    .string()
    .refine(
      (text) => text.length === 0 || text.trim().length >= 2,
      'Escribí al menos 2 caracteres o dejá el campo vacío para ver todas.',
    )
    .transform((text) => text.trim().replace(/\s+/g, ' ')),
  coin: z.enum(['todas', 'bitcoin', 'ethereum', 'solana'], {
    error: 'Seleccioná una de las criptomonedas admitidas.',
  }),
});
export type QueryCriteria = z.infer<typeof querySchema>;
export type FieldErrors = Partial<Record<keyof QueryCriteria, string>>;
