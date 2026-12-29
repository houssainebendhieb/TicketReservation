import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environment/environment';
import { EventResponse } from '../../models/events.model';
import { AuthService } from '../../../auth/services/auth.service';
import { EventService } from '../../services/event.service';


@Component({
  selector: 'app-event-list',
  standalone:false,
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventListComponent implements OnInit {

  auth = inject(AuthService);
  eventService=inject(EventService)


  events: EventResponse[] = [];
  loading = true;
  error = '';
  deletingId: string | null = null;
  deleteError = '';
  isAdmin=false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
  this.auth.isLoggedIn$.subscribe(() => {
    console.log(this.auth.isAdmin());
    this.isAdmin = this.auth.isAdmin();
  });    this.http.get<EventResponse[]>(`${environment.apiUrl}/api/events`).subscribe({
      next: list => { this.events = list; this.loading = false; },
      error: () => { this.error = 'Failed to load events'; this.loading = false; }
    });
  }

  deleteEvent(ev: EventResponse): void {
    if (!confirm(`Delete "${ev.name}"? This cannot be undone.`)) return;

    this.deletingId = ev.id;
    this.deleteError = '';

    this.eventService.delete(ev.id).subscribe({
      next: () => {
        this.deletingId = null;
        this.events = this.events.filter(e => e.id !== ev.id);   // remove from list
      },
      error: err => {
        this.deletingId = null;
        if (err.status === 409) {
          this.deleteError = `"${ev.name}" has bookings and cannot be deleted.`;
        } else if (err.status === 404) {
          this.deleteError = 'Event not found (maybe already deleted).';
          this.events = this.events.filter(e => e.id !== ev.id);
        } else {
          this.deleteError = 'Failed to delete event.';
        }
      }
    });
  }
}