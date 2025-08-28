import { Injectable } from '@angular/core';
import { BehaviorSubject, filter, Observable } from 'rxjs';

// Define ToastType enum or type
export type ToastType = 'success' | 'error' | 'info' | 'warning';

// Define Toast interface with required properties
export interface Toast {
  type: ToastType;
  title?: string;
  body?: string;
  delay?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ToasterService {
  subject: BehaviorSubject<Toast | null>;
  toast$: Observable<Toast>;

  constructor() {
    this.subject = new BehaviorSubject<Toast | null>(null);
    this.toast$ = this.subject.asObservable()
      .pipe(filter((toast): toast is Toast => toast !== null));
  }

  show(type: ToastType, title?: string, body?: string, delay?: number) {
    this.subject.next({ type, title, body, delay });
  }

  clear() {
    this.subject.next(null);
  }
}
