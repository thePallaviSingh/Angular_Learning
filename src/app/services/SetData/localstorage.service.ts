import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalstorageService {

  constructor() { }
  setlocalData(key: string, value: any): void {
    return localStorage.setItem(key, JSON.stringify(value));
  }
  getlocalData(key: string): any {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }
  removelocalData(key: string): void {
    localStorage.removeItem(key);
  }
}
