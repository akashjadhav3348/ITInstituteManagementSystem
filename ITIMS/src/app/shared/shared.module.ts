import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Components
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { NotificationBellComponent } from './components/notification-bell/notification-bell.component';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { ConfirmationDialogComponent } from './components/confirmation-dialog/confirmation-dialog.component';
import { AvatarComponent } from './components/avatar/avatar.component';
import { StatusBadgeComponent } from './components/status-badge/status-badge.component';

// Directives
import { HasPermissionDirective } from './directives/has-permission.directive';
import { HasRoleDirective } from './directives/has-role.directive';

// Pipes
import { StatusPipe } from './pipes/status.pipe';
import { DateFormatPipe } from './pipes/date-format.pipe';
import { CurrencyPipe } from './pipes/currency.pipe';
import { TruncatePipe } from './pipes/truncate.pipe';
import { SafeHtmlPipe } from './pipes/safe-html.pipe';
import { SearchFilterPipe } from './pipes/search-filter.pipe';

@NgModule({
  declarations: [
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    LoadingSpinnerComponent,
    NotificationBellComponent,
    BreadcrumbComponent,
    PaginationComponent,
    ConfirmationDialogComponent,
    AvatarComponent,
    StatusBadgeComponent,
    HasPermissionDirective,
    HasRoleDirective,
    StatusPipe,
    DateFormatPipe,
    CurrencyPipe,
    TruncatePipe,
    SafeHtmlPipe,
    SearchFilterPipe
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    LoadingSpinnerComponent,
    NotificationBellComponent,
    BreadcrumbComponent,
    PaginationComponent,
    ConfirmationDialogComponent,
    AvatarComponent,
    StatusBadgeComponent,
    HasPermissionDirective,
    HasRoleDirective,
    StatusPipe,
    DateFormatPipe,
    CurrencyPipe,
    TruncatePipe,
    SafeHtmlPipe,
    SearchFilterPipe,
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class SharedModule { }