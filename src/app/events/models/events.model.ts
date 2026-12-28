export interface EventResponse {
  id: string;
  name: string;
  venue: string;
  eventDate: string;
  seatCount: number;
}

export interface CreateEventRequest {
  name: string;
  venue: string;
  eventDate: string;
  seatCount: number;
}

export interface SeatResponse {
  id: string;
  seatNumber: string;
  status: string;   // "Available" | "Held" | "Booked"
}

export interface BookingResponse {
  bookingId: string;
  seatId: string;
  status: string;
  expiresAt: string;
}