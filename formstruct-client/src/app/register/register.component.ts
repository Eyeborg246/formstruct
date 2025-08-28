import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  trySubmit: boolean = false;
  error: string | null = null;

  form: FormGroup = new FormGroup({
    'username': new FormControl('', Validators.required),
    'password': new FormControl('', Validators.required),
    'confirm_password': new FormControl('', RegisterComponent.passwordMatch)
  });

  get username() {
    return this.form.get('username');
  }

  get password() {
    return this.form.get('password');
  }

  get confirmPassword() {
    return this.form.get('confirm_password');
  }

  constructor(private authService: AuthService, private router: Router) {
  }

  static passwordMatch(ctrl: AbstractControl) {
    const form = ctrl.parent;
    if (!form) {
      return {};
    }
    const pwd = form.get('password');
    const confirmPwd = form.get('confirm_password');
    if (pwd?.value != confirmPwd?.value) {
      return {
        'password_match': true
      }
    }
    return {};
  }

  onSubmit() {
    this.trySubmit = true;
    if (!this.form.valid) {
      return;
    }

    this.authService.register(this.username!.value, this.password!.value)
      .subscribe({
        next: (res) => {
          if (res) {
            localStorage.setItem('access_token', JSON.stringify(res));
            this.router.navigate(['/home']);
          }
          else {
            this.error = 'Invalid response from server';
          }
        },
        error: (err) => {
          this.error = 'Login failed. Please check your credentials';
        }
      })


  }
}
