"use client";
import EventForm from "@/pages/EventForm";

export default function CreateEventPage() {
  return (
    <div>
      <div className="flex items-center gap-2">
        <h2 className="text-xl font-semibold">Create Event</h2>
      </div>
      <div className="mt-2">
        <EventForm />
      </div>
    </div>
  );
}
