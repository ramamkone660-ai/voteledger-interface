import { Component } from '@angular/core';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.html',
  styleUrls: ['./topbar.css']
})
export class TopbarComponent {
  constructor(private router: Router) {}
 
  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}