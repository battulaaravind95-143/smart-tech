import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Calendar,
  Map,
  Newspaper,
  Phone,
  ArrowRight,
  Wrench,
  Utensils,
  Library,
  FileText,
  CalendarDays,
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Calendar className="size-8 text-primary" />,
    title: 'Events',
    description: 'Find upcoming campus events.',
    href: '/events',
  },
  {
    icon: <Map className="size-8 text-primary" />,
    title: 'Location Search',
    description: 'Find buildings, classrooms, and more.',
    href: '/locations',
  },
  {
    icon: <Newspaper className="size-8 text-primary" />,
    title: 'Campus News',
    description: 'Stay updated with the latest news.',
    href: '/news',
  },
  {
    icon: <Phone className="size-8 text-primary" />,
    title: 'Important Contacts',
    description: 'Access a directory of essential contacts.',
    href: '/contacts',
  },
  {
    icon: <Wrench className="size-8 text-primary" />,
    title: 'Facilities',
    description: 'Report maintenance issues.',
    href: '/facilities',
  },
  {
    icon: <Utensils className="size-8 text-primary" />,
    title: 'Dining',
    description: 'Explore campus dining options.',
    href: '/dining',
  },
  {
    icon: <Library className="size-8 text-primary" />,
    title: 'Library Services',
    description: 'Access library resources.',
    href: '/library',
  },
  {
    icon: <FileText className="size-8 text-primary" />,
    title: 'Administrative Procedures',
    description: 'Find forms and procedures.',
    href: '/admin',
  },
  {
    icon: <CalendarDays className="size-8 text-primary" />,
    title: 'Schedules',
    description: 'View course and academic schedules.',
    href: '/schedules',
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="space-y-2 text-center">
        <h1 className="font-headline text-5xl font-bold tracking-tight bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
          Smart Tech
        </h1>
        <p className="text-muted-foreground">
          Your all-in-one guide to navigating campus life.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.title}>
            <Card className="group flex h-full transform flex-col justify-between transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 flex items-center justify-center rounded-lg bg-primary/10 p-4 w-fit">
                   {feature.icon}
                </div>
                <CardTitle className="font-headline">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <div className="p-6 pt-0">
                  <span className="flex items-center text-sm font-semibold text-primary">
                    Go to {feature.title}
                    <ArrowRight className="ml-2 size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
