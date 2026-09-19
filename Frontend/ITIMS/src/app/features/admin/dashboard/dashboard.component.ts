import { Component, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  // ==================== STATISTICS CARDS ====================
  stats = [
    {
      title: 'Total Students',
      value: '1,284',
      growth: '+12.5%',
      icon: 'fa-users',
      color: '#667eea',
      bgColor: 'rgba(102, 126, 234, 0.1)',
      trend: 'up'
    },
    {
      title: 'Active Teachers',
      value: '48',
      growth: '+8.2%',
      icon: 'fa-chalkboard-teacher',
      color: '#43b581',
      bgColor: 'rgba(67, 181, 129, 0.1)',
      trend: 'up'
    },
    {
      title: 'Total Courses',
      value: '36',
      growth: '+5.4%',
      icon: 'fa-book',
      color: '#faa61a',
      bgColor: 'rgba(250, 166, 26, 0.1)',
      trend: 'up'
    },
    {
      title: 'Monthly Revenue',
      value: '$48,200',
      growth: '+18.7%',
      icon: 'fa-dollar-sign',
      color: '#f04747',
      bgColor: 'rgba(240, 71, 71, 0.1)',
      trend: 'up'
    }
  ];

  // ==================== ENROLLMENT CHART ====================
  public enrollmentChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [65, 78, 90, 82, 110, 95, 130, 120, 145, 160, 150, 180],
        label: 'Enrollments',
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        borderColor: '#667eea',
        borderWidth: 2,
        pointBackgroundColor: '#667eea',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
        tension: 0.4,
        fill: true
      }
    ],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  public enrollmentChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        cornerRadius: 8,
        padding: 12
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: 'rgba(0,0,0,0.05)'
          // ❌ REMOVED: drawBorder: false (not supported in Chart.js v4)
        },
        ticks: {
          font: {
            size: 11
          },
          color: '#999'
        },
        border: {
          display: false  // ✅ NEW: Use border property instead
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 11
          },
          color: '#999'
        },
        border: {
          display: false  // ✅ NEW: Use border property instead
        }
      }
    }
  };

  // ==================== REVENUE CHART ====================
  public revenueChartData: ChartConfiguration['data'] = {
    datasets: [
      {
        data: [12000, 15000, 18000, 22000, 28000, 35000, 42000, 48200],
        label: 'Revenue',
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)',
          'rgba(67, 181, 129, 0.8)',
          'rgba(250, 166, 26, 0.8)',
          'rgba(240, 71, 71, 0.8)',
          'rgba(102, 126, 234, 0.8)',
          'rgba(67, 181, 129, 0.8)',
          'rgba(250, 166, 26, 0.8)',
          'rgba(240, 71, 71, 0.8)'
        ],
        borderColor: [
          '#667eea',
          '#43b581',
          '#faa61a',
          '#f04747',
          '#667eea',
          '#43b581',
          '#faa61a',
          '#f04747'
        ],
        borderWidth: 2,
        borderRadius: 6,
        barPercentage: 0.6
      }
    ],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
  };

  public revenueChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        cornerRadius: 8,
        padding: 12,
        callbacks: {
          label: function(context: any) {
            return '$' + context.parsed.y.toLocaleString();
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: 'rgba(0,0,0,0.05)'
          // ❌ REMOVED: drawBorder: false
        },
        ticks: {
          font: {
            size: 11
          },
          color: '#999',
          callback: function(value: any) {
            return '$' + value.toLocaleString();
          }
        },
        border: {
          display: false  // ✅ NEW: Use border property instead
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 11
          },
          color: '#999'
        },
        border: {
          display: false  // ✅ NEW: Use border property instead
        }
      }
    }
  };

  // ==================== RECENT ACTIVITIES ====================
  recentActivities = [
    {
      user: 'John Doe',
      action: 'Enrolled in Full Stack Course',
      time: '2 minutes ago',
      avatar: 'JD',
      color: '#667eea'
    },
    {
      user: 'Jane Smith',
      action: 'Submitted assignment - Module 5',
      time: '15 minutes ago',
      avatar: 'JS',
      color: '#43b581'
    },
    {
      user: 'Robert Johnson',
      action: 'Payment received - $1,200',
      time: '1 hour ago',
      avatar: 'RJ',
      color: '#faa61a'
    },
    {
      user: 'Maria Garcia',
      action: 'New teacher registered',
      time: '3 hours ago',
      avatar: 'MG',
      color: '#f04747'
    },
    {
      user: 'David Lee',
      action: 'Completed Python course',
      time: '5 hours ago',
      avatar: 'DL',
      color: '#667eea'
    }
  ];

  // ==================== UPCOMING EVENTS ====================
  upcomingEvents = [
    {
      title: 'Board Meeting',
      date: 'Today, 3:00 PM',
      type: 'Meeting',
      typeColor: '#667eea'
    },
    {
      title: 'New Batch - Full Stack',
      date: 'Tomorrow, 10:00 AM',
      type: 'Batch',
      typeColor: '#43b581'
    },
    {
      title: 'Annual Day Celebration',
      date: 'Dec 25, 2024',
      type: 'Event',
      typeColor: '#faa61a'
    }
  ];

  // ==================== TOP COURSES ====================
  topCourses = [
    {
      name: 'Full Stack Software Engineering',
      students: 45,
      revenue: '$54,000',
      progress: 92,
      color: '#667eea'
    },
    {
      name: 'Data Science & AI',
      students: 38,
      revenue: '$45,600',
      progress: 78,
      color: '#43b581'
    },
    {
      name: 'Cloud Computing',
      students: 32,
      revenue: '$38,400',
      progress: 65,
      color: '#faa61a'
    },
    {
      name: 'Cybersecurity',
      students: 28,
      revenue: '$33,600',
      progress: 50,
      color: '#f04747'
    }
  ];

  // ==================== RECENT REGISTRATIONS ====================
  recentRegistrations = [
    {
      name: 'Alice Brown',
      course: 'Full Stack Software Engineering',
      date: '2024-12-20',
      status: 'Active',
      statusColor: '#43b581'
    },
    {
      name: 'Bob Wilson',
      course: 'Data Science & AI',
      date: '2024-12-19',
      status: 'Active',
      statusColor: '#43b581'
    },
    {
      name: 'Carol Davis',
      course: 'Cloud Computing',
      date: '2024-12-18',
      status: 'Pending',
      statusColor: '#faa61a'
    },
    {
      name: 'Eve Martinez',
      course: 'Cybersecurity',
      date: '2024-12-17',
      status: 'Active',
      statusColor: '#43b581'
    },
    {
      name: 'Frank Wilson',
      course: 'Full Stack Software Engineering',
      date: '2024-12-16',
      status: 'Inactive',
      statusColor: '#f04747'
    }
  ];

  // ==================== QUICK STATS ====================
  quickStats = {
    totalRevenue: 48200,
    totalStudents: 1284,
    averageAttendance: 89.2,
    completionRate: 76.8
  };

  public lineChartType: any = 'line';
  public barChartType: any = 'bar';

  constructor() { }

  ngOnInit(): void { }

  getStatusColor(status: string): string {
    const statusMap: { [key: string]: string } = {
      'Active': '#43b581',
      'Pending': '#faa61a',
      'Inactive': '#f04747',
      'Completed': '#667eea'
    };
    return statusMap[status] || '#999';
  }
}