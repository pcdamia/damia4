import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { firebaseConfig } from '../../environments/firebase.config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): Observable<boolean> | Promise<boolean> | boolean {
    return new Promise((resolve) => {
      // Initialize Firebase if not already initialized
      if (getApps().length === 0) {
        initializeApp(firebaseConfig);
      }
      
      const auth = getAuth();
      
      onAuthStateChanged(auth, (user: User | null) => {
        if (user) {
          // User is authenticated, allow access
          resolve(true);
        } else {
          // User is not authenticated, redirect to home page
          // Don't redirect to /damtech/admin as that would create a loop
          this.router.navigate(['/']);
          resolve(false);
        }
      });
    });
  }
}
