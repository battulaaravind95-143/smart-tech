import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DiningPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Campus Dining
        </h1>
        <p className="text-muted-foreground">
          Explore dining halls, cafes, and restaurants on campus.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Dining Options</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Information about dining plans, hours, and menus will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
