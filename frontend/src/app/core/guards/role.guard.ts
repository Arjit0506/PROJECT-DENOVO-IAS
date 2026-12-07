import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/access-denied'], {
      queryParams: { required: 'ADMIN', reason: 'unauthenticated' },
    });
  }
  if (!auth.isAdmin()) {
    return router.createUrlTree(['/access-denied'], {
      queryParams: { required: 'ADMIN' },
    });
  }
  return true;
};

export const studentGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/access-denied'], {
      queryParams: { required: 'STUDENT', reason: 'unauthenticated' },
    });
  }
  if (!auth.isStudent()) {
    return router.createUrlTree(['/access-denied'], {
      queryParams: { required: 'STUDENT' },
    });
  }
  return true;
};
