import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

let isRefreshing = false;
const refreshDone$ = new BehaviorSubject<boolean>(false);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  // 1. Attach bearer token if present
  const token = auth.getToken();
  let authReq = req;
  if (token) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      // 2. On 401 (expired token) → try refresh once, then retry the original request
      const isAuthCall = authReq.url.includes('/api/auth/');
      if (err.status === 401 && !isAuthCall) {
        if (!isRefreshing) {
          isRefreshing = true;
          refreshDone$.next(false);

          return auth.refresh().pipe(
            switchMap(() => {
              isRefreshing = false;
              refreshDone$.next(true);
              const newToken = auth.getToken();
              const retryReq = req.clone({
                setHeaders: { Authorization: `Bearer ${newToken}` }
              });
              return next(retryReq);
            }),
            catchError(refreshErr => {
              isRefreshing = false;
              auth.logout();
              window.location.href = '/auth/login';
              return throwError(() => refreshErr);
            })
          );
        } else {
          // Another request is already refreshing → wait, then retry
          return refreshDone$.pipe(
            filter(done => done),
            take(1),
            switchMap(() => {
              const newToken = auth.getToken();
              const retryReq = req.clone({
                setHeaders: { Authorization: `Bearer ${newToken}` }
              });
              return next(retryReq);
            })
          );
        }
      }
      return throwError(() => err);
    })
  );
};