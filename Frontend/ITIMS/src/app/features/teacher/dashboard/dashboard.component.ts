// src/app/features/teacher/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-teacher-dashboard',
  template: `
    <div class="dashboard-container">
      <h1>Teacher Dashboard</h1>
      <p>Welcome to the Teacher Dashboard!</p>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
    }
    h1 {
      color: #333;
    }
  `]
})
export class DashboardComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {
    console.log('Teacher Dashboard loaded successfully!');
  }
}