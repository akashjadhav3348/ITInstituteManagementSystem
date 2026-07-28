
```
ITIMS
├─ .angular
├─ .editorconfig
├─ angular.json
├─ package-lock.json
├─ package.json
├─ public
│  └─ favicon.ico
├─ README.md
├─ src
│  ├─ app
│  │  ├─ app.component.html
│  │  ├─ app.component.scss
│  │  ├─ app.component.spec.ts
│  │  ├─ app.component.ts
│  │  ├─ app.config.ts
│  │  ├─ app.module.ts
│  │  ├─ app.routes.ts
│  │  ├─ core
│  │  │  ├─ core.module.ts
│  │  │  ├─ guards
│  │  │  │  ├─ auth.guard.spec.ts
│  │  │  │  ├─ auth.guard.ts
│  │  │  │  ├─ permission.guard.spec.ts
│  │  │  │  ├─ permission.guard.ts
│  │  │  │  ├─ role.guard.spec.ts
│  │  │  │  └─ role.guard.ts
│  │  │  ├─ interceptors
│  │  │  │  ├─ auth.interceptor.spec.ts
│  │  │  │  ├─ auth.interceptor.ts
│  │  │  │  ├─ error.interceptor.spec.ts
│  │  │  │  ├─ error.interceptor.ts
│  │  │  │  ├─ loading.interceptor.spec.ts
│  │  │  │  └─ loading.interceptor.ts
│  │  │  ├─ models
│  │  │  │  ├─ announcement.model.spec.ts
│  │  │  │  ├─ announcement.model.ts
│  │  │  │  ├─ assessment.model.spec.ts
│  │  │  │  ├─ assessment.model.ts
│  │  │  │  ├─ attendance.model.spec.ts
│  │  │  │  ├─ attendance.model.ts
│  │  │  │  ├─ auth.model.spec.ts
│  │  │  │  ├─ auth.model.ts
│  │  │  │  ├─ batch.model.spec.ts
│  │  │  │  ├─ batch.model.ts
│  │  │  │  ├─ course.model.spec.ts
│  │  │  │  ├─ course.model.ts
│  │  │  │  ├─ enrollment.model.spec.ts
│  │  │  │  ├─ enrollment.model.ts
│  │  │  │  ├─ grade.model.spec.ts
│  │  │  │  ├─ grade.model.ts
│  │  │  │  ├─ notification.model.spec.ts
│  │  │  │  ├─ notification.model.ts
│  │  │  │  ├─ payment.model.spec.ts
│  │  │  │  ├─ payment.model.ts
│  │  │  │  ├─ role.model.spec.ts
│  │  │  │  ├─ role.model.ts
│  │  │  │  ├─ student.model.spec.ts
│  │  │  │  ├─ student.model.ts
│  │  │  │  ├─ teacher.model.spec.ts
│  │  │  │  ├─ teacher.model.ts
│  │  │  │  ├─ user.model.spec.ts
│  │  │  │  └─ user.model.ts
│  │  │  └─ services
│  │  │     ├─ api.service.spec.ts
│  │  │     ├─ api.service.ts
│  │  │     ├─ auth.service.spec.ts
│  │  │     ├─ auth.service.ts
│  │  │     ├─ loading.service.spec.ts
│  │  │     ├─ loading.service.ts
│  │  │     ├─ notification.service.spec.ts
│  │  │     ├─ notification.service.ts
│  │  │     ├─ storage.service.spec.ts
│  │  │     ├─ storage.service.ts
│  │  │     ├─ token.service.spec.ts
│  │  │     └─ token.service.ts
│  │  ├─ features
│  │  │  ├─ admin
│  │  │  │  ├─ admin-routing.module.ts
│  │  │  │  ├─ admin.module.ts
│  │  │  │  ├─ attendance
│  │  │  │  │  ├─ attendance-history
│  │  │  │  │  │  ├─ attendance-history.component.html
│  │  │  │  │  │  ├─ attendance-history.component.scss
│  │  │  │  │  │  ├─ attendance-history.component.spec.ts
│  │  │  │  │  │  └─ attendance-history.component.ts
│  │  │  │  │  └─ attendance-mark
│  │  │  │  │     ├─ attendance-mark.component.html
│  │  │  │  │     ├─ attendance-mark.component.scss
│  │  │  │  │     ├─ attendance-mark.component.spec.ts
│  │  │  │  │     └─ attendance-mark.component.ts
│  │  │  │  ├─ batches
│  │  │  │  │  ├─ batch-create
│  │  │  │  │  │  ├─ batch-create.component.html
│  │  │  │  │  │  ├─ batch-create.component.scss
│  │  │  │  │  │  ├─ batch-create.component.spec.ts
│  │  │  │  │  │  └─ batch-create.component.ts
│  │  │  │  │  ├─ batch-detail
│  │  │  │  │  │  ├─ batch-detail.component.html
│  │  │  │  │  │  ├─ batch-detail.component.scss
│  │  │  │  │  │  ├─ batch-detail.component.spec.ts
│  │  │  │  │  │  └─ batch-detail.component.ts
│  │  │  │  │  ├─ batch-list
│  │  │  │  │  │  ├─ batch-list.component.html
│  │  │  │  │  │  ├─ batch-list.component.scss
│  │  │  │  │  │  ├─ batch-list.component.spec.ts
│  │  │  │  │  │  └─ batch-list.component.ts
│  │  │  │  │  └─ batch-roster
│  │  │  │  │     ├─ batch-roster.component.html
│  │  │  │  │     ├─ batch-roster.component.scss
│  │  │  │  │     ├─ batch-roster.component.spec.ts
│  │  │  │  │     └─ batch-roster.component.ts
│  │  │  │  ├─ courses
│  │  │  │  │  ├─ course-create
│  │  │  │  │  │  ├─ course-create.component.html
│  │  │  │  │  │  ├─ course-create.component.scss
│  │  │  │  │  │  ├─ course-create.component.spec.ts
│  │  │  │  │  │  └─ course-create.component.ts
│  │  │  │  │  ├─ course-edit
│  │  │  │  │  │  ├─ course-edit.component.html
│  │  │  │  │  │  ├─ course-edit.component.scss
│  │  │  │  │  │  ├─ course-edit.component.spec.ts
│  │  │  │  │  │  └─ course-edit.component.ts
│  │  │  │  │  └─ course-list
│  │  │  │  │     ├─ course-list.component.html
│  │  │  │  │     ├─ course-list.component.scss
│  │  │  │  │     ├─ course-list.component.spec.ts
│  │  │  │  │     └─ course-list.component.ts
│  │  │  │  ├─ dashboard
│  │  │  │  │  ├─ dashboard.component.html
│  │  │  │  │  ├─ dashboard.component.scss
│  │  │  │  │  ├─ dashboard.component.spec.ts
│  │  │  │  │  └─ dashboard.component.ts
│  │  │  │  ├─ fees
│  │  │  │  │  ├─ fee-schedule
│  │  │  │  │  │  ├─ fee-schedule.component.html
│  │  │  │  │  │  ├─ fee-schedule.component.scss
│  │  │  │  │  │  ├─ fee-schedule.component.spec.ts
│  │  │  │  │  │  └─ fee-schedule.component.ts
│  │  │  │  │  ├─ payment-entry
│  │  │  │  │  │  ├─ payment-entry.component.html
│  │  │  │  │  │  ├─ payment-entry.component.scss
│  │  │  │  │  │  ├─ payment-entry.component.spec.ts
│  │  │  │  │  │  └─ payment-entry.component.ts
│  │  │  │  │  └─ payment-ledger
│  │  │  │  │     ├─ payment-ledger.component.html
│  │  │  │  │     ├─ payment-ledger.component.scss
│  │  │  │  │     ├─ payment-ledger.component.spec.ts
│  │  │  │  │     └─ payment-ledger.component.ts
│  │  │  │  ├─ grades
│  │  │  │  │  └─ grade-management
│  │  │  │  │     ├─ grade-management.component.html
│  │  │  │  │     ├─ grade-management.component.scss
│  │  │  │  │     ├─ grade-management.component.spec.ts
│  │  │  │  │     └─ grade-management.component.ts
│  │  │  │  ├─ layout
│  │  │  │  │  ├─ admin-layout
│  │  │  │  │  │  ├─ admin-layout.component.html
│  │  │  │  │  │  ├─ admin-layout.component.scss
│  │  │  │  │  │  ├─ admin-layout.component.spec.ts
│  │  │  │  │  │  └─ admin-layout.component.ts
│  │  │  │  │  ├─ footer
│  │  │  │  │  │  ├─ footer.component.html
│  │  │  │  │  │  ├─ footer.component.scss
│  │  │  │  │  │  ├─ footer.component.spec.ts
│  │  │  │  │  │  └─ footer.component.ts
│  │  │  │  │  ├─ header
│  │  │  │  │  │  ├─ header.component.html
│  │  │  │  │  │  ├─ header.component.scss
│  │  │  │  │  │  ├─ header.component.spec.ts
│  │  │  │  │  │  └─ header.component.ts
│  │  │  │  │  └─ sidebar
│  │  │  │  │     ├─ sidebar.component.html
│  │  │  │  │     ├─ sidebar.component.scss
│  │  │  │  │     ├─ sidebar.component.spec.ts
│  │  │  │  │     └─ sidebar.component.ts
│  │  │  │  ├─ reports
│  │  │  │  │  ├─ academic-report
│  │  │  │  │  │  ├─ academic-report.component.html
│  │  │  │  │  │  ├─ academic-report.component.scss
│  │  │  │  │  │  ├─ academic-report.component.spec.ts
│  │  │  │  │  │  └─ academic-report.component.ts
│  │  │  │  │  ├─ attendance-report
│  │  │  │  │  │  ├─ attendance-report.component.html
│  │  │  │  │  │  ├─ attendance-report.component.scss
│  │  │  │  │  │  ├─ attendance-report.component.spec.ts
│  │  │  │  │  │  └─ attendance-report.component.ts
│  │  │  │  │  ├─ financial-report
│  │  │  │  │  │  ├─ financial-report.component.html
│  │  │  │  │  │  ├─ financial-report.component.scss
│  │  │  │  │  │  ├─ financial-report.component.spec.ts
│  │  │  │  │  │  └─ financial-report.component.ts
│  │  │  │  │  └─ report-builder
│  │  │  │  │     ├─ report-builder.component.html
│  │  │  │  │     ├─ report-builder.component.scss
│  │  │  │  │     ├─ report-builder.component.spec.ts
│  │  │  │  │     └─ report-builder.component.ts
│  │  │  │  ├─ roles
│  │  │  │  │  └─ role-management
│  │  │  │  │     ├─ role-management.component.html
│  │  │  │  │     ├─ role-management.component.scss
│  │  │  │  │     ├─ role-management.component.spec.ts
│  │  │  │  │     └─ role-management.component.ts
│  │  │  │  ├─ settings
│  │  │  │  │  ├─ backup-management
│  │  │  │  │  │  ├─ backup-management.component.html
│  │  │  │  │  │  ├─ backup-management.component.scss
│  │  │  │  │  │  ├─ backup-management.component.spec.ts
│  │  │  │  │  │  └─ backup-management.component.ts
│  │  │  │  │  └─ system-settings
│  │  │  │  │     ├─ system-settings.component.html
│  │  │  │  │     ├─ system-settings.component.scss
│  │  │  │  │     ├─ system-settings.component.spec.ts
│  │  │  │  │     └─ system-settings.component.ts
│  │  │  │  ├─ students
│  │  │  │  │  ├─ student-create
│  │  │  │  │  │  ├─ student-create.component.html
│  │  │  │  │  │  ├─ student-create.component.scss
│  │  │  │  │  │  ├─ student-create.component.spec.ts
│  │  │  │  │  │  └─ student-create.component.ts
│  │  │  │  │  ├─ student-edit
│  │  │  │  │  │  ├─ student-edit.component.html
│  │  │  │  │  │  ├─ student-edit.component.scss
│  │  │  │  │  │  ├─ student-edit.component.spec.ts
│  │  │  │  │  │  └─ student-edit.component.ts
│  │  │  │  │  ├─ student-list
│  │  │  │  │  │  ├─ student-list.component.html
│  │  │  │  │  │  ├─ student-list.component.scss
│  │  │  │  │  │  ├─ student-list.component.spec.ts
│  │  │  │  │  │  └─ student-list.component.ts
│  │  │  │  │  └─ student-profile
│  │  │  │  │     ├─ student-profile.component.html
│  │  │  │  │     ├─ student-profile.component.scss
│  │  │  │  │     ├─ student-profile.component.spec.ts
│  │  │  │  │     └─ student-profile.component.ts
│  │  │  │  └─ teachers
│  │  │  │     ├─ teacher-create
│  │  │  │     │  ├─ teacher-create.component.html
│  │  │  │     │  ├─ teacher-create.component.scss
│  │  │  │     │  ├─ teacher-create.component.spec.ts
│  │  │  │     │  └─ teacher-create.component.ts
│  │  │  │     ├─ teacher-list
│  │  │  │     │  ├─ teacher-list.component.html
│  │  │  │     │  ├─ teacher-list.component.scss
│  │  │  │     │  ├─ teacher-list.component.spec.ts
│  │  │  │     │  └─ teacher-list.component.ts
│  │  │  │     └─ teacher-profile
│  │  │  │        ├─ teacher-profile.component.html
│  │  │  │        ├─ teacher-profile.component.scss
│  │  │  │        ├─ teacher-profile.component.spec.ts
│  │  │  │        └─ teacher-profile.component.ts
│  │  │  ├─ auth
│  │  │  │  ├─ auth-routing.module.ts
│  │  │  │  ├─ auth.module.ts
│  │  │  │  ├─ forgot-password
│  │  │  │  │  ├─ forgot-password.component.html
│  │  │  │  │  ├─ forgot-password.component.scss
│  │  │  │  │  ├─ forgot-password.component.spec.ts
│  │  │  │  │  └─ forgot-password.component.ts
│  │  │  │  ├─ login
│  │  │  │  │  ├─ login.component.html
│  │  │  │  │  ├─ login.component.scss
│  │  │  │  │  ├─ login.component.spec.ts
│  │  │  │  │  └─ login.component.ts
│  │  │  │  ├─ register
│  │  │  │  │  ├─ register.component.html
│  │  │  │  │  ├─ register.component.scss
│  │  │  │  │  ├─ register.component.spec.ts
│  │  │  │  │  └─ register.component.ts
│  │  │  │  ├─ reset-password
│  │  │  │  │  ├─ reset-password.component.html
│  │  │  │  │  ├─ reset-password.component.scss
│  │  │  │  │  ├─ reset-password.component.spec.ts
│  │  │  │  │  └─ reset-password.component.ts
│  │  │  │  └─ verify-email
│  │  │  │     ├─ verify-email.component.html
│  │  │  │     ├─ verify-email.component.scss
│  │  │  │     ├─ verify-email.component.spec.ts
│  │  │  │     └─ verify-email.component.ts
│  │  │  ├─ student
│  │  │  │  ├─ attendance
│  │  │  │  │  └─ attendance-view
│  │  │  │  │     ├─ attendance-view.component.html
│  │  │  │  │     ├─ attendance-view.component.scss
│  │  │  │  │     ├─ attendance-view.component.spec.ts
│  │  │  │  │     └─ attendance-view.component.ts
│  │  │  │  ├─ communication
│  │  │  │  │  ├─ messages
│  │  │  │  │  │  ├─ messages.component.html
│  │  │  │  │  │  ├─ messages.component.scss
│  │  │  │  │  │  ├─ messages.component.spec.ts
│  │  │  │  │  │  └─ messages.component.ts
│  │  │  │  │  └─ notifications
│  │  │  │  │     ├─ notifications.component.html
│  │  │  │  │     ├─ notifications.component.scss
│  │  │  │  │     ├─ notifications.component.spec.ts
│  │  │  │  │     └─ notifications.component.ts
│  │  │  │  ├─ courses
│  │  │  │  │  ├─ course-catalog
│  │  │  │  │  │  ├─ course-catalog.component.html
│  │  │  │  │  │  ├─ course-catalog.component.scss
│  │  │  │  │  │  ├─ course-catalog.component.spec.ts
│  │  │  │  │  │  └─ course-catalog.component.ts
│  │  │  │  │  └─ course-detail
│  │  │  │  │     ├─ course-detail.component.html
│  │  │  │  │     ├─ course-detail.component.scss
│  │  │  │  │     ├─ course-detail.component.spec.ts
│  │  │  │  │     └─ course-detail.component.ts
│  │  │  │  ├─ dashboard
│  │  │  │  │  ├─ dashboard.component.html
│  │  │  │  │  ├─ dashboard.component.scss
│  │  │  │  │  ├─ dashboard.component.spec.ts
│  │  │  │  │  └─ dashboard.component.ts
│  │  │  │  ├─ enrollments
│  │  │  │  │  ├─ enrollment-detail
│  │  │  │  │  │  ├─ enrollment-detail.component.html
│  │  │  │  │  │  ├─ enrollment-detail.component.scss
│  │  │  │  │  │  ├─ enrollment-detail.component.spec.ts
│  │  │  │  │  │  └─ enrollment-detail.component.ts
│  │  │  │  │  └─ enrollment-list
│  │  │  │  │     ├─ enrollment-list.component.html
│  │  │  │  │     ├─ enrollment-list.component.scss
│  │  │  │  │     ├─ enrollment-list.component.spec.ts
│  │  │  │  │     └─ enrollment-list.component.ts
│  │  │  │  ├─ fees
│  │  │  │  │  ├─ fee-schedule
│  │  │  │  │  │  ├─ fee-schedule.component.html
│  │  │  │  │  │  ├─ fee-schedule.component.scss
│  │  │  │  │  │  ├─ fee-schedule.component.spec.ts
│  │  │  │  │  │  └─ fee-schedule.component.ts
│  │  │  │  │  └─ payment-online
│  │  │  │  │     ├─ payment-online.component.html
│  │  │  │  │     ├─ payment-online.component.scss
│  │  │  │  │     ├─ payment-online.component.spec.ts
│  │  │  │  │     └─ payment-online.component.ts
│  │  │  │  ├─ grades
│  │  │  │  │  ├─ grade-view
│  │  │  │  │  │  ├─ grade-view.component.html
│  │  │  │  │  │  ├─ grade-view.component.scss
│  │  │  │  │  │  ├─ grade-view.component.spec.ts
│  │  │  │  │  │  └─ grade-view.component.ts
│  │  │  │  │  └─ transcript
│  │  │  │  │     ├─ transcript.component.html
│  │  │  │  │     ├─ transcript.component.scss
│  │  │  │  │     ├─ transcript.component.spec.ts
│  │  │  │  │     └─ transcript.component.ts
│  │  │  │  ├─ layout
│  │  │  │  │  ├─ header
│  │  │  │  │  │  ├─ header.component.html
│  │  │  │  │  │  ├─ header.component.scss
│  │  │  │  │  │  ├─ header.component.spec.ts
│  │  │  │  │  │  └─ header.component.ts
│  │  │  │  │  ├─ sidebar
│  │  │  │  │  │  ├─ sidebar.component.html
│  │  │  │  │  │  ├─ sidebar.component.scss
│  │  │  │  │  │  ├─ sidebar.component.spec.ts
│  │  │  │  │  │  └─ sidebar.component.ts
│  │  │  │  │  └─ student-layout
│  │  │  │  │     ├─ student-layout.component.html
│  │  │  │  │     ├─ student-layout.component.scss
│  │  │  │  │     ├─ student-layout.component.spec.ts
│  │  │  │  │     └─ student-layout.component.ts
│  │  │  │  ├─ profile
│  │  │  │  │  ├─ profile-edit
│  │  │  │  │  │  ├─ profile-edit.component.html
│  │  │  │  │  │  ├─ profile-edit.component.scss
│  │  │  │  │  │  ├─ profile-edit.component.spec.ts
│  │  │  │  │  │  └─ profile-edit.component.ts
│  │  │  │  │  └─ profile-view
│  │  │  │  │     ├─ profile-view.component.html
│  │  │  │  │     ├─ profile-view.component.scss
│  │  │  │  │     ├─ profile-view.component.spec.ts
│  │  │  │  │     └─ profile-view.component.ts
│  │  │  │  ├─ student-routing.module.ts
│  │  │  │  └─ student.module.ts
│  │  │  └─ teacher
│  │  │     ├─ assessments
│  │  │     │  ├─ assessment-create
│  │  │     │  │  ├─ assessment-create.component.html
│  │  │     │  │  ├─ assessment-create.component.scss
│  │  │     │  │  ├─ assessment-create.component.spec.ts
│  │  │     │  │  └─ assessment-create.component.ts
│  │  │     │  └─ assessment-list
│  │  │     │     ├─ assessment-list.component.html
│  │  │     │     ├─ assessment-list.component.scss
│  │  │     │     ├─ assessment-list.component.spec.ts
│  │  │     │     └─ assessment-list.component.ts
│  │  │     ├─ attendance
│  │  │     │  ├─ attendance-history
│  │  │     │  │  ├─ attendance-history.component.html
│  │  │     │  │  ├─ attendance-history.component.scss
│  │  │     │  │  ├─ attendance-history.component.spec.ts
│  │  │     │  │  └─ attendance-history.component.ts
│  │  │     │  └─ attendance-mark
│  │  │     │     ├─ attendance-mark.component.html
│  │  │     │     ├─ attendance-mark.component.scss
│  │  │     │     ├─ attendance-mark.component.spec.ts
│  │  │     │     └─ attendance-mark.component.ts
│  │  │     ├─ batches
│  │  │     │  ├─ batch-detail
│  │  │     │  │  ├─ batch-detail.component.html
│  │  │     │  │  ├─ batch-detail.component.scss
│  │  │     │  │  ├─ batch-detail.component.spec.ts
│  │  │     │  │  └─ batch-detail.component.ts
│  │  │     │  └─ batch-list
│  │  │     │     ├─ batch-list.component.html
│  │  │     │     ├─ batch-list.component.scss
│  │  │     │     ├─ batch-list.component.spec.ts
│  │  │     │     └─ batch-list.component.ts
│  │  │     ├─ communication
│  │  │     │  ├─ announcements
│  │  │     │  │  ├─ announcements.component.html
│  │  │     │  │  ├─ announcements.component.scss
│  │  │     │  │  ├─ announcements.component.spec.ts
│  │  │     │  │  └─ announcements.component.ts
│  │  │     │  └─ messages
│  │  │     │     ├─ messages.component.html
│  │  │     │     ├─ messages.component.scss
│  │  │     │     ├─ messages.component.spec.ts
│  │  │     │     └─ messages.component.ts
│  │  │     ├─ dashboard
│  │  │     │  ├─ dashboard.component.html
│  │  │     │  ├─ dashboard.component.scss
│  │  │     │  ├─ dashboard.component.spec.ts
│  │  │     │  └─ dashboard.component.ts
│  │  │     ├─ grades
│  │  │     │  ├─ grade-entry
│  │  │     │  │  ├─ grade-entry.component.html
│  │  │     │  │  ├─ grade-entry.component.scss
│  │  │     │  │  ├─ grade-entry.component.spec.ts
│  │  │     │  │  └─ grade-entry.component.ts
│  │  │     │  └─ grade-view
│  │  │     │     ├─ grade-view.component.html
│  │  │     │     ├─ grade-view.component.scss
│  │  │     │     ├─ grade-view.component.spec.ts
│  │  │     │     └─ grade-view.component.ts
│  │  │     ├─ layout
│  │  │     │  ├─ header
│  │  │     │  │  ├─ header.component.html
│  │  │     │  │  ├─ header.component.scss
│  │  │     │  │  ├─ header.component.spec.ts
│  │  │     │  │  └─ header.component.ts
│  │  │     │  ├─ sidebar
│  │  │     │  │  ├─ sidebar.component.html
│  │  │     │  │  ├─ sidebar.component.scss
│  │  │     │  │  ├─ sidebar.component.spec.ts
│  │  │     │  │  └─ sidebar.component.ts
│  │  │     │  └─ teacher-layout
│  │  │     │     ├─ teacher-layout.component.html
│  │  │     │     ├─ teacher-layout.component.scss
│  │  │     │     ├─ teacher-layout.component.spec.ts
│  │  │     │     └─ teacher-layout.component.ts
│  │  │     ├─ teacher-routing.module.ts
│  │  │     └─ teacher.module.ts
│  │  └─ shared
│  │     ├─ components
│  │     │  ├─ avatar
│  │     │  │  ├─ avatar.component.html
│  │     │  │  ├─ avatar.component.scss
│  │     │  │  ├─ avatar.component.spec.ts
│  │     │  │  └─ avatar.component.ts
│  │     │  ├─ breadcrumb
│  │     │  │  ├─ breadcrumb.component.html
│  │     │  │  ├─ breadcrumb.component.scss
│  │     │  │  ├─ breadcrumb.component.spec.ts
│  │     │  │  └─ breadcrumb.component.ts
│  │     │  ├─ confirmation-dialog
│  │     │  │  ├─ confirmation-dialog.component.html
│  │     │  │  ├─ confirmation-dialog.component.scss
│  │     │  │  ├─ confirmation-dialog.component.spec.ts
│  │     │  │  └─ confirmation-dialog.component.ts
│  │     │  ├─ footer
│  │     │  │  ├─ footer.component.html
│  │     │  │  ├─ footer.component.scss
│  │     │  │  ├─ footer.component.spec.ts
│  │     │  │  └─ footer.component.ts
│  │     │  ├─ header
│  │     │  │  ├─ header.component.html
│  │     │  │  ├─ header.component.scss
│  │     │  │  ├─ header.component.spec.ts
│  │     │  │  └─ header.component.ts
│  │     │  ├─ loading-spinner
│  │     │  │  ├─ loading-spinner.component.html
│  │     │  │  ├─ loading-spinner.component.scss
│  │     │  │  ├─ loading-spinner.component.spec.ts
│  │     │  │  └─ loading-spinner.component.ts
│  │     │  ├─ notification-bell
│  │     │  │  ├─ notification-bell.component.html
│  │     │  │  ├─ notification-bell.component.scss
│  │     │  │  ├─ notification-bell.component.spec.ts
│  │     │  │  └─ notification-bell.component.ts
│  │     │  ├─ pagination
│  │     │  │  ├─ pagination.component.html
│  │     │  │  ├─ pagination.component.scss
│  │     │  │  ├─ pagination.component.spec.ts
│  │     │  │  └─ pagination.component.ts
│  │     │  ├─ sidebar
│  │     │  │  ├─ sidebar.component.html
│  │     │  │  ├─ sidebar.component.scss
│  │     │  │  ├─ sidebar.component.spec.ts
│  │     │  │  └─ sidebar.component.ts
│  │     │  └─ status-badge
│  │     │     ├─ status-badge.component.html
│  │     │     ├─ status-badge.component.scss
│  │     │     ├─ status-badge.component.spec.ts
│  │     │     └─ status-badge.component.ts
│  │     ├─ directives
│  │     │  ├─ has-permission.directive.spec.ts
│  │     │  ├─ has-permission.directive.ts
│  │     │  ├─ has-role.directive.spec.ts
│  │     │  └─ has-role.directive.ts
│  │     ├─ pipes
│  │     │  ├─ currency.pipe.spec.ts
│  │     │  ├─ currency.pipe.ts
│  │     │  ├─ date-format.pipe.spec.ts
│  │     │  ├─ date-format.pipe.ts
│  │     │  ├─ safe-html.pipe.spec.ts
│  │     │  ├─ safe-html.pipe.ts
│  │     │  ├─ search-filter.pipe.spec.ts
│  │     │  ├─ search-filter.pipe.ts
│  │     │  ├─ status.pipe.spec.ts
│  │     │  ├─ status.pipe.ts
│  │     │  ├─ truncate.pipe.spec.ts
│  │     │  └─ truncate.pipe.ts
│  │     └─ shared.module.ts
│  ├─ environments
│  │  ├─ environment.prod.ts
│  │  └─ environment.ts
│  ├─ index.html
│  ├─ main.ts
│  └─ styles.scss
├─ tsconfig.app.json
├─ tsconfig.json
└─ tsconfig.spec.json

```