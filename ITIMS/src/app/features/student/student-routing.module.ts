// src/app/features/student/student-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentLayoutComponent } from './layout/student-layout/student-layout.component';

// Dashboard
import { DashboardComponent } from './dashboard/dashboard.component';

// Courses
import { CourseCatalogComponent } from './courses/course-catalog/course-catalog.component';
import { CourseDetailComponent } from './courses/course-detail/course-detail.component';

// Enrollments
import { EnrollmentListComponent } from './enrollments/enrollment-list/enrollment-list.component';
import { EnrollmentDetailComponent } from './enrollments/enrollment-detail/enrollment-detail.component';

// Grades
import { GradeViewComponent } from './grades/grade-view/grade-view.component';
import { TranscriptComponent } from './grades/transcript/transcript.component';

// Attendance
import { AttendanceViewComponent } from './attendance/attendance-view/attendance-view.component';

// Fees
import { FeeScheduleComponent } from './fees/fee-schedule/fee-schedule.component';
import { PaymentOnlineComponent } from './fees/payment-online/payment-online.component';

// Profile
import { ProfileViewComponent } from './profile/profile-view/profile-view.component';
import { ProfileEditComponent } from './profile/profile-edit/profile-edit.component';

// Communication
import { MessagesComponent } from './communication/messages/messages.component';
import { NotificationsComponent } from './communication/notifications/notifications.component';

const routes: Routes = [
  {
    path: '',
    component: StudentLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'courses', component: CourseCatalogComponent },
      { path: 'courses/:id', component: CourseDetailComponent },
      { path: 'enrollments', component: EnrollmentListComponent },
      { path: 'enrollments/:id', component: EnrollmentDetailComponent },
      { path: 'grades', component: GradeViewComponent },
      { path: 'transcript', component: TranscriptComponent },
      { path: 'attendance', component: AttendanceViewComponent },
      { path: 'fees', component: FeeScheduleComponent },
      { path: 'fees/payment', component: PaymentOnlineComponent },
      { path: 'profile', component: ProfileViewComponent },
      { path: 'profile/edit', component: ProfileEditComponent },
      { path: 'messages', component: MessagesComponent },
      { path: 'notifications', component: NotificationsComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentRoutingModule { }