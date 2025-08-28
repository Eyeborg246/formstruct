import { inject, Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const token = localStorage.getItem('access_token');
  if (token) {
    const auth = JSON.parse(token);
    if (!auth.expires || new Date(auth.expires) > new Date()) {
      return true;      
    }
    localStorage.removeItem('access_token');
  }
  router.navigate(['/login']);
  return false;
}
