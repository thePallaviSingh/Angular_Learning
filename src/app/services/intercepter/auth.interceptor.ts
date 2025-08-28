import { Injectable } from '@angular/core';
import {HttpEvent, HttpInterceptor,HttpHandler,HttpRequest} from '@angular/common/http';
import { Observable } from 'rxjs';
import { LocalstorageService } from '../SetData/localstorage.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor( private readonly _localstorage: LocalstorageService,) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this._localstorage.getlocalData('token');
    if (token) {
      const cloned = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(cloned);
    }

    return next.handle(req);
  };
}
