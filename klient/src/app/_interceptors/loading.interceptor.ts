import { HttpInterceptorFn } from '@angular/common/http';
import { LadowanieService } from '../_uslugi/ladowanie.service';
import { inject } from '@angular/core';
import { delay, finalize, identity } from 'rxjs';
import { environment } from '../../environments/environment';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const ladowanieService = inject(LadowanieService);
  ladowanieService.ladowanie();
  return next(req).pipe(
    (environment.production ? identity : delay(1000)),
    finalize(() => {
      ladowanieService.idle()
    })
  )
};
