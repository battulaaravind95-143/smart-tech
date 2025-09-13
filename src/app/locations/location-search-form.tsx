'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleFindLocations, LocationState } from './actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Search, List, BrainCircuit } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
      Search
    </Button>
  );
}

export function LocationSearchForm() {
  const initialState: LocationState = {
    form: {
      query: '',
    },
  };
  const [state, formAction] = useFormState(handleFindLocations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <>
      <form action={formAction} className="flex gap-4">
        <Input
          name="query"
          placeholder="e.g., 'Where can I find a quiet place to study?'"
          className="flex-1"
          defaultValue={state.form.query}
        />
        <SubmitButton />
      </form>

      {state.result && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="rounded-full bg-primary/10 p-3">
                        <List className="size-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="font-headline">Suggested Locations</CardTitle>
                        <CardDescription>Based on your query, here are some relevant places.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {state.result.locations.map((location, index) => (
                            <li key={index} className="rounded-md border bg-secondary/50 p-3 text-sm font-medium">{location}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            <Card>
                 <CardHeader className="flex flex-row items-center gap-4">
                    <div className="rounded-full bg-primary/10 p-3">
                        <BrainCircuit className="size-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="font-headline">Reasoning</CardTitle>
                        <CardDescription>An explanation of the suggestions.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{state.result.reasoning}</p>
                </CardContent>
            </Card>
        </div>
      )}
    </>
  );
}
