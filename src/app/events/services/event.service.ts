import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';
import { CreateEventRequest, EventResponse, SeatResponse } from '../models/events.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly apiUrl = `${environment.apiUrl}/api/events`;

  constructor(private http: HttpClient) {}

  create(req: CreateEventRequest): Observable<EventResponse> {
    return this.http.post<EventResponse>(this.apiUrl, req);
  }

  getSeats(eventId: string): Observable<SeatResponse[]> {
    return this.http.get<SeatResponse[]>(`${this.apiUrl}/${eventId}/seats`);
  }
  delete(eventId: string): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${eventId}`);
}
}