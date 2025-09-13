import { LocationSearchForm } from './location-search-form';

export default function LocationSearchPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Location Search
        </h1>
        <p className="text-muted-foreground">
          Use our AI assistant to find buildings, classrooms, offices, and points of interest on campus.
        </p>
      </div>
      <LocationSearchForm />
    </div>
  );
}
