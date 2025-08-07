import { CanActivateFn } from '@angular/router';
import { ActivatedRouteSnapshot,RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../auth.service';
import { Inject, inject } from '@angular/core';
import { Router } from '@angular/router';

export const authGuard: CanActivateFn = (
  route:ActivatedRouteSnapshot, state:RouterStateSnapshot
) => {
  if (inject(AuthService).isLoggedIn){
    return true;
  }else {
    Inject(Router).navigate(['/login']); // Use inject(Router) to get the Router service
    return false;
  }
  


  
};

