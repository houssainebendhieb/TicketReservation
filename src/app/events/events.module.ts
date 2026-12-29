import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EventsRoutingModule } from './events-routing.module';
import { AdminHomeComponent } from './admin-event/admin-event/admin-event.component';
import { EventFormComponent } from './admin-event/event-form/event-form.component';
import { SeatListComponent } from './client-event/seat-list/seat-list.component';
import { EventListComponent } from './client-event/events/events.component';
import { EventBookingsComponent } from './event-bookings/event-bookings.component';


@NgModule({
  declarations: [
    EventListComponent,
    EventFormComponent,
    SeatListComponent,
    AdminHomeComponent,
    EventBookingsComponent
  ],
  imports: [CommonModule, ReactiveFormsModule, RouterModule, EventsRoutingModule]
})
export class EventsModule {}