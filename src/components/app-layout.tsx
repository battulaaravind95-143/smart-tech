"use client";

import * as React from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Compass } from '@/components/icons';
import { Nav } from '@/components/nav';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert } from 'lucide-react';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [showAlert, setShowAlert] = React.useState(true);
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Compass className="size-6 text-primary" />
            <h2 className="text-lg font-semibold font-headline">
              Campus Compass
            </h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <Nav />
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/avatar/40/40" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">Campus User</span>
              <span className="text-xs text-muted-foreground">
                student@university.edu
              </span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm md:px-6">
          <SidebarTrigger />
          <h1 className="flex-1 text-lg font-semibold font-headline">Dashboard</h1>
        </header>
        <main className="flex-1">
          {showAlert && (
            <div className="p-4 md:p-8">
            <Alert variant="destructive">
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle>Emergency Alert</AlertTitle>
              <AlertDescription>
                Campus is closed due to a severe weather warning. All classes are canceled.
              </AlertDescription>
              <button
                onClick={() => setShowAlert(false)}
                className="absolute right-2 top-2 rounded-md p-1 text-destructive-foreground/70 opacity-70 transition-opacity hover:opacity-100 focus:opacity-100"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                <span className="sr-only">Close</span>
              </button>
            </Alert>
            </div>
          )}
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
