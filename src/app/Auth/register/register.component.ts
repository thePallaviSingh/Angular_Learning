import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup,ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router, RouterModule } from '@angular/router';
import { ToasterService } from '../../services/toaster.service';
import { AlertmessageService } from '../../services/alertmessage.service';
import { CommonModule } from '@angular/common';
import { LocalstorageService } from '../../services/SetData/localstorage.service';
import { APi_End_Point } from '../../services/config/endpoint';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
@Input() sendDataFromParent: any;
  regfrm: FormGroup;
  authName:any;
  users: any;
  constructor(private readonly fb: FormBuilder, private readonly api: ApiService, private readonly toastr: ToasterService, private readonly router: Router, private readonly alertmessage: AlertmessageService, private readonly localstorage: LocalstorageService) {
    this.regfrm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
    
  }
  onSubmit() {
    if (this.regfrm.valid) {
      const obj = this.regfrm.value;
      this.api._postdata(APi_End_Point.register, obj).subscribe({
        next: (res) => {
          this.users = res;
          this.alertmessage.showAlert('User registered successfully', 'success');    
          // this.router.navigate(['common/dashboard']);
          this.router.navigate(['auth/login']);
        },
        error: (err) => {
          console.error('Registration failed:', err);
          this.alertmessage.showAlert('Registration failed. Please try again.', 'error');
        }
      });
    } else {
      this.regfrm.markAllAsTouched();
    }
  }
}
