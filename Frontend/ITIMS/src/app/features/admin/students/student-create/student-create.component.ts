// src/app/features/admin/students/student-create/student-create.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-create',
  templateUrl: './student-create.component.html',
  styleUrls: ['./student-create.component.scss']
})
export class StudentCreateComponent implements OnInit {
  studentForm!: FormGroup;
  isLoading = false;
  submitted = false;

  // Dropdown options
  courses = ['Web Development', 'Mobile Development', 'Data Science', 'Cloud Computing', 'Cybersecurity'];
  batches = ['Batch A', 'Batch B', 'Batch C', 'Batch D'];
  genders = ['Male', 'Female', 'Other'];
  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  nationalities = ['American', 'British', 'Canadian', 'Australian', 'Indian', 'German', 'French'];
  statuses = ['Active', 'Inactive', 'Suspended', 'Graduated'];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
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
      console.log('Student Data:', this.studentForm.value);
      this.isLoading = false;
      this.router.navigate(['/admin/students']);
    }, 1500);
  }

  onCancel(): void {
    this.router.navigate(['/admin/students']);
  }

  resetForm(): void {
    this.studentForm.reset({
      status: 'Active',
      guardianRelationship: 'Parent',
      paidFees: 0
    });
    this.submitted = false;
  }
}