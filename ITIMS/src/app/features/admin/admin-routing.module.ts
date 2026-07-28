// src/app/features/admin/admin-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Layout
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';

// Components
import { DashboardComponent } from './dashboard/dashboard.component';
import { StudentListComponent } from './students/student-list/student-list.component';
import { StudentCreateComponent } from './students/student-create/student-create.component';
import { StudentProfileComponent } from './students/student-profile/student-profile.component';
import { StudentEditComponent } from './students/student-edit/student-edit.component';
import { TeacherListComponent } from './teachers/teacher-list/teacher-list.component';
import { TeacherCreateComponent } from './teachers/teacher-create/teacher-create.component';
import { TeacherProfileComponent } from './teachers/teacher-profile/teacher-profile.component';
import { CourseListComponent } from './courses/course-list/course-list.component';
import { CourseCreateComponent } from './courses/course-create/course-create.component';
import { CourseEditComponent } from './courses/course-edit/course-edit.component';
import { BatchListComponent } from './batches/batch-list/batch-list.component';
import { BatchCreateComponent } from './batches/batch-create/batch-create.component';
import { BatchDetailComponent } from './batches/batch-detail/batch-detail.component';
import { BatchRosterComponent } from './batches/batch-roster/batch-roster.component';
import { AttendanceMarkComponent } from './attendance/attendance-mark/attendance-mark.component';
import { AttendanceHistoryComponent } from './attendance/attendance-history/attendance-history.component';
import { FeeScheduleComponent } from './fees/fee-schedule/fee-schedule.component';
import { PaymentEntryComponent } from './fees/payment-entry/payment-entry.component';
import { PaymentLedgerComponent } from './fees/payment-ledger/payment-ledger.component';
import { GradeManagementComponent } from './grades/grade-management/grade-management.component';
import { RoleManagementComponent } from './roles/role-management/role-management.component';
import { SystemSettingsComponent } from './settings/system-settings/system-settings.component';
import { BackupManagementComponent } from './settings/backup-management/backup-management.component';
import { ReportBuilderComponent } from './reports/report-builder/report-builder.component';
import { AttendanceReportComponent } from './reports/attendance-report/attendance-report.component';
import { FinancialReportComponent } from './reports/financial-report/financial-report.component';
import { AcademicReportComponent } from './reports/academic-report/academic-report.component';

const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent, // ← Use AdminLayoutComponent
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'students', component: StudentListComponent },
      { path: 'students/create', component: StudentCreateComponent },
      { path: 'students/:id', component: StudentProfileComponent },
      { path: 'students/:id/edit', component: StudentEditComponent },
      { path: 'teachers', component: TeacherListComponent },
      { path: 'teachers/create', component: TeacherCreateComponent },
      { path: 'teachers/:id', component: TeacherProfileComponent },
      { path: 'courses', component: CourseListComponent },
      { path: 'courses/create', component: CourseCreateComponent },
      { path: 'courses/:id/edit', component: CourseEditComponent },
      { path: 'batches', component: BatchListComponent },
      { path: 'batches/create', component: BatchCreateComponent },
      { path: 'batches/:id', component: BatchDetailComponent },
      { path: 'batches/:id/roster', component: BatchRosterComponent },
      { path: 'attendance/mark', component: AttendanceMarkComponent },
      { path: 'attendance/history', component: AttendanceHistoryComponent },
      { path: 'fees/schedule', component: FeeScheduleComponent },
      { path: 'fees/payment', component: PaymentEntryComponent },
      { path: 'fees/ledger', component: PaymentLedgerComponent },
      { path: 'grades', component: GradeManagementComponent },
      { path: 'roles', component: RoleManagementComponent },
      { path: 'settings', component: SystemSettingsComponent },
      { path: 'settings/backup', component: BackupManagementComponent },
      { path: 'reports', component: ReportBuilderComponent },
      { path: 'reports/attendance', component: AttendanceReportComponent },
      { path: 'reports/financial', component: FinancialReportComponent },
      { path: 'reports/academic', component: AcademicReportComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }