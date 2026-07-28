// src/app/features/auth/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { Location } from '@angular/common'; // Add this import

import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  isLoading = false;
  showPassword = false;
  returnUrl = '/';

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly notificationService: NotificationService,
    private readonly location: Location // Add this
  ) {}

  ngOnInit(): void {
    this.createForm();

    // Get return URL from query params
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';

    // Check if already logged in
    if (this.authService.isLoggedIn()) {
      console.log('Already logged in, redirecting...');
      this.redirectBasedOnRole();
    }
  }

  private createForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    const { email, password, rememberMe } = this.loginForm.value;

    this.authService
      .login({
        email,
        password,
        rememberMe
      })
      .pipe(
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (response) => {
          console.log('Login successful, response:', response);
          this.notificationService.success('Login successful.');
          
          // Wait a moment for state to update
          setTimeout(() => {
            this.redirectBasedOnRole();
          }, 100);
        },
        error: (err: any) => {
          console.error('Login error:', err);
          this.notificationService.error(
            err?.message || 'Login failed. Please try again.'
          );
        }
      });
  }

  private redirectBasedOnRole(): void {
    const user = this.authService.getCurrentUser();
    console.log('=== REDIRECT DEBUG START ===');
    console.log('Current User:', user);

    if (!user) {
      this.notificationService.error('User information not found. Please login again.');
      this.router.navigate(['/login']);
      return;
    }

    // Get roles - try multiple sources
    let roles = user.roles || [];
    console.log('User Roles from user.roles:', roles);
    
    // If roles is empty, try to get from other fields
    if (roles.length === 0) {
      if (user.role) {
        roles = [user.role];
        console.log('Found role from "role" field:', roles);
      } else if (user.userRole) {
        roles = [user.userRole];
        console.log('Found role from "userRole" field:', roles);
      } else if (user.type) {
        roles = [user.type];
        console.log('Found role from "type" field:', roles);
      }
    }
    
    // Also check if roles is a string instead of array
    if (typeof roles === 'string') {
      roles = [roles];
      console.log('Converted string role to array:', roles);
    }
    
    // Ensure roles is an array
    if (!Array.isArray(roles)) {
      roles = [];
      console.log('Roles was not an array, reset to empty array');
    }

    console.log('Final Roles Array:', roles);
    console.log('Available routes: /admin/dashboard, /teacher/dashboard, /student/dashboard');

    // Determine redirect path based on role (case insensitive)
    let redirectPath = '/';
    
    // Convert roles to lowercase for comparison
    const rolesLower = roles.map(r => r.toLowerCase());
    console.log('Roles (lowercase):', rolesLower);
    
    if (rolesLower.some(r => r === 'superadmin' || r === 'admin')) {
      redirectPath = '/admin/dashboard';
      console.log('Matched Admin role');
    } else if (rolesLower.some(r => r === 'teacher')) {
      redirectPath = '/teacher/dashboard';
      console.log('Matched Teacher role');
    } else if (rolesLower.some(r => r === 'student')) {
      redirectPath = '/student/dashboard';
      console.log('Matched Student role');
    } else {
      // If no specific role, try to use returnUrl or default to admin
      console.log('No matching role found');
      if (this.returnUrl !== '/') {
        redirectPath = this.returnUrl;
        console.log('Using returnUrl:', redirectPath);
      } else {
        // Default to admin dashboard for testing
        redirectPath = '/admin/dashboard';
        console.log('Using default admin dashboard');
      }
    }

    console.log('Final Redirect Path:', redirectPath);

    // Method 1: Try router.navigateByUrl
    this.router.navigateByUrl(redirectPath, { replaceUrl: true })
      .then(success => {
        if (success) {
          console.log('✓ Navigation successful to:', redirectPath);
          console.log('Current URL after navigation:', this.router.url);
          
          // Check if URL actually changed
          if (this.router.url === '/login') {
            console.log('⚠️ URL still shows /login - trying alternative methods');
            this.forceRedirect(redirectPath);
          }
        } else {
          console.error('✗ Navigation failed to:', redirectPath);
          this.forceRedirect(redirectPath);
        }
      })
      .catch(err => {
        console.error('✗ Navigation error:', err);
        this.forceRedirect(redirectPath);
      });
      
    console.log('=== REDIRECT DEBUG END ===');
  }

  // Add this new method for force redirect
  private forceRedirect(path: string): void {
    console.log('🔄 Attempting force redirect to:', path);
    
    // Method 2: Use window.location
    console.log('Method 2: Using window.location.href');
    window.location.href = path;
    
    // If window.location doesn't work, try this as fallback
    setTimeout(() => {
      if (window.location.pathname === '/login') {
        console.log('Method 3: Using window.location.replace');
        window.location.replace(path);
      }
    }, 500);
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}