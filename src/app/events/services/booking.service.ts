import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';
import { BookingResponse } from '../models/events.model';


@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly apiUrl = `${environment.apiUrl}/api/bookings`;

  constructor(private http: HttpClient) {}

  book(seatId: string, userId: string): Observable<BookingResponse> {
    const key = crypto.randomUUID();   // idempotency key per attempt
    return this.http.post<BookingResponse>(
      this.apiUrl,
      { seatId, userId },
      { headers: new HttpHeaders({ 'Idempotency-Key': key }) }
    );
  }
  delete(bookingId: string): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${bookingId}`);
}
}