import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormControl, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  trySubmit: boolean = false;
  error: string | null = null;

  form: FormGroup = new FormGroup({
    'username': new FormControl('', Validators.required),
    'password': new FormControl('', Validators.required)
  });

  get username() {
    return this.form.get('username');
  }

  get password() {
    return this.form.get('password');
  }

  constructor(private auth: AuthService, private router: Router) { }

  onSubmit() {
    this.trySubmit = true;
    if (!this.form.valid) {
      return;
    }
    this.auth.login(this.username!.value, this.password!.value).subscribe({
      next: (res) => {
        if (res) {
          localStorage.setItem('access_token', JSON.stringify(res));
          this.router.navigate(['/home']);
        } else {
          this.error = 'Invalid response from server.';
        }
      },
      error: (err) => {
        this.error = 'Login failed. Please check your credentials.';
      }
    });
  }
}
