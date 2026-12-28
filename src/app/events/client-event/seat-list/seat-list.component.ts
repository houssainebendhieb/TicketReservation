import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service';
import { SeatResponse } from '../../models/events.model';
import { BookingService } from '../../services/booking.service';
import { EventService } from '../../services/event.service';


@Component({
  selector: 'app-seat-list',
  standalone:false,
  templateUrl: './seat-list.component.html',
  styleUrls: ['./seat-list.component.css']
})
export class SeatListComponent implements OnInit {
  seats: SeatResponse[] = [];
  eventId = '';
  loading = true;
  error = '';
  bookingMessage = '';
  bookingError = '';

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
    private bookingService: BookingService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.eventId = this.route.snapshot.paramMap.get('id')!;
    this.loadSeats();
  }

  loadSeats(): void {
    this.loading = true;
    this.eventService.getSeats(this.eventId).subscribe({
      next: seats => { this.seats = seats; this.loading = false; },
      error: () => { this.error = 'Failed to load seats'; this.loading = false; }
    });
  }

  book(seat: SeatResponse): void {
    this.bookingMessage = '';
    this.bookingError = '';

    // userId is taken from the JWT on the backend — pass a placeholder
    this.bookingService.book(seat.id, 'current-user').subscribe({
      next: res => {
        this.bookingMessage = `Seat ${seat.seatNumber} booked! Status: ${res.status}`;
        this.loadSeats();           // refresh to show updated status
      },
      error: err => {
        if (err.status === 409) this.bookingError = 'Seat already taken';
        else this.bookingError = 'Booking failed';
      }
    });
  }

  isAdmin(): boolean { return this.auth.isAdmin(); }
}