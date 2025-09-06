export type Event = {
  id: number;
  name: string;
  location: string;
  start_time: string;
  end_time: string;
  max_capacity: number;
};

export type Attendee = {
  id: number;
  name: string;
  email: string;
  eventId: number;
};
