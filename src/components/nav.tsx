'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import {
  Calendar,
  Home,
  Map,
  Newspaper,
  Phone,
  Wrench,
  Utensils,
  Library,
  FileText,
  CalendarDays,
} from 'lucide-react';
import Link from 'next/link';

const links = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/events', label: 'Events', icon: Calendar },
  { href: '/locations', label: 'Locations', icon: Map },
  { href: '/news', label: 'News', icon: Newspaper },
  { href: '/contacts', label: 'Contacts', icon: Phone },
  { href: '/facilities', label: 'Facilities', icon: Wrench },
  { href: '/dining', label: 'Dining', icon: Utensils },
  { href: '/library', label: 'Library', icon: Library },
  { href: '/admin', label: 'Admin', icon: FileText },
  { href: '/schedules', label: 'Schedules', icon: CalendarDays },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href} className="w-full">
            <SidebarMenuButton
              isActive={pathname === link.href}
              tooltip={link.label}
            >
              <link.icon />
              <span>{link.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
