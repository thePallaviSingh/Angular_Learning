import { Component} from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ToasterService } from '../../services/toaster.service';
import { AlertmessageService } from '../../services/alertmessage.service';
import { LocalstorageService } from '../../services/SetData/localstorage.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { APi_End_Point } from '../../services/config/endpoint';
import { RegisterComponent } from '../register/register.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,RouterModule,RegisterComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
  myname: string = '';
  loginfrm: FormGroup;
  constructor(private readonly _fb: FormBuilder,
    private readonly _api: ApiService,
    private readonly _toastr: ToasterService,
    private readonly _alertmessage: AlertmessageService,
    private readonly _localstorage: LocalstorageService,
    private readonly _router: Router
  ) {
    this.loginfrm = this._fb.group({
      email: [''],
      password: ['']
    });
  }

  ngOnInit() {
      this.myname = "Admin";
  }

  onLogin() {
    let obj = {
      "email": this.loginfrm.value.email,
      "password": this.loginfrm.value.password
    }
    this._api._postdata(APi_End_Point.login, obj).subscribe({
      next: (res) => {
        console.log('Login successful:', res.data);
        if (res.code == 200) {
          this._localstorage.setlocalData('token', res.data);
             this._router.navigate(['/common/dashboard']).then(() => {
              //  this._router.navigate(['/auth/register']).then(() => {
            this._alertmessage.showAlert('Login successful', 'success');
            }).catch(err => {
            this._alertmessage.showAlert('Navigation failed', 'error');
            });
        } else {
          this._alertmessage.showAlert(res.message, 'error');
        }

      },
      error: (err) => {
        this._alertmessage.showAlert(err.message, 'error');
      }
    });
  }

}
