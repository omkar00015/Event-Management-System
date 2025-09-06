"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Event, Attendee } from "@/lib/type";
import { MapPin, Users, Calendar } from "lucide-react";

export default function EventDetailPage() {
  const params = useParams();
  const eventId = params?.id as string | undefined;
  const [event, setEvent] = useState<Event | null>(null);
  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  useEffect(() => {
    if (eventId) {
      // Fetch attendees
      fetch(`http://localhost:5000/events/${eventId}/attendees`)
        .then((res) => res.json())
        .then((data) => setAttendees(data.rows || []));

      // Fetch events and find the one matching this ID
      fetch(`http://localhost:5000/events`)
        .then((res) => res.json())
        .then((data: Event[]) => {
          const found = data.find((e) => e.id === Number(eventId));
          setEvent(found ?? null);
        });
    }
  }, [eventId]);

  const validateForm = () => {
    const newErrors: { name?: string; email?: string } = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const registerAttendee = async () => {
    if (!validateForm()) return;

    const res = await fetch(
      `http://localhost:5000/events/${eventId}/register`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );

    if (res.ok) {
      alert("Registered!");
      setForm({ name: "", email: "" });
      setErrors({});

      const updated = await fetch(
        `http://localhost:5000/events/${eventId}/attendees`
      ).then((res) => res.json());

      setAttendees(updated.rows || []);
    } else {
      const error = await res.json();
      alert(error.error);
    }
  };

  if (!event) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold">{event.name}</h2>
      <div className="space-y-2 mb-6 text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-red-400" /> {event.location}
        </p>
        <p className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-blue-400" />
          {new Date(event.start_time).toLocaleString()} –{" "}
          {new Date(event.end_time).toLocaleString()}
        </p>
        <p className="flex items-center gap-2">
          <Users className="h-4 w-4 text-green-400" /> Maximum Attendees:{" "}
          {event.max_capacity}
        </p>
      </div>

      <h3 className="text-lg mt-4 mb-2">Register Attendee</h3>
      <div className="flex flex-col gap-3 mb-4">
        <div className="flex flex-col gap-3 mb-4">
          <div>
            <Input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={`w-60 ${errors.name ? "border-red-500" : ""}`}
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <Input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`w-60 ${errors.email ? "border-red-500" : ""}`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>
          <Button onClick={registerAttendee} className="w-32 cursor-pointer">
            Register
          </Button>
        </div>
      </div>
      <h3 className="text-lg mb-2">Attendees</h3>
      {attendees.length === 0 ? (
        <p>No attendees yet.</p>
      ) : (
        <ul className="list-disc ml-6">
          {attendees.map((a) => (
            <li key={a.id}>
              {a.name} ({a.email})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
