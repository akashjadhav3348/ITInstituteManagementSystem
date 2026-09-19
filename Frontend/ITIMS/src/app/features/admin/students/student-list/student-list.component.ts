// src/app/features/admin/students/student-list/student-list.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NzModalService } from 'ng-zorro-antd/modal';

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  batch: string;
  enrollmentDate: string;
  status: 'Active' | 'Inactive' | 'Suspended' | 'Graduated';
  avatar?: string;
  fees: {
    total: number;
    paid: number;
    due: number;
  };
  attendance: number;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  guardianName?: string;
  guardianPhone?: string;
  guardianEmail?: string;
  bloodGroup?: string;
  dateOfBirth?: string;
  gender?: string;
  nationality?: string;
}

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
  // Search Form
  searchForm!: FormGroup;
  
  // Data
  students: Student[] = [];
  filteredStudents: Student[] = [];
  loading = false;
  
  // Pagination
  pageSize = 10;
  pageIndex = 1;
  totalItems = 0;
  pageSizeOptions: number[] = [10, 20, 50, 100];
  
  // Selected student for actions
  selectedStudent: Student | null = null;
  showDeleteModal = false;
  
  // Filters
  statusOptions = ['All', 'Active', 'Inactive', 'Suspended', 'Graduated'];
  selectedStatus = 'All';
  
  // Bulk Actions
  selectedStudents: string[] = [];
  selectAll = false;

  // Computed properties for stats
  get totalStudents(): number {
    return this.students.length;
  }

  get activeStudents(): number {
    return this.students.filter(s => s.status === 'Active').length;
  }

  get graduatedStudents(): number {
    return this.students.filter(s => s.status === 'Graduated').length;
  }

  get suspendedStudents(): number {
    return this.students.filter(s => s.status === 'Suspended').length;
  }

  // Pagination computed properties
  get totalPages(): number {
    return Math.ceil(this.totalItems / this.pageSize);
  }

  constructor(
    private fb: FormBuilder,
    private modal: NzModalService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadStudents();
  }

  initForm(): void {
    this.searchForm = this.fb.group({
      search: [''],
      status: ['All'],
      course: [''],
      batch: ['']
    });
  }
  

  loadStudents(): void {
    this.loading = true;
    
    // Simulate API call
    setTimeout(() => {
      this.students = this.generateMockData();
      this.filteredStudents = [...this.students];
      this.totalItems = this.students.length;
      this.loading = false;
    }, 500);
  }

  generateMockData(): Student[] {
    const courses = ['Web Development', 'Mobile Development', 'Data Science', 'Cloud Computing', 'Cybersecurity'];
    const batches = ['Batch A', 'Batch B', 'Batch C', 'Batch D'];
    const statuses: ('Active' | 'Inactive' | 'Suspended' | 'Graduated')[] = ['Active', 'Active', 'Active', 'Inactive', 'Suspended', 'Graduated'];
    const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emma', 'James', 'Lisa', 'Robert', 'Maria'];
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Martinez', 'Hernandez'];
    const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const genders = ['Male', 'Female', 'Other'];
    const nationalities = ['American', 'British', 'Canadian', 'Australian', 'Indian', 'German', 'French'];

    const students: Student[] = [];
    
    for (let i = 1; i <= 50; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const course = courses[Math.floor(Math.random() * courses.length)];
      const batch = batches[Math.floor(Math.random() * batches.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const totalFees = Math.round((Math.random() * 5000 + 2000) / 100) * 100;
      const paidFees = Math.round((Math.random() * totalFees) / 100) * 100;
      const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
      const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
      
      students.push({
        id: `STU${String(i).padStart(4, '0')}`,
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
        phone: `+1 ${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
        course,
        batch,
        enrollmentDate: `2024-${month}-${day}`,
        status,
        avatar: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=4F46E5&color=fff&size=40`,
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
      });
    }
    
    return students;
  }

  // Search and Filter
  onSearch(): void {
    const searchValue = this.searchForm.get('search')?.value?.toLowerCase() || '';
    const statusValue = this.searchForm.get('status')?.value || 'All';
    const courseValue = this.searchForm.get('course')?.value?.toLowerCase() || '';
    const batchValue = this.searchForm.get('batch')?.value?.toLowerCase() || '';

    this.filteredStudents = this.students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchValue) ||
                           student.email.toLowerCase().includes(searchValue) ||
                           student.id.toLowerCase().includes(searchValue);
      const matchesStatus = statusValue === 'All' || student.status === statusValue;
      const matchesCourse = !courseValue || student.course.toLowerCase().includes(courseValue);
      const matchesBatch = !batchValue || student.batch.toLowerCase().includes(batchValue);
      
      return matchesSearch && matchesStatus && matchesCourse && matchesBatch;
    });

    this.totalItems = this.filteredStudents.length;
    this.pageIndex = 1;
  }

  resetFilters(): void {
    this.searchForm.reset({
      search: '',
      status: 'All',
      course: '',
      batch: ''
    });
    this.selectedStatus = 'All';
    this.filteredStudents = [...this.students];
    this.totalItems = this.students.length;
    this.pageIndex = 1;
  }

  // ==================== PAGINATION METHODS ====================
  
  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.pageIndex = page;
    }
  }

  onPageSizeChange(event: any): void {
    this.pageSize = parseInt(event.target.value);
    this.pageIndex = 1;
  }

  goToFirstPage(): void {
    this.onPageChange(1);
  }

  goToPreviousPage(): void {
    if (this.pageIndex > 1) {
      this.onPageChange(this.pageIndex - 1);
    }
  }

  goToNextPage(): void {
    if (this.pageIndex < this.totalPages) {
      this.onPageChange(this.pageIndex + 1);
    }
  }

  goToLastPage(): void {
    this.onPageChange(this.totalPages);
  }

  getVisiblePages(): (number | string)[] {
    const totalPages = this.totalPages;
    const currentPage = this.pageIndex;
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  }

  // ==================== SELECTION METHODS ====================
  
  toggleSelectAll(): void {
    this.selectAll = !this.selectAll;
    this.selectedStudents = this.selectAll 
      ? this.getCurrentPageStudents().map(s => s.id)
      : [];
  }

  toggleSelect(studentId: string): void {
    const index = this.selectedStudents.indexOf(studentId);
    if (index > -1) {
      this.selectedStudents.splice(index, 1);
    } else {
      this.selectedStudents.push(studentId);
    }
    this.selectAll = this.selectedStudents.length === this.getCurrentPageStudents().length;
  }

  getCurrentPageStudents(): Student[] {
    const start = (this.pageIndex - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredStudents.slice(start, end);
  }

  // ==================== UTILITY METHODS ====================
  
  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      'Active': '#43b581',
      'Inactive': '#faa61a',
      'Suspended': '#f04747',
      'Graduated': '#667eea'
    };
    return colors[status] || '#888';
  }

  getFeePercentage(student: Student): number {
    return (student.fees.paid / student.fees.total * 100);
  }

  getFeeProgressColor(student: Student): string {
    const percentage = this.getFeePercentage(student);
    if (percentage >= 80) return '#43b581';
    if (percentage >= 50) return '#faa61a';
    return '#f04747';
  }

  getAttendanceColor(attendance: number): string {
    if (attendance >= 80) return '#43b581';
    if (attendance >= 60) return '#faa61a';
    return '#f04747';
  }

  // ==================== ACTION METHODS ====================
  
  // View Student - Navigate to Profile Page
  viewStudent(student: Student): void {
    this.router.navigate(['/admin/students', student.id]);
  }
editStudent(student: Student): void {
  this.router.navigate(['/admin/students', student.id, 'edit']);
}

  deleteStudent(student: Student): void {
    this.selectedStudent = student;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.selectedStudent) {
      this.students = this.students.filter(s => s.id !== this.selectedStudent!.id);
      this.filteredStudents = this.filteredStudents.filter(s => s.id !== this.selectedStudent!.id);
      this.totalItems = this.filteredStudents.length;
      this.showDeleteModal = false;
      this.selectedStudent = null;
    }
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.selectedStudent = null;
  }

  bulkAction(action: string): void {
    if (this.selectedStudents.length === 0) {
      alert('Please select at least one student.');
      return;
    }
    console.log(`Bulk action ${action} on students:`, this.selectedStudents);
    this.selectedStudents = [];
    this.selectAll = false;
  }

  exportStudents(): void {
    console.log('Exporting students...');
  }
}