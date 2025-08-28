import { Component } from '@angular/core';
import { LocalstorageService } from '../../services/SetData/localstorage.service';
import { SessionstorageService } from '../../services/SetData/sessionstorage.service';
import { AlertmessageService } from '../../services/alertmessage.service';
import { error } from 'console';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(
    private readonly _localstorage: LocalstorageService,
    private readonly _sessionstorage: SessionstorageService,
       private readonly _router: Router,
   
    private readonly _alertmessage: AlertmessageService
  ) {}

  onLogout() {
    console.log('sdfsdf');
    this._localstorage.removelocalData('token');
   this._router.navigate(['/auth/login']).then(() => {
    this._alertmessage.showAlert('Logout successful', 'success');
  }).catch(error => {
    this._alertmessage.showAlert('Navigation failed', 'error');
  });
}
}
