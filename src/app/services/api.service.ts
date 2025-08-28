import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class ApiService {

   constructor(private _http: HttpClient) { }
  public _postdata(url: any, payload: any): Observable<any> {
    // return this.http.post(API_URL + '/api/' + url, data).pipe(map(res => res));
   //  return this._http.post("http://172.24.10.35:5000/api/users/register" , data).pipe(map(res => res));
      return this._http.post(url , payload).pipe(map(res => res));
  }
}
