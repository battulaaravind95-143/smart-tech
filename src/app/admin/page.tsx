import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Administrative Procedures
        </h1>
        <p className="text-muted-foreground">
          Find forms, policies, and procedural information.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>University Forms</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Access important forms for registration, financial aid, and more.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
