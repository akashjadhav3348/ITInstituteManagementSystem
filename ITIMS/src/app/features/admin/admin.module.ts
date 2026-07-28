import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Layout Components
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';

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

// Routing
import { AdminRoutingModule } from './admin-routing.module';

// Shared
import { SharedModule } from '../../shared/shared.module';

// Charts
import { NgChartsModule } from 'ng2-charts';

// NG-ZORRO
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzMessageModule } from 'ng-zorro-antd/message';
import { NzNotificationModule } from 'ng-zorro-antd/notification';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzSliderModule } from 'ng-zorro-antd/slider';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';

@NgModule({
  declarations: [
    // Layout
    AdminLayoutComponent,
    SidebarComponent,
    HeaderComponent,
    FooterComponent,
    // Pages
    DashboardComponent,
    StudentListComponent,
    StudentCreateComponent,
    StudentProfileComponent,
    StudentEditComponent,
    TeacherListComponent,
    TeacherCreateComponent,
    TeacherProfileComponent,
    CourseListComponent,
    CourseCreateComponent,
    CourseEditComponent,
    BatchListComponent,
    BatchCreateComponent,
    BatchDetailComponent,
    BatchRosterComponent,
    AttendanceMarkComponent,
    AttendanceHistoryComponent,
    FeeScheduleComponent,
    PaymentEntryComponent,
    PaymentLedgerComponent,
    GradeManagementComponent,
    RoleManagementComponent,
    SystemSettingsComponent,
    BackupManagementComponent,
    ReportBuilderComponent,
    AttendanceReportComponent,
    FinancialReportComponent,
    AcademicReportComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    AdminRoutingModule,
    SharedModule,
    NgChartsModule,
    NzButtonModule,
    NzTableModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzDatePickerModule,
    NzModalModule,
    NzMessageModule,
    NzNotificationModule,
    NzCardModule,
    NzGridModule,
    NzTabsModule,
    NzTagModule,
    NzBadgeModule,
    NzProgressModule,
    NzStatisticModule,
    NzDividerModule,
    NzSpaceModule,
    NzUploadModule,
    NzSwitchModule,
    NzSliderModule,
    NzCheckboxModule,
    NzRadioModule,
    NzPopconfirmModule,
    NzToolTipModule,
    NzDrawerModule,
    NzDescriptionsModule,
    NzAvatarModule,
    NzDropDownModule
  ]
})
export class AdminModule { }