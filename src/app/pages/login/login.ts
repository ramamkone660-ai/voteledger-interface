import { Component } from '@angular/core';
import { Router } from '@angular/router';
 import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
 
  constructor(private router: Router) {}
 
login() {
    console.log('Login clicked', this.email, this.password);
    this.router.navigate(['/accueil']);
  }
}