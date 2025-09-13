'use server';

import { findCampusLocations, FindCampusLocationsOutput } from '@/ai/flows/find-campus-locations';
import { z } from 'zod';

const formSchema = z.object({
  query: z.string().min(3, { message: 'Search query must be at least 3 characters.' }),
});

export interface LocationState {
  form: {
    query: string;
  };
  error?: string;
  result?: FindCampusLocationsOutput;
}

export async function handleFindLocations(
  prevState: LocationState,
  formData: FormData
): Promise<LocationState> {
  const query = formData.get('query') as string;

  const validatedFields = formSchema.safeParse({ query });

  if (!validatedFields.success) {
    return {
      form: { query },
      error: validatedFields.error.errors.map((e) => e.message).join(', '),
    };
  }

  try {
    const result = await findCampusLocations({ query: validatedFields.data.query });
    return {
      form: { query },
      result,
    };
  } catch (e) {
    return {
      form: { query },
      error: 'Failed to find locations. Please try again.',
    };
  }
}
