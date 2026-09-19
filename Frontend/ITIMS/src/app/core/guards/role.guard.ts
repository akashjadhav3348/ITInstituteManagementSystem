// src/app/core/guards/role.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const user = this.authService.getCurrentUser();
    console.log('RoleGuard - Current User:', user);
    
    if (!user) {
      console.log('RoleGuard - No user found, redirecting to login');
      this.router.navigate(['/login']);
      return false;
    }

    const userRoles = user.roles || [];
    console.log('RoleGuard - User Roles:', userRoles);
    
    const allowedRoles = route.data['roles'] as string[];
    console.log('RoleGuard - Allowed Roles:', allowedRoles);

    if (!allowedRoles || allowedRoles.length === 0) {
      console.log('RoleGuard - No roles required, access granted');
      return true;
    }

    const hasRole = userRoles.some(role => 
      allowedRoles.some(allowedRole => 
        role.toLowerCase() === allowedRole.toLowerCase()
      )
    );
    
    console.log('RoleGuard - Has required role:', hasRole);

    if (!hasRole) {
      console.log('RoleGuard - Access denied, redirecting to login');
      this.router.navigate(['/login']);
      return false;
    }

    return true;
  }
}