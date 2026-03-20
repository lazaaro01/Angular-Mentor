import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent, HttpHeaders } from '@angular/common/http';
import { inject } from '@angular/core';
import { StorageService } from '../services/storage.service';
import { Observable } from 'rxjs';

/**
 * Este interceptor demonstra como anexar tokens as requisições em uma app Angular.
 * Como este projeto é frontend-only, ele apenas simula o comportamento real.
 */
export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const storage = inject(StorageService);
  const token = storage.getItem<string>('token');

  if (token) {
    const authReq = req.clone({
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    });
    return next(authReq);
  }

  return next(req);
};
