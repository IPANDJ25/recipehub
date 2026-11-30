import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink,Router} from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-navbar',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(
    public authService: AuthService,
    private router: Router
  ){}

  async logout() {
    await this.authService.logout();
    await this.router.navigate(['/']);
  }
}
