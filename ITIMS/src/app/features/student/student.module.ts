// src/app/features/student/student.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { StudentRoutingModule } from './student-routing.module';

// Layout Components
import { StudentLayoutComponent } from './layout/student-layout/student-layout.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { HeaderComponent } from './layout/header/header.component';

// Dashboard
import { DashboardComponent } from './dashboard/dashboard.component';

// ... other component imports

@NgModule({
  declarations: [
    // Layout
    StudentLayoutComponent,
    SidebarComponent,
    HeaderComponent,

    // Dashboard
    DashboardComponent,

    // ... other components
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    StudentRoutingModule
  ]
})
export class StudentModule {
  constructor() {
    console.log('✅ Student Module loaded successfully!');
  }
}