import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-admin-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Input() collapsed = false;
  @Output() toggleSidebar = new EventEmitter<void>();

  notifications = [
    { icon: 'fa-user-plus', message: 'New student registered', time: '5 min ago', color: '#667eea' },
    { icon: 'fa-dollar-sign', message: 'Payment received: $1,200', time: '15 min ago', color: '#43b581' },
    { icon: 'fa-calendar-check', message: 'New batch starting tomorrow', time: '1 hour ago', color: '#faa61a' }
  ];

  constructor(public authService: AuthService) {}

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  logout(): void {
    this.authService.logout();
  }
}