"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin, CalendarClock, Users } from "lucide-react";

type Event = {
  id: number;
  name: string;
  location: string;
  start_time: string;
  end_time: string;
  max_capacity: number;
};

export default function EventCard({ event }: { event: Event }) {
  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>{event.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-red-400" /> {event.location}
        </p>
        <p className="flex items-center gap-2">
          <CalendarClock className="h-4 w-4 text-blue-400" />
          {new Date(event.start_time).toLocaleString()} –{" "}
          {new Date(event.end_time).toLocaleString()}
        </p>
        <p className="flex items-center gap-2">
          <Users className="h-4 w-4 text-green-400" /> Max Capacity:{" "}
          {event.max_capacity}
        </p>
        <Link href={`/events/${event.id}`}>
          <Button className="mt-2 cursor-pointer">View Details</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
