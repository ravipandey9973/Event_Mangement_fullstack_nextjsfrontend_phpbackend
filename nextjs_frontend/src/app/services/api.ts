import axios from 'axios';
import { Event, Attendee, CreateEventData, RegisterAttendeeData, ApiResponse } from '../types';

const API_BASE = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const eventService = {
  getEvents: async (): Promise<ApiResponse<Event>> => {
    const response = await api.get('/events');
    return response.data;
  },

  createEvent: async (data: CreateEventData): Promise<{ data: Event; message: string }> => {
    const response = await api.post('/events', data);
    return response.data;
  },

  getAttendees: async (eventId: number): Promise<ApiResponse<Attendee>> => {
    const response = await api.get(`/events/${eventId}/attendees`);
    return response.data;
  },

  registerAttendee: async (eventId: number, data: RegisterAttendeeData): Promise<{ 
    data: Attendee; 
    message: string; 
    remaining_capacity: number 
  }> => {
    const response = await api.post(`/events/${eventId}/register`, data);
    return response.data;
  },
};