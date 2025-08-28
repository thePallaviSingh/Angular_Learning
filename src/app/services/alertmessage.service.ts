import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertmessageService {

  constructor() { }

  showAlert(message: string, type: 'success' | 'error' | 'info' | 'warning') {
    Swal.fire({
      title: type.charAt(0).toUpperCase() + type.slice(1),
      text: message,
      icon: type
    });
  }
}
