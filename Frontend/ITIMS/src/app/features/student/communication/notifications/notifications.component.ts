// src/app/features/student/communication/notifications/notifications.component.ts
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-notifications',
  template: `
    <div class="notifications-container">
      <h1>Notifications</h1>
      <div class="notification-list">
        <div class="notification-item" *ngFor="let notification of notifications">
          <div class="notification-icon">
            <i [class]="notification.icon" [style.color]="notification.color"></i>
          </div>
          <div class="notification-content">
            <h4>{{ notification.title }}</h4>
            <p>{{ notification.message }}</p>
            <span class="notification-time">{{ notification.time }}</span>
          </div>
          <span class="notification-status" [class.read]="notification.isRead">
            {{ notification.isRead ? 'Read' : 'New' }}
          </span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .notifications-container {
      padding: 20px;
    }
    .notifications-container h1 {
      margin-bottom: 20px;
      color: #1a1a2e;
    }
    .notification-list {
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    .notification-item {
      display: flex;
      align-items: center;
      padding: 16px 20px;
      border-bottom: 1px solid #f3f4f6;
      transition: background 0.3s ease;
    }
    .notification-item:last-child {
      border-bottom: none;
    }
    .notification-item:hover {
      background: #f9fafb;
    }
    .notification-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #f3f4f6;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 12px;
      flex-shrink: 0;
    }
    .notification-icon i {
      font-size: 18px;
    }
    .notification-content {
      flex: 1;
    }
    .notification-content h4 {
      margin: 0 0 4px 0;
      font-size: 14px;
      color: #1a1a2e;
    }
    .notification-content p {
      margin: 0 0 4px 0;
      font-size: 13px;
      color: #6b7280;
    }
    .notification-time {
      font-size: 12px;
      color: #9ca3af;
    }
    .notification-status {
      font-size: 11px;
      padding: 4px 12px;
      border-radius: 12px;
      background: #dbeafe;
      color: #3b82f6;
      font-weight: 500;
    }
    .notification-status.read {
      background: #e5e7eb;
      color: #6b7280;
    }
  `]
})
export class NotificationsComponent implements OnInit {
  notifications = [
    {
      icon: 'fas fa-check-circle',
      color: '#10b981',
      title: 'Assignment Graded',
      message: 'Your assignment "React Hooks" has been graded.',
      time: '2 hours ago',
      isRead: false
    },
    {
      icon: 'fas fa-calendar',
      color: '#3b82f6',
      title: 'Upcoming Exam',
      message: 'Midterm exam in Database Management on August 20.',
      time: '1 day ago',
      isRead: false
    },
    {
      icon: 'fas fa-star',
      color: '#f59e0b',
      title: 'New Grade',
      message: 'You received an A in Advanced JavaScript.',
      time: '2 days ago',
      isRead: true
    },
    {
      icon: 'fas fa-info-circle',
      color: '#8b5cf6',
      title: 'Course Update',
      message: 'New module added to Web Development course.',
      time: '3 days ago',
      isRead: true
    }
  ];

  constructor() {}

  ngOnInit(): void {
    console.log('Notifications component loaded');
  }
}