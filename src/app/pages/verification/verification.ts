import { Component } from '@angular/core';
import { Router } from '@angular/router';
 import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-verification',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './verification.html',
  styleUrls: ['./verification.css']
})
export class VerificationComponent {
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