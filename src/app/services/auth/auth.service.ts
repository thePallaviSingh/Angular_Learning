import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
 isLoggedIn(): boolean {
    return !!localStorage['getlocalData']('token');           // Replace with real logic
  }

  logout(): void {
    localStorage['removelocalData']('token');
  }
}
