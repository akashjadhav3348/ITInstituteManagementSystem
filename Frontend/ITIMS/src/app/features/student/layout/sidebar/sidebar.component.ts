// src/app/features/student/layout/sidebar/sidebar.component.ts
import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

interface MenuItem {
  label: string;
  icon: string;
  route?: string;
  children?: MenuItem[];
  expanded?: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Input() collapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  user: any = null;

  menuItems: MenuItem[] = [
    {
      label: 'Dashboard',
      icon: 'fa-th-large',
      route: '/student/dashboard'
    },
    {
      label: 'My Courses',
      icon: 'fa-book-open',
      route: '/student/courses'
    },
    {
      label: 'Enrollments',
      icon: 'fa-user-graduate',
      route: '/student/enrollments'
    },
    {
      label: 'Grades',
      icon: 'fa-star',
      route: '/student/grades'
    },
    {
      label: 'Transcript',
      icon: 'fa-file-alt',
      route: '/student/transcript'
    },
    {
      label: 'Attendance',
      icon: 'fa-calendar-check',
      route: '/student/attendance'
    },
    {
      label: 'Fees',
      icon: 'fa-money-bill-wave',
      route: '/student/fees'
    },
    {
      label: 'Messages',
      icon: 'fa-envelope',
      route: '/student/messages'
    },
    {
      label: 'Notifications',
      icon: 'fa-bell',
      route: '/student/notifications'
    },
    {
      label: 'Profile',
      icon: 'fa-user',
      route: '/student/profile'
    }
  ];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }

  isChildActive(children: MenuItem[]): boolean {
    return children.some(child => this.isActive(child.route!));
  }

  toggleExpand(item: MenuItem): void {
    item.expanded = !item.expanded;
  }
}