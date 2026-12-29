import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { authGuard } from "../auth/guards/auth.guard";
import { AdminHomeComponent } from "./admin-event/admin-event/admin-event.component";
import { EventFormComponent } from "./admin-event/event-form/event-form.component";
import { SeatListComponent } from "./client-event/seat-list/seat-list.component";
import { adminGuard } from "../auth/guards/admin.guard";
import { EventListComponent } from "./client-event/events/events.component";
import { EventBookingsComponent } from "./event-bookings/event-bookings.component";


const routes: Routes = [
  { path: 'admin',    component: AdminHomeComponent, canActivate: [adminGuard] },
  { path: 'create',   component: EventFormComponent, canActivate: [adminGuard] },
  { path: ':id/bookings', component: EventBookingsComponent, canActivate: [adminGuard] },
  { path: 'list',     component: EventListComponent, canActivate: [authGuard] },
  { path: ':id/seats', component: SeatListComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'list', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EventsRoutingModule {}