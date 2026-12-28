import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.hasToken()) return router.createUrlTree(['/auth/login']);
  if (!auth.isAdmin())  return router.createUrlTree(['/events/list']);   
  return true;
};