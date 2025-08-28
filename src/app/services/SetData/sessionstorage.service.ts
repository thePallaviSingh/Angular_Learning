import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionstorageService {

  constructor() { }
  setData(key: string, value: any): void {
    return sessionStorage.setItem(key, JSON.stringify(value));
  }

  getData(key: string): any {
    const data = sessionStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }
}
