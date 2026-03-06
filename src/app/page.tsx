'use client';

import { useState } from 'react';
import { EventCard } from '@/components/EventCard';
import { SideDrawer } from '@/components/SideDrawer';
import { mockEvents, type AIEvent } from '@/constants/mockData';
import { LayoutDashboard } from 'lucide-react';

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState<AIEvent | null>(null);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <LayoutDashboard className="w-8 h-8 text-primary" />
          Trace Layer
        </h1>
        <p className="text-muted-foreground mt-2">Monitor recent autonomous agent actions and reasoning traces.</p>
      </div>

      <div className="space-y-4">
        {mockEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onTraceClick={(e) => setSelectedEvent(e)}
          />
        ))}
      </div>

      <SideDrawer
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        event={selectedEvent}
      />
    </div>
  );
}
