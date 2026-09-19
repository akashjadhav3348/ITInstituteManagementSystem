import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class PermissionGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const requiredPermissions = route.data['permissions'] as Array<string>;
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    // This would check permissions from JWT or API
    // For now, we'll use role-based check
    const user = this.authService.getCurrentUser();
    if (user?.roles?.includes('Admin')) {
      return true;
    }

    this.router.navigate(['/unauthorized']);
    return false;
  }
}