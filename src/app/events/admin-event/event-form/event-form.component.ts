import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-event-form',
  standalone:false,
  templateUrl: './event-form.component.html',
  styleUrls: ['./event-form.component.css']
})
export class EventFormComponent {
  form: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private events: EventService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      venue: ['', Validators.required],
      eventDate: ['', Validators.required],
      seatCount: [1, [Validators.required, Validators.min(1), Validators.max(500)]]
    });
  }

  get f() { return this.form.controls; }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';

    const body = {
      ...this.form.value,
      eventDate: new Date(this.form.value.eventDate).toISOString()
    };

    this.events.create(body).subscribe({
      next: () => this.router.navigate(['/events/list']),
      error: err => {
        this.loading = false;
        this.error = err.error?.title || 'Failed to create event';
      }
    });
  }
}