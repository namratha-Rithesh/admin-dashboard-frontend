import { Injectable } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { error } from 'console';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private loadingService:LoadingService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    this.loadingService.show();

    const token =
      localStorage.getItem('token') || 'fake-jwt-token';

    
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    console.log(
      'Interceptor Added Token:',
      clonedRequest.headers.get('Authorization')
    );

    return next.handle(clonedRequest)
      .pipe(

        catchError(error=>{


          console.log(error);

          return throwError(()=>error);
          // Passes error back to component, if not mentioned, error gets swallowed, component will never recieve it.
        }),

        finalize(()=>{
          this.loadingService.hide();
        })
      );
      // If finalize is not used, if request fails, spinner stays forever, it wont hide.
  }
}
