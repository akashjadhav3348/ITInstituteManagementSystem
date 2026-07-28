// src/app/features/admin/students/student-edit/student-edit.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Student } from '../student-list/student-list.component';

@Component({
  selector: 'app-student-edit',
  templateUrl: './student-edit.component.html',
  styleUrls: ['./student-edit.component.scss']
})
export class StudentEditComponent implements OnInit {
  studentForm!: FormGroup;
  isLoading = false;
  isPageLoading = true; // Add this property
  submitted = false;
  studentId!: string;
  student!: Student;

  // Dropdown options
  courses = ['Web Development', 'Mobile Development', 'Data Science', 'Cloud Computing', 'Cybersecurity'];
  batches = ['Batch A', 'Batch B', 'Batch C', 'Batch D'];
  genders = ['Male', 'Female', 'Other'];
  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  nationalities = ['American', 'British', 'Canadian', 'Australian', 'Indian', 'German', 'French'];
  statuses = ['Active', 'Inactive', 'Suspended', 'Graduated'];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.studentId = this.route.snapshot.paramMap.get('id') || '';
    this.initForm();
    this.loadStudentData();
  }

  initForm(): void {
    this.studentForm = this.fb.group({
      // Personal Information
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{10,15}$/)]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      nationality: ['', Validators.required],
      bloodGroup: [''],

      // Address
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      zipCode: ['', [Validators.required, Validators.pattern(/^[0-9]{5,6}$/)]],

      // Guardian Information
      guardianName: ['', Validators.required],
      guardianPhone: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{10,15}$/)]],
      guardianEmail: ['', [Validators.required, Validators.email]],
      guardianRelationship: ['Parent'],

      // Academic Information
      course: ['', Validators.required],
      batch: ['', Validators.required],
      enrollmentDate: ['', Validators.required],
      status: ['Active', Validators.required],

      // Fees
      totalFees: ['', [Validators.required, Validators.min(0)]],
      paidFees: ['', [Validators.required, Validators.min(0)]]
    });
  }

  loadStudentData(): void {
    this.isPageLoading = true;
    
    // Simulate API call - Replace with actual API call
    setTimeout(() => {
      this.student = this.generateMockStudent(this.studentId);
      this.patchFormData(this.student);
      this.isPageLoading = false;
    }, 800);
  }

  generateMockStudent(id: string): Student {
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

  patchFormData(student: Student): void {
    this.studentForm.patchValue({
      firstName: student.name.split(' ')[0],
      lastName: student.name.split(' ').slice(1).join(' '),
      email: student.email,
      phone: student.phone,
      dateOfBirth: student.dateOfBirth,
      gender: student.gender,
      nationality: student.nationality,
      bloodGroup: student.bloodGroup,
      address: student.address,
      city: student.city,
      state: student.state,
      zipCode: student.zipCode,
      guardianName: student.guardianName,
      guardianPhone: student.guardianPhone,
      guardianEmail: student.guardianEmail,
      guardianRelationship: 'Parent',
      course: student.course,
      batch: student.batch,
      enrollmentDate: student.enrollmentDate,
      status: student.status,
      totalFees: student.fees.total,
      paidFees: student.fees.paid
    });
  }

  // Convenience getter for easy access to form fields
  get f() {
    return this.studentForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.studentForm.invalid) {
      // Scroll to first error
      const firstInvalid = document.querySelector('.form-control.ng-invalid');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    this.isLoading = true;

    // Simulate API call
    setTimeout(() => {
      console.log('Updated Student Data:', this.studentForm.value);
      this.isLoading = false;
      this.router.navigate(['/admin/students']);
    }, 1500);
  }

  onCancel(): void {
    this.router.navigate(['/admin/students']);
  }
}