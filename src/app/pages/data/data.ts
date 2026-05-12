import { Component } from '@angular/core';
 import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data.html',
  styleUrls: ['./data.css']
})
export class DataComponent {
  analyticsData = [
    { region: 'Bamako', indicator: 'Taux de validation', value: '90%' },
    { region: 'Sikasso', indicator: 'Taux de validation', value: '75%' },
    { region: 'Kayes', indicator: 'Taux de validation', value: '85%' },
    { region: 'Segou', indicator: 'Taux de validation', value: '66%' },
    { region: 'Kidal', indicator: 'Taux de validation', value: '58%' }
  ];
}