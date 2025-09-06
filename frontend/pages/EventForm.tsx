"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";

export default function EventForm() {
  const router = useRouter();
  const [startOpen, setStartOpen] = useState(false);
  const [endOpen, setEndOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    location: "",
    start_date: new Date(),
    start_time: "09:00",
    end_date: new Date(),
    end_time: "10:00",
    max_capacity: 10,
  });

  const combineDateTime = (date: Date, time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    const combined = new Date(date);
    combined.setHours(hours, minutes, 0, 0);
    return combined;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const startDateTime = combineDateTime(form.start_date, form.start_time);
    const endDateTime = combineDateTime(form.end_date, form.end_time);

    const res = await fetch("http://localhost:5000/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        location: form.location,
        start_time: startDateTime.toISOString(),
        end_time: endDateTime.toISOString(),
        max_capacity: form.max_capacity,
      }),
    });

    if (res.ok) {
      router.push("/");
    } else {
      alert("Error creating event");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
      <Input
        placeholder="Event Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <Input
        placeholder="Location"
        value={form.location}
        onChange={(e) => setForm({ ...form, location: e.target.value })}
      />

      {/* Start Date + Time */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Start Date</label>
        <Popover open={startOpen} onOpenChange={setStartOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal"
            >
              {form.start_date
                ? format(form.start_date, "PPP")
                : "Pick start date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={form.start_date}
              onSelect={(date) => {
                if (date) {
                  setForm({ ...form, start_date: date });
                  setStartOpen(false);
                } 
              }}
            />
          </PopoverContent>
        </Popover>

        <Input
          type="time"
          value={form.start_time}
          onChange={(e) => setForm({ ...form, start_time: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">Enter time in 24-hour format (e.g., 14:30 for 2:30 PM)</p>
      </div>

      {/* End Date + Time */}
      <div className="space-y-2">
        <label className="text-sm font-medium">End Date</label>
        <Popover open={endOpen} onOpenChange={setEndOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal"
            >
              {form.end_date ? format(form.end_date, "PPP") : "Pick end date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={form.end_date}
              onSelect={(date) => {
                if (date) {
                  setForm({ ...form, end_date: date });
                  setEndOpen(false);
                } 
              }}
            />
          </PopoverContent>
        </Popover>

        <Input
          type="time"
          value={form.end_time}
          onChange={(e) => setForm({ ...form, end_time: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">Enter time in 24-hour format (e.g., 14:30 for 2:30 PM)</p>
      </div>
      <div>
        <label className="text-sm font-medium">Maximum Attendee</label>
        <Input
          type="number"
          value={form.max_capacity}
          onChange={(e) =>
            setForm({ ...form, max_capacity: Number(e.target.value) })
          }
        />
      </div>

      <div>
        <Button type="submit" className="cursor-pointer">Create Event</Button>
      </div>
    </form>
  );
}
