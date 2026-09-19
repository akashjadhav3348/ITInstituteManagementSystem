// src/app/features/admin/students/student-profile/student-profile.component.ts
import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../student-list/student-list.component';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-student-profile',
  templateUrl: './student-profile.component.html',
  styleUrls: ['./student-profile.component.scss']
})
export class StudentProfileComponent implements OnInit {
  @ViewChild('profileContent') profileContent!: ElementRef;

  student!: Student;
  isLoading = true;
  today = new Date();
  currentYear = new Date().getFullYear();

  academicRecords = [
    { semester: 'Semester 1', course: 'Web Development', credits: 4, grade: 'A', score: 92, status: 'Completed' },
    { semester: 'Semester 1', course: 'Database Management', credits: 3, grade: 'B+', score: 85, status: 'Completed' },
    { semester: 'Semester 2', course: 'Data Science', credits: 4, grade: 'A-', score: 90, status: 'Completed' },
    { semester: 'Semester 2', course: 'Cloud Computing', credits: 3, grade: 'B', score: 78, status: 'In Progress' },
    { semester: 'Semester 3', course: 'Cybersecurity', credits: 4, grade: 'A+', score: 96, status: 'In Progress' },
    { semester: 'Semester 3', course: 'Mobile Development', credits: 3, grade: 'A', score: 88, status: 'Scheduled' }
  ];

  paymentHistory = [
    { date: '2024-01-15', amount: 500, method: 'Credit Card', status: 'Paid', receipt: 'RCP-001' },
    { date: '2024-02-15', amount: 500, method: 'Bank Transfer', status: 'Paid', receipt: 'RCP-002' },
    { date: '2024-03-15', amount: 500, method: 'Cash', status: 'Pending', receipt: 'RCP-003' },
    { date: '2024-04-15', amount: 500, method: 'Credit Card', status: 'Paid', receipt: 'RCP-004' }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const studentId = this.route.snapshot.paramMap.get('id');
    if (studentId) {
      this.loadStudent(studentId);
    }
  }

  loadStudent(id: string): void {
    this.isLoading = true;
    
    setTimeout(() => {
      this.student = this.generateStudentData(id);
      this.isLoading = false;
    }, 500);
  }

  generateStudentData(id: string): Student {
    const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emma', 'James', 'Lisa', 'Robert', 'Maria'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Martinez', 'Hernandez'];
    const courses = ['Web Development', 'Mobile Development', 'Data Science', 'Cloud Computing', 'Cybersecurity'];
    const batches = ['Batch A', 'Batch B', 'Batch C', 'Batch D'];
    const statuses: ('Active' | 'Inactive' | 'Suspended' | 'Graduated')[] = ['Active', 'Active', 'Active', 'Inactive', 'Suspended', 'Graduated'];
    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const genders = ['Male', 'Female', 'Other'];
    const nationalities = ['American', 'British', 'Canadian', 'Australian', 'Indian', 'German', 'French'];
    
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const course = courses[Math.floor(Math.random() * courses.length)];
    const batch = batches[Math.floor(Math.random() * batches.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const totalFees = Math.round((Math.random() * 5000 + 2000) / 100) * 100;
    const paidFees = Math.round((Math.random() * totalFees) / 100) * 100;
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');

    return {
      id: id,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      phone: `+1 ${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
      course,
      batch,
      enrollmentDate: `2024-${month}-${day}`,
      status,
      avatar: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=4F46E5&color=fff&size=80`,
      fees: {
        total: totalFees,
        paid: paidFees,
        due: totalFees - paidFees
      },
      attendance: Math.floor(Math.random() * 30 + 70),
      address: `${Math.floor(Math.random() * 999 + 1)} Main St`,
      city: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][Math.floor(Math.random() * 5)],
      state: ['NY', 'CA', 'IL', 'TX', 'AZ'][Math.floor(Math.random() * 5)],
      zipCode: String(Math.floor(Math.random() * 90000 + 10000)),
      guardianName: `${['Robert', 'Mary', 'James', 'Patricia', 'Michael', 'Jennifer'][Math.floor(Math.random() * 6)]} ${lastName}`,
      guardianPhone: `+1 ${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
      guardianEmail: `guardian.${lastName.toLowerCase()}@example.com`,
      bloodGroup: bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
      dateOfBirth: `${Math.floor(Math.random() * 30 + 1985)}-${month}-${day}`,
      gender: genders[Math.floor(Math.random() * genders.length)],
      nationality: nationalities[Math.floor(Math.random() * nationalities.length)]
    };
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'Active': '#43b581',
      'Inactive': '#faa61a',
      'Suspended': '#f04747',
      'Graduated': '#667eea'
    };
    return colors[status] || '#888';
  }

  getGradeColor(grade: string): string {
    const colors: Record<string, string> = {
      'A+': '#43b581',
      'A': '#43b581',
      'A-': '#43b581',
      'B+': '#faa61a',
      'B': '#faa61a',
      'B-': '#faa61a',
      'C+': '#f04747',
      'C': '#f04747'
    };
    return colors[grade] || '#888';
  }

  getTotalPaid(): number {
    return this.paymentHistory
      .filter(p => p.status === 'Paid')
      .reduce((sum, p) => sum + p.amount, 0);
  }

  getTotalDue(): number {
    return this.paymentHistory
      .filter(p => p.status === 'Pending')
      .reduce((sum, p) => sum + p.amount, 0);
  }

  goBack(): void {
    this.router.navigate(['/admin/students']);
  }

  editStudent(): void {
    this.router.navigate(['/admin/students', this.student.id, 'edit']);
  }

  sendMessage(): void {
    console.log('Send message to:', this.student);
  }

  // ==================== PRINT METHOD ====================
  printProfile(): void {
    const printContent = document.getElementById('profile-content-print');
    if (!printContent) {
      console.error('Print content not found');
      return;
    }

    const printWindow = window.open('', '_blank', 'width=1200,height=800');
    if (!printWindow) {
      alert('Please allow popups for printing');
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Student Profile - ${this.student.name}</title>
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: 'Segoe UI', Arial, sans-serif;
              background: white;
              padding: 40px;
              color: #1a1a2e;
            }
            .print-container {
              max-width: 1100px;
              margin: 0 auto;
            }
            
            /* Header */
            .print-header {
              text-align: center;
              padding: 30px 0 20px;
              border-bottom: 3px solid #667eea;
              margin-bottom: 30px;
            }
            .print-header h1 {
              font-size: 28px;
              color: #1a1a2e;
              margin-bottom: 6px;
            }
            .print-header h1 i {
              color: #667eea;
              margin-right: 10px;
            }
            .print-header p {
              color: #666;
              font-size: 14px;
            }
            
            /* Profile Header */
            .profile-header-print {
              display: flex;
              align-items: center;
              gap: 24px;
              padding: 20px 24px;
              background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
              border: 2px solid #e8ecf1;
              border-radius: 12px;
              margin-bottom: 24px;
            }
            .profile-avatar-print {
              width: 80px;
              height: 80px;
              border-radius: 50%;
              overflow: hidden;
              border: 3px solid #667eea;
              flex-shrink: 0;
            }
            .profile-avatar-print img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
            .profile-info-print h2 {
              font-size: 22px;
              margin-bottom: 4px;
            }
            .profile-info-print .student-id {
              color: #666;
              font-size: 14px;
              margin-bottom: 8px;
            }
            .status-badge-print {
              display: inline-block;
              padding: 4px 16px;
              border-radius: 20px;
              font-size: 13px;
              font-weight: 600;
              background: #43b58120;
              color: #43b581;
            }
            
            /* Section */
            .section-print {
              border: 1px solid #e8ecf1;
              border-radius: 10px;
              padding: 20px 24px;
              margin-bottom: 20px;
              break-inside: avoid;
            }
            .section-print h3 {
              font-size: 16px;
              color: #1a1a2e;
              margin-bottom: 16px;
              padding-bottom: 10px;
              border-bottom: 2px solid #f0f2f5;
            }
            .section-print h3 i {
              color: #667eea;
              margin-right: 8px;
            }
            
            /* Grid */
            .info-grid-print {
              display: grid;
              grid-template-columns: 1fr 1fr 1fr;
              gap: 12px 24px;
            }
            .info-item-print {
              display: flex;
              flex-direction: column;
            }
            .info-item-print label {
              font-size: 11px;
              color: #888;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              font-weight: 600;
            }
            .info-item-print span {
              font-size: 14px;
              color: #1a1a2e;
              font-weight: 500;
              margin-top: 2px;
            }
            
            /* Badges */
            .badge-print {
              display: inline-block;
              padding: 2px 12px;
              border-radius: 20px;
              font-size: 13px;
              font-weight: 500;
            }
            .badge-course { background: #667eea20; color: #667eea; }
            .badge-batch { background: #43b58120; color: #43b581; }
            
            /* Address */
            .address-display-print {
              display: flex;
              gap: 16px;
              padding: 12px 16px;
              background: #f8f9fa;
              border-radius: 8px;
            }
            .address-icon-print {
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background: #667eea20;
              color: #667eea;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 18px;
              flex-shrink: 0;
            }
            .address-details-print p {
              font-size: 14px;
              color: #1a1a2e;
              margin: 0;
            }
            .address-details-print p:first-child {
              font-weight: 500;
            }
            
            /* Summary Stats */
            .summary-grid-print {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 16px;
            }
            .summary-item-print .summary-label {
              font-size: 11px;
              color: #888;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .summary-item-print .summary-value {
              font-size: 14px;
              font-weight: 600;
              color: #1a1a2e;
              margin-top: 2px;
            }
            
            /* Attendance Bar */
            .attendance-bar-print {
              width: 120px;
              height: 6px;
              background: #e8ecf1;
              border-radius: 4px;
              overflow: hidden;
              margin-top: 4px;
            }
            .attendance-fill-print {
              height: 100%;
              border-radius: 4px;
            }
            
            /* Fee Progress */
            .fee-progress-print {
              width: 120px;
              height: 6px;
              background: #e8ecf1;
              border-radius: 4px;
              overflow: hidden;
              margin-top: 4px;
            }
            .fee-fill-print {
              height: 100%;
              border-radius: 4px;
            }
            .fee-detail-print {
              display: flex;
              gap: 16px;
              font-size: 13px;
              margin-top: 4px;
            }
            .fee-detail-print .paid { color: #43b581; }
            .fee-detail-print .due { color: #f04747; }
            
            /* Tables */
            .table-wrapper-print {
              overflow-x: auto;
            }
            .table-print {
              width: 100%;
              border-collapse: collapse;
              font-size: 13px;
            }
            .table-print thead th {
              padding: 10px 14px;
              text-align: left;
              background: #f8f9fa;
              font-weight: 600;
              color: #555;
              border-bottom: 2px solid #e8ecf1;
            }
            .table-print tbody td {
              padding: 10px 14px;
              border-bottom: 1px solid #f0f2f5;
            }
            .table-print tbody tr:last-child td {
              border-bottom: none;
            }
            .table-print tfoot td {
              padding: 10px 14px;
              background: #f8f9fa;
              border-top: 2px solid #e8ecf1;
              font-weight: 500;
            }
            
            /* Table Badges */
            .grade-badge-print {
              display: inline-block;
              padding: 2px 10px;
              border-radius: 4px;
              font-weight: 700;
              font-size: 13px;
            }
            .status-sm-print {
              display: inline-block;
              padding: 2px 12px;
              border-radius: 12px;
              font-size: 12px;
              font-weight: 500;
            }
            .method-badge-print {
              display: inline-block;
              padding: 2px 10px;
              border-radius: 12px;
              background: #e8ecf1;
              font-size: 12px;
            }
            .payment-status-print {
              display: inline-flex;
              align-items: center;
              gap: 4px;
              padding: 2px 12px;
              border-radius: 12px;
              font-size: 12px;
              font-weight: 500;
            }
            .payment-status-print .dot {
              width: 6px;
              height: 6px;
              border-radius: 50%;
              display: inline-block;
            }
            
            /* Score bar in table */
            .score-display-print {
              display: flex;
              align-items: center;
              gap: 8px;
            }
            .score-bar-print {
              width: 60px;
              height: 4px;
              background: #e8ecf1;
              border-radius: 2px;
              overflow: hidden;
            }
            .score-fill-print {
              height: 100%;
              border-radius: 2px;
            }
            
            /* Footer */
            .print-footer {
              text-align: center;
              padding: 20px;
              border-top: 2px solid #e8ecf1;
              margin-top: 24px;
              font-size: 12px;
              color: #888;
            }
            
            /* No Print */
            .no-print { display: none !important; }
            
            @media print {
              body { padding: 20px; }
              .section-print { break-inside: avoid; }
            }
          </style>
        </head>
        <body>
          <div class="print-container">
            <!-- Header -->
            <div class="print-header">
              <h1><i class="fas fa-graduation-cap"></i> ITIMS - Student Profile</h1>
              <p>Generated on: ${this.today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at ${this.today.toLocaleTimeString()}</p>
            </div>

            <!-- Profile Header -->
            <div class="profile-header-print">
              <div class="profile-avatar-print">
                <img src="${this.student.avatar}" alt="Avatar" />
              </div>
              <div class="profile-info-print">
                <h2>${this.student.name}</h2>
                <div class="student-id"><i class="fas fa-id-badge"></i> ID: ${this.student.id}</div>
                <span class="status-badge-print">${this.student.status}</span>
              </div>
            </div>

            <!-- Personal Information -->
            <div class="section-print">
              <h3><i class="fas fa-user"></i> Personal Information</h3>
              <div class="info-grid-print">
                <div class="info-item-print">
                  <label>Full Name</label>
                  <span>${this.student.name}</span>
                </div>
                <div class="info-item-print">
                  <label>Email</label>
                  <span>${this.student.email}</span>
                </div>
                <div class="info-item-print">
                  <label>Phone</label>
                  <span>${this.student.phone}</span>
                </div>
                <div class="info-item-print">
                  <label>Date of Birth</label>
                  <span>${new Date(this.student.dateOfBirth!).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div class="info-item-print">
                  <label>Gender</label>
                  <span>${this.student.gender}</span>
                </div>
                <div class="info-item-print">
                  <label>Nationality</label>
                  <span>${this.student.nationality}</span>
                </div>
                <div class="info-item-print">
                  <label>Blood Group</label>
                  <span>${this.student.bloodGroup}</span>
                </div>
                <div class="info-item-print">
                  <label>Student ID</label>
                  <span><strong>${this.student.id}</strong></span>
                </div>
                <div class="info-item-print">
                  <label>Enrollment Date</label>
                  <span>${new Date(this.student.enrollmentDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </div>

            <!-- Address & Guardian -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
              <div class="section-print" style="margin-bottom: 0;">
                <h3><i class="fas fa-map-marker-alt"></i> Address</h3>
                <div class="address-display-print">
                  <div class="address-icon-print"><i class="fas fa-home"></i></div>
                  <div class="address-details-print">
                    <p>${this.student.address}</p>
                    <p>${this.student.city}, ${this.student.state} ${this.student.zipCode}</p>
                  </div>
                </div>
              </div>
              <div class="section-print" style="margin-bottom: 0;">
                <h3><i class="fas fa-user-friends"></i> Guardian Information</h3>
                <div class="info-grid-print" style="grid-template-columns: 1fr 1fr;">
                  <div class="info-item-print">
                    <label>Guardian Name</label>
                    <span>${this.student.guardianName}</span>
                  </div>
                  <div class="info-item-print">
                    <label>Relationship</label>
                    <span>Parent</span>
                  </div>
                  <div class="info-item-print">
                    <label>Guardian Phone</label>
                    <span>${this.student.guardianPhone}</span>
                  </div>
                  <div class="info-item-print">
                    <label>Guardian Email</label>
                    <span>${this.student.guardianEmail}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Academic Summary -->
            <div class="section-print">
              <h3><i class="fas fa-graduation-cap"></i> Academic Summary</h3>
              <div class="summary-grid-print">
                <div class="summary-item-print">
                  <div class="summary-label">Course</div>
                  <div class="summary-value"><span class="badge-print badge-course">${this.student.course}</span></div>
                </div>
                <div class="summary-item-print">
                  <div class="summary-label">Batch</div>
                  <div class="summary-value"><span class="badge-print badge-batch">${this.student.batch}</span></div>
                </div>
                <div class="summary-item-print">
                  <div class="summary-label">Attendance</div>
                  <div class="summary-value">
                    <span>${this.student.attendance}%</span>
                    <div class="attendance-bar-print">
                      <div class="attendance-fill-print" style="width: ${this.student.attendance}%; background: ${this.student.attendance >= 80 ? '#43b581' : this.student.attendance >= 60 ? '#faa61a' : '#f04747'};"></div>
                    </div>
                  </div>
                </div>
                <div class="summary-item-print">
                  <div class="summary-label">Fees Status</div>
                  <div class="summary-value">
                    <div><strong>Total: ₹${this.student.fees.total}</strong></div>
                    <div class="fee-progress-print">
                      <div class="fee-fill-print" style="width: ${(this.student.fees.paid / this.student.fees.total * 100)}%; background: ${(this.student.fees.paid / this.student.fees.total * 100) >= 80 ? '#43b581' : (this.student.fees.paid / this.student.fees.total * 100) >= 50 ? '#faa61a' : '#f04747'};"></div>
                    </div>
                    <div class="fee-detail-print">
                      <span class="paid"><i class="fas fa-check-circle"></i> Paid: ₹${this.student.fees.paid}</span>
                      <span class="due"><i class="fas fa-exclamation-circle"></i> Due: ₹${this.student.fees.due}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Academic Records Table -->
            <div class="section-print">
              <h3><i class="fas fa-table"></i> Academic Records</h3>
              <div class="table-wrapper-print">
                <table class="table-print">
                  <thead>
                    <tr>
                      <th>Semester</th>
                      <th>Course</th>
                      <th>Credits</th>
                      <th>Grade</th>
                      <th>Score</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${this.academicRecords.map(record => `
                      <tr>
                        <td><span class="badge-print" style="background: #667eea20; color: #667eea; padding: 2px 10px; border-radius: 12px; font-size: 12px;">${record.semester}</span></td>
                        <td><strong>${record.course}</strong></td>
                        <td>${record.credits}</td>
                        <td><span class="grade-badge-print" style="background: ${this.getGradeColor(record.grade)}20; color: ${this.getGradeColor(record.grade)};">${record.grade}</span></td>
                        <td>
                          <div class="score-display-print">
                            <span>${record.score}%</span>
                            <div class="score-bar-print">
                              <div class="score-fill-print" style="width: ${record.score}%; background: ${record.score >= 80 ? '#43b581' : record.score >= 60 ? '#faa61a' : '#f04747'};"></div>
                            </div>
                          </div>
                        </td>
                        <td><span class="status-sm-print" style="background: ${record.status === 'Completed' ? '#43b58120' : record.status === 'In Progress' ? '#faa61a20' : '#667eea20'}; color: ${record.status === 'Completed' ? '#43b581' : record.status === 'In Progress' ? '#faa61a' : '#667eea'};">${record.status}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colspan="6"><i class="fas fa-info-circle"></i> Total Records: ${this.academicRecords.length} | GPA: 3.85 / 4.0</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <!-- Payment History Table -->
            <div class="section-print">
              <h3><i class="fas fa-credit-card"></i> Payment History</h3>
              <div class="table-wrapper-print">
                <table class="table-print">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Payment Method</th>
                      <th>Receipt</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${this.paymentHistory.map(payment => `
                      <tr>
                        <td>${new Date(payment.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                        <td><strong>₹${payment.amount}</strong></td>
                        <td><span class="method-badge-print">${payment.method}</span></td>
                        <td><i class="fas fa-receipt"></i> ${payment.receipt}</td>
                        <td><span class="payment-status-print" style="background: ${payment.status === 'Paid' ? '#43b58120' : '#faa61a20'}; color: ${payment.status === 'Paid' ? '#43b581' : '#faa61a'};"><span class="dot" style="background: ${payment.status === 'Paid' ? '#43b581' : '#faa61a'};"></span> ${payment.status}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colspan="5"><i class="fas fa-info-circle"></i> Total Paid: ₹${this.getTotalPaid()} | Total Due: ₹${this.getTotalDue()}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <!-- Footer -->
            <div class="print-footer">
              <p>This is a computer-generated document. No signature required.</p>
              <p>© ${this.currentYear} ITIMS - All Rights Reserved</p>
            </div>
          </div>
        </body>
      </html>
    `);

    printWindow.document.close();

    setTimeout(() => {
      printWindow.print();
    }, 500);
  }

  // ==================== PDF DOWNLOAD METHOD ====================
  async downloadPDF(): Promise<void> {
    const element = document.getElementById('profile-content-print');
    if (!element) {
      alert('Content not found');
      return;
    }

    try {
      // Show loading indicator
      const loadingEl = document.createElement('div');
      loadingEl.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        color: white;
        font-size: 18px;
        font-weight: 500;
        flex-direction: column;
        gap: 16px;
      `;
      loadingEl.innerHTML = `
        <div style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #667eea; border-radius: 50%; animation: spin 1s linear infinite;"></div>
        <span>Generating PDF...</span>
        <style>
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        </style>
      `;
      document.body.appendChild(loadingEl);

      const clone = element.cloneNode(true) as HTMLElement;
      clone.style.width = '1100px';
      clone.style.padding = '40px';
      clone.style.background = 'white';
      clone.style.margin = '0 auto';
      
      const tempContainer = document.createElement('div');
      tempContainer.style.cssText = `
        position: absolute;
        left: -9999px;
        top: 0;
        width: 1100px;
        background: white;
        padding: 20px;
      `;
      
      // Add print styles inline for PDF
      const styleElement = document.createElement('style');
      styleElement.textContent = `
        .no-print { display: none !important; }
        .section-print { border: 1px solid #e8ecf1; border-radius: 10px; padding: 20px 24px; margin-bottom: 20px; }
        .info-grid-print { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px 24px; }
        .info-item-print label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
        .info-item-print span { font-size: 14px; color: #1a1a2e; font-weight: 500; margin-top: 2px; }
        .table-print { width: 100%; border-collapse: collapse; font-size: 13px; }
        .table-print thead th { padding: 10px 14px; text-align: left; background: #f8f9fa; font-weight: 600; border-bottom: 2px solid #e8ecf1; }
        .table-print tbody td { padding: 10px 14px; border-bottom: 1px solid #f0f2f5; }
        .table-print tfoot td { padding: 10px 14px; background: #f8f9fa; border-top: 2px solid #e8ecf1; }
        .grade-badge-print { display: inline-block; padding: 2px 10px; border-radius: 4px; font-weight: 700; font-size: 13px; }
        .status-sm-print { display: inline-block; padding: 2px 12px; border-radius: 12px; font-size: 12px; font-weight: 500; }
        .method-badge-print { display: inline-block; padding: 2px 10px; border-radius: 12px; background: #e8ecf1; font-size: 12px; }
        .payment-status-print { display: inline-flex; align-items: center; gap: 4px; padding: 2px 12px; border-radius: 12px; font-size: 12px; font-weight: 500; }
        .payment-status-print .dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
        .badge-print { display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
        .fee-detail-print { display: flex; gap: 16px; font-size: 13px; margin-top: 4px; }
        .fee-detail-print .paid { color: #43b581; }
        .fee-detail-print .due { color: #f04747; }
        .attendance-bar-print { width: 120px; height: 6px; background: #e8ecf1; border-radius: 4px; overflow: hidden; margin-top: 4px; }
        .attendance-fill-print { height: 100%; border-radius: 4px; }
        .fee-progress-print { width: 120px; height: 6px; background: #e8ecf1; border-radius: 4px; overflow: hidden; margin-top: 4px; }
        .fee-fill-print { height: 100%; border-radius: 4px; }
        .score-display-print { display: flex; align-items: center; gap: 8px; }
        .score-bar-print { width: 60px; height: 4px; background: #e8ecf1; border-radius: 2px; overflow: hidden; }
        .score-fill-print { height: 100%; border-radius: 2px; }
        .address-display-print { display: flex; gap: 16px; padding: 12px 16px; background: #f8f9fa; border-radius: 8px; }
        .address-icon-print { width: 40px; height: 40px; border-radius: 50%; background: #667eea20; color: #667eea; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
        .summary-grid-print { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .summary-item-print .summary-label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 0.5px; }
        .summary-item-print .summary-value { font-size: 14px; font-weight: 600; color: #1a1a2e; margin-top: 2px; }
        .badge-course { background: #667eea20; color: #667eea; }
        .badge-batch { background: #43b58120; color: #43b581; }
        .status-badge-print { display: inline-block; padding: 4px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; background: #43b58120; color: #43b581; }
        .profile-header-print { display: flex; align-items: center; gap: 24px; padding: 20px 24px; background: #f8f9ff; border: 2px solid #e8ecf1; border-radius: 12px; margin-bottom: 24px; }
        .profile-avatar-print { width: 80px; height: 80px; border-radius: 50%; overflow: hidden; border: 3px solid #667eea; flex-shrink: 0; }
        .profile-avatar-print img { width: 100%; height: 100%; object-fit: cover; }
        .print-header { text-align: center; padding: 30px 0 20px; border-bottom: 3px solid #667eea; margin-bottom: 30px; }
        .print-header h1 { font-size: 28px; color: #1a1a2e; margin-bottom: 6px; }
        .print-header h1 i { color: #667eea; margin-right: 10px; }
        .print-footer { text-align: center; padding: 20px; border-top: 2px solid #e8ecf1; margin-top: 24px; font-size: 12px; color: #888; }
      `;
      tempContainer.appendChild(styleElement);
      tempContainer.appendChild(clone);
      document.body.appendChild(tempContainer);

      const canvas = await html2canvas(clone, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        width: 1100,
        height: clone.scrollHeight + 100,
        windowHeight: clone.scrollHeight + 100
      });

      document.body.removeChild(tempContainer);

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, 'JPEG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);

      document.body.removeChild(loadingEl);

      const fileName = `Student_Profile_${this.student.name.replace(/\s/g, '_')}.pdf`;
      pdf.save(fileName);

    } catch (error) {
      console.error('PDF generation error:', error);
      alert('Failed to generate PDF. Please try again.');
      const loadingEl = document.querySelector('div[style*="position: fixed"]');
      if (loadingEl) {
        document.body.removeChild(loadingEl);
      }
    }
  }
}