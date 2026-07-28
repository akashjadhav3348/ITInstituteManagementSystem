import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../../../core/services/auth.service';

export interface MenuItem {
  label: string;
  icon: string;
  route: string;
  children?: MenuItem[];
  expanded?: boolean;
}

@Component({
  selector: 'app-admin-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Input() collapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  currentRoute = '';
  user: any = null;

  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'fa-chart-pie',
      route: '/admin/dashboard'
    },
    {
      label: 'Students',
      icon: 'fa-user-graduate',
      route: '/admin/students',
      children: [
        { label: 'All Students', icon: 'fa-list', route: '/admin/students' },
        { label: 'Add Student', icon: 'fa-user-plus', route: '/admin/students/create' }
      ]
    },
    {
      label: 'Teachers',
      icon: 'fa-chalkboard-teacher',
      route: '/admin/teachers',
      children: [
        { label: 'All Teachers', icon: 'fa-list', route: '/admin/teachers' },
        { label: 'Add Teacher', icon: 'fa-user-plus', route: '/admin/teachers/create' }
      ]
    },
    {
      label: 'Courses',
      icon: 'fa-book',
      route: '/admin/courses',
      children: [
        { label: 'All Courses', icon: 'fa-list', route: '/admin/courses' },
        { label: 'Create Course', icon: 'fa-plus-circle', route: '/admin/courses/create' }
      ]
    },
    {
      label: 'Batches',
      icon: 'fa-layer-group',
      route: '/admin/batches',
      children: [
        { label: 'All Batches', icon: 'fa-list', route: '/admin/batches' },
        { label: 'Create Batch', icon: 'fa-plus-circle', route: '/admin/batches/create' }
      ]
    },
    {
      label: 'Attendance',
      icon: 'fa-clipboard-check',
      route: '/admin/attendance',
      children: [
        { label: 'Mark Attendance', icon: 'fa-check-circle', route: '/admin/attendance/mark' },
        { label: 'History', icon: 'fa-history', route: '/admin/attendance/history' }
      ]
    },
    {
      label: 'Fees',
      icon: 'fa-dollar-sign',
      route: '/admin/fees',
      children: [
        { label: 'Fee Schedule', icon: 'fa-calendar-alt', route: '/admin/fees/schedule' },
        { label: 'Payment Entry', icon: 'fa-hand-holding-usd', route: '/admin/fees/payment' },
        { label: 'Payment Ledger', icon: 'fa-book', route: '/admin/fees/ledger' }
      ]
    },
    {
      label: 'Grades',
      icon: 'fa-graduation-cap',
      route: '/admin/grades'
    },
    {
      label: 'Roles',
      icon: 'fa-user-shield',
      route: '/admin/roles'
    },
    {
      label: 'Reports',
      icon: 'fa-file-alt',
      route: '/admin/reports',
      children: [
        { label: 'Report Builder', icon: 'fa-edit', route: '/admin/reports/builder' },
        { label: 'Attendance Report', icon: 'fa-clipboard', route: '/admin/reports/attendance' },
        { label: 'Financial Report', icon: 'fa-file-invoice-dollar', route: '/admin/reports/financial' },
        { label: 'Academic Report', icon: 'fa-file-alt', route: '/admin/reports/academic' }
      ]
    },
    {
      label: 'Settings',
      icon: 'fa-cog',
      route: '/admin/settings',
      children: [
        { label: 'System Settings', icon: 'fa-sliders-h', route: '/admin/settings/system' },
        { label: 'Backup', icon: 'fa-database', route: '/admin/settings/backup' }
      ]
    }
  ];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.url;
    });
  }

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
  }

  isActive(route: string): boolean {
    return this.currentRoute.includes(route);
  }

  isChildActive(children: MenuItem[]): boolean {
    return children?.some(child => this.currentRoute.includes(child.route)) || false;
  }

  toggleExpand(item: MenuItem): void {
    if (!this.collapsed) {
      item.expanded = !item.expanded;
    }
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  logout(): void {
    this.authService.logout();
  }
}