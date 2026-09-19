// src/app/features/student/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  user: any = null;

  // Statistics Cards
  stats = [
    {
      icon: 'fa-book-open',
      title: 'Enrolled Courses',
      value: 5,
      growth: '2 new this month',
      color: '#667eea',
      bgColor: 'rgba(102, 126, 234, 0.12)'
    },
    {
      icon: 'fa-star',
      title: 'Average Grade',
      value: '85%',
      growth: '5% increase',
      color: '#43b581',
      bgColor: 'rgba(67, 181, 129, 0.12)'
    },
    {
      icon: 'fa-calendar-check',
      title: 'Attendance',
      value: '92%',
      growth: '3% from last month',
      color: '#faa61a',
      bgColor: 'rgba(250, 166, 26, 0.12)'
    },
    {
      icon: 'fa-clock',
      title: 'Study Hours',
      value: '48h',
      growth: '12h this week',
      color: '#f04747',
      bgColor: 'rgba(240, 71, 71, 0.12)'
    }
  ];

  // Quick Stats
  quickStats = {
    totalCourses: 5,
    completedCourses: 3,
    averageAttendance: 92,
    upcomingDeadlines: 4
  };

  // Recent Activities
  recentActivities = [
    {
      avatar: 'A',
      color: '#667eea',
      user: 'You',
      action: 'Completed Module 3 - Advanced JavaScript',
      time: '2 hours ago'
    },
    {
      avatar: 'P',
      color: '#43b581',
      user: 'Prof. Smith',
      action: 'Graded your assignment on React Hooks',
      time: '1 day ago'
    },
    {
      avatar: 'W',
      color: '#faa61a',
      user: 'Workshop',
      action: 'Web Development Workshop registration opens',
      time: '2 days ago'
    },
    {
      avatar: 'S',
      color: '#667eea',
      user: 'System',
      action: 'New course materials uploaded for Database Management',
      time: '3 days ago'
    }
  ];

  // Upcoming Deadlines
  upcomingDeadlines = [
    {
      title: 'Final Project Submission',
      date: 'August 15, 2026',
      type: 'Assignment',
      typeColor: '#f04747',
      daysLeft: 18
    },
    {
      title: 'Midterm Examination',
      date: 'August 20, 2026',
      type: 'Exam',
      typeColor: '#faa61a',
      daysLeft: 23
    },
    {
      title: 'Quiz 3 - Advanced JavaScript',
      date: 'July 30, 2026',
      type: 'Quiz',
      typeColor: '#667eea',
      daysLeft: 2
    }
  ];

  // Current Courses
  currentCourses = [
    {
      name: 'Advanced JavaScript',
      code: 'CS301',
      progress: 75,
      color: '#667eea',
      students: 45,
      instructor: 'Prof. Johnson'
    },
    {
      name: 'Database Management',
      code: 'CS401',
      progress: 60,
      color: '#43b581',
      students: 38,
      instructor: 'Dr. Smith'
    },
    {
      name: 'Web Development',
      code: 'CS201',
      progress: 90,
      color: '#faa61a',
      students: 52,
      instructor: 'Prof. Davis'
    }
  ];

  // Recent Grades
  recentGrades = [
    {
      course: 'Advanced JavaScript',
      assignment: 'React Hooks Assignment',
      score: 92,
      grade: 'A',
      date: '2026-07-25',
      status: 'Excellent',
      statusColor: '#43b581'
    },
    {
      course: 'Database Management',
      assignment: 'SQL Project',
      score: 78,
      grade: 'B+',
      date: '2026-07-20',
      status: 'Good',
      statusColor: '#faa61a'
    },
    {
      course: 'Web Development',
      assignment: 'HTML/CSS Project',
      score: 95,
      grade: 'A',
      date: '2026-07-15',
      status: 'Excellent',
      statusColor: '#43b581'
    }
  ];

  // Upcoming Events
  upcomingEvents = [
    {
      title: 'Web Development Workshop',
      date: 'August 5, 2026',
      type: 'Workshop',
      typeColor: '#667eea'
    },
    {
      title: 'Career Fair 2026',
      date: 'August 10, 2026',
      type: 'Event',
      typeColor: '#43b581'
    },
    {
      title: 'Student-Teacher Meeting',
      date: 'August 12, 2026',
      type: 'Meeting',
      typeColor: '#faa61a'
    }
  ];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    console.log('Student Dashboard loaded');
  }
}