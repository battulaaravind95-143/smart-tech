import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function LibraryPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Library Services
        </h1>
        <p className="text-muted-foreground">
          Access the university's vast collection of resources.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Library Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Search the catalog, reserve study rooms, and access online databases.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
