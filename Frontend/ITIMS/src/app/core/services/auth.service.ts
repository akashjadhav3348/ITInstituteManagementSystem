// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '@environments/environment';
import { TokenService } from './token.service';
import { StorageService } from './storage.service';

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
  acceptTerms: boolean;
}

export interface AuthResponse {
  statusCode: number;
  message: string;
  data: {
    accessToken: string;
    tokenType: string;
    expiresIn: number;
    user: {
      user: any;
      id: string;
      email: string;
      firstName?: string;
      lastName?: string;
      roles: string[];
      isEmailVerified?: boolean;
    };
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private storageService: StorageService,
    private router: Router
  ) {
    this.loadStoredUser();
  }

  register(registerData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/register`, registerData)
      .pipe(
        tap(response => {
          console.log('Registration Response:', response);
          // Auto-login after registration if needed
          if (response.data?.accessToken) {
            this.handleAuthResponse(response);
          }
        }),
        catchError(this.handleError)
      );
  }

  login(loginData: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/login`, loginData)
      .pipe(
        tap(response => {
          console.log('Login Response:', response);
          if (response.data?.accessToken) {
            this.handleAuthResponse(response);
          }
        }),
        catchError(this.handleError)
      );
  }

  // src/app/core/services/auth.service.ts
private handleAuthResponse(response: AuthResponse): void {
  const { accessToken, user } = response.data;
  
  if (!accessToken) {
    console.warn('No access token in response');
    return;
  }
  
  // Store token
  this.tokenService.setToken(accessToken);
  
  // Get roles - try multiple sources
  let roles = Array.isArray(user.roles) ? user.roles : [];
  
  // If roles is empty, try to get from other fields
  if (roles.length === 0) {
    // Check for 'role' field (singular)
    if ((user as any).role) {
      roles = [(user as any).role];
      console.log('Found role from "role" field:', roles);
    }
    // Check for 'userRole' field
    else if ((user as any).userRole) {
      roles = [(user as any).userRole];
      console.log('Found role from "userRole" field:', roles);
    }
    // Check for 'type' field
    else if ((user as any).type) {
      roles = [(user as any).type];
      console.log('Found role from "type" field:', roles);
    }
    // If still no roles, check if it's in the user object nested
    else if (user.user && (user.user as any).roles) {
      roles = (user.user as any).roles;
      console.log('Found roles from nested user object:', roles);
    }
  }
  
  // If still no roles, assign default based on your application
  if (roles.length === 0) {
    console.warn('No roles found in response, setting default role');
    // For testing, assign 'Student' as default
    // You can change this based on your application logic
    roles = ['Student'];
  }
  
  // Store user data
  const userData = {
    id: user.id || 'temp-id',
    email: user.email,
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    roles: roles,
    isEmailVerified: user.isEmailVerified || false
  };
  
  console.log('Storing User Data:', userData);
  
  this.storageService.setItem('currentUser', JSON.stringify(userData));
  this.currentUserSubject.next(userData);
}

  private loadStoredUser(): void {
    const user = this.storageService.getItem('currentUser');
    if (user) {
      try {
        const userData = JSON.parse(user);
        // Ensure roles is an array
        if (userData && !Array.isArray(userData.roles)) {
          userData.roles = [];
        }
        this.currentUserSubject.next(userData);
        console.log('Loaded User from storage:', userData);
      } catch (e) {
        console.error('Error loading user:', e);
        this.storageService.removeItem('currentUser');
      }
    }
  }

  logout(): void {
    this.tokenService.removeToken();
    this.storageService.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  refreshToken(): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/Auth/refresh-token`, {})
      .pipe(
        tap(response => {
          if (response.data?.accessToken) {
            this.tokenService.setToken(response.data.accessToken);
          }
        }),
        catchError(this.handleError)
      );
  }

  isLoggedIn(): boolean {
    const token = this.tokenService.getToken();
    const user = this.getCurrentUser();
    const isLoggedIn = !!token && !!user;
    console.log('isLoggedIn:', isLoggedIn, 'Token:', !!token, 'User:', !!user);
    return isLoggedIn;
  }

  getCurrentUser(): any {
    const user = this.currentUserSubject.value;
    if (user && !Array.isArray(user.roles)) {
      user.roles = [];
    }
    return user;
  }

  getUserRoles(): string[] {
    const user = this.getCurrentUser();
    const roles = user?.roles || [];
    console.log('getUserRoles:', roles);
    return roles;
  }

  hasRole(role: string): boolean {
    const roles = this.getUserRoles();
    return roles.includes(role);
  }

  hasAnyRole(roles: string[]): boolean {
    return roles.some(role => this.hasRole(role));
  }

  private handleError(error: any): Observable<never> {
    let errorMessage = 'An error occurred';
    if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.status === 401) {
      errorMessage = 'Unauthorized. Please login again.';
    } else if (error.status === 403) {
      errorMessage = 'You do not have permission.';
    } else if (error.status === 0) {
      errorMessage = 'Network error. Please check your connection.';
    }
    console.error('Auth Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}