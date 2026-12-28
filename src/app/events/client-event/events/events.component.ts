import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environment/environment';
import { EventResponse } from '../../models/events.model';


@Component({
  selector: 'app-event-list',
  standalone:false,
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventListComponent implements OnInit {
  events: EventResponse[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<EventResponse[]>(`${environment.apiUrl}/api/events`).subscribe({
      next: list => { this.events = list; this.loading = false; },
      error: () => { this.error = 'Failed to load events'; this.loading = false; }
    });
  }
}