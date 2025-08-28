import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'FormStruct';
  scheme = this.getScheme();

  constructor(private authService: AuthService, private router: Router) {    
  }


  getScheme() {
    const m = window.matchMedia('(prefers-color-scheme: dark)').matches ?? false;
    return m ? 'dark' : 'light';
  }

  logout() {
    this.authService.logout()
      .subscribe({
        next: (rslt) => {
          this.router.navigate(['/login']);
        }
      })
  }
}
