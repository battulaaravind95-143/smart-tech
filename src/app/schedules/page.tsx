import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SchedulesPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Schedules
        </h1>
        <p className="text-muted-foreground">
          View course and academic schedules.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Your Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Information about class schedules, academic calendars, and important dates will be available here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
