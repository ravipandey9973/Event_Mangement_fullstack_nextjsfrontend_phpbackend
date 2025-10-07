export interface Event {
  id: number;
  name: string;
  location: string;
  start_time: string;
  end_time: string;
  max_capacity: number;
  registered_attendees_count?: number;
  created_at: string;
  updated_at: string;
}

export interface Attendee {
  id: number;
  event_id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
  event?: Event;
}

export interface ApiResponse<T> {
  data: T[];
  meta?: {
    current_page: number;
    total: number;
    per_page: number;
    last_page: number;
  };
}

export interface CreateEventData {
  name: string;
  location: string;
  start_time: string;
  end_time: string;
  max_capacity: number;
}

export interface RegisterAttendeeData {
  name: string;
  email: string;
}