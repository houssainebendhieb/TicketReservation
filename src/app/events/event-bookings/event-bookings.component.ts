import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment/environment';
import { BookingService } from '../services/booking.service';

interface BookingRow {
  bookingId: string;
  seatNumber: string;
  userId: string;
  status: string;
  createdAt: string;
  expiresAt: string;
}

@Component({
  selector: 'app-event-bookings',
  standalone: false,
  templateUrl: './event-bookings.component.html',
  styleUrls: ['./event-bookings.component.css']
})
export class EventBookingsComponent implements OnInit {
  bookings: BookingRow[] = [];
  eventId = '';
  loading = true;
  error = '';
    deletingId: string | null = null;
  deleteError = '';

  constructor(private route: ActivatedRoute, private http: HttpClient,    private bookingService: BookingService
) {}

  ngOnInit(): void {
    this.eventId = this.route.snapshot.paramMap.get('id')!;
    this.http
      .get<BookingRow[]>(`${environment.apiUrl}/api/events/${this.eventId}/bookings`)
      .subscribe({
        next: rows => { this.bookings = rows; this.loading = false; },
        error: () => { this.error = 'Failed to load bookings'; this.loading = false; }
      });
  }

  deleteBooking(b: BookingRow): void {
    if (!confirm(`Delete booking for seat ${b.seatNumber} (user ${b.userId})?`)) return;

    this.deletingId = b.bookingId;
    this.deleteError = '';

    this.bookingService.delete(b.bookingId).subscribe({
      next: () => {
        this.deletingId = null;
        // remove from the table (or reload)
        this.bookings = this.bookings.filter(x => x.bookingId !== b.bookingId);
      },
      error: err => {
        this.deletingId = null;
        this.deleteError = err.status === 404
          ? 'Booking not found (maybe already deleted).'
          : err.status === 409
            ? 'Booking is already inactive.'
            : 'Failed to delete booking.';
      }
    });
  }
}