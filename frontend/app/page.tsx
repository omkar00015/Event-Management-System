"use client";

import { useEffect, useState } from "react";
import EventCard from "@/pages/EventCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Event } from "@/lib/type";

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then((res) => res.json())
      .then((data: Event[]) => setEvents(data));
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Upcoming Events</h2>
        <Link href="/create-event">
          <Button className="cursor-pointer">Create Event</Button>
        </Link>
      </div>

      {events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        events.map((event) => <EventCard key={event.id} event={event} />)
      )}
    </div>
  );
}