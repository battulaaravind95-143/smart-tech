import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { news } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Building, Newspaper as NewspaperIcon } from 'lucide-react';
import Image from 'next/image';

export default function NewsPage() {
  const getImage = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id);
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Campus News
        </h1>
        <p className="text-muted-foreground">
          The latest updates from the university community.
        </p>
      </div>
      <div className="grid gap-6">
        {news.map((item) => {
          const image = getImage(item.imageId);
          return (
            <Card key={item.id} className="flex flex-col md:flex-row">
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  width={600}
                  height={400}
                  className="aspect-video w-full rounded-t-lg object-cover md:aspect-auto md:w-1/3 md:rounded-l-lg md:rounded-t-none"
                />
              )}
              <div className="flex flex-1 flex-col justify-between">
                <CardHeader>
                  <CardTitle className="font-headline">{item.title}</CardTitle>
                  <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      {item.source === 'Campus Newspaper' ? <NewspaperIcon className="size-4" /> : <Building className="size-4" />}
                      <span>{item.source}</span>
                    </div>
                    <span>
                      {new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.snippet}</p>
                </CardContent>
                <CardFooter>
                    <a href="#" className="text-sm font-semibold text-primary hover:underline">Read More &rarr;</a>
                </CardFooter>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
