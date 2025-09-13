import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FacilitiesPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Facilities
        </h1>
        <p className="text-muted-foreground">
          Report and track maintenance issues.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Submit a Work Order</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            If you have a maintenance request, please submit a work order through the official portal.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
