// src/app/features/student/layout/header/header.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Input() collapsed = false; // Add this input
  @Output() toggleSidebar = new EventEmitter<void>();

  user: any = null;

  constructor(private authService: AuthService) {
    this.user = this.authService.getCurrentUser();
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }
}