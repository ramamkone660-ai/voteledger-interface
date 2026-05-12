import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { AccueilComponent } from './pages/accueil/accueil';
import { MapsComponent } from './pages/maps/maps';
import { DataComponent } from './pages/data/data';
import { VerificationComponent } from './pages/verification/verification';
import { AuditAlertComponent } from './pages/audit-alert/audit-alert';
import { AuditSuccessComponent } from './pages/audit-success/audit-success';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'accueil', component: AccueilComponent },
  { path: 'maps', component: MapsComponent },
  { path: 'data', component: DataComponent },
  { path: 'verification', component: VerificationComponent },
  { path: 'audit-alert', component: AuditAlertComponent },
  { path: 'audit-success', component: AuditSuccessComponent },
  { path: '**', redirectTo: '/login' }
];
