import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
 
@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './accueil.html',
  styleUrls: ['./accueil.css']
})
export class AccueilComponent {
  pvNumber = '';
 
  constructor(private router: Router) {}
 
  search() {
    if (this.pvNumber) {
      this.router.navigate(['/audit-alert']);
    }
  }
 
  viewAudit() {
    this.router.navigate(['/audit-success']);
  }
}
 