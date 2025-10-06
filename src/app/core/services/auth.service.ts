import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { User, AuthState } from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private authState$ = new BehaviorSubject<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  });

  public readonly state$ = this.authState$.asObservable();

  constructor(private http: HttpClient) {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('user');

    if (token && userStr) {
      const user = JSON.parse(userStr);
      this.authState$.next({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
        error: null
      });
    }
  }

  login(email: string, password: string): Observable<User> {
    this.setLoading(true);

    return this.http.get<User[]>(`${environment.apiBaseUrl}/api/Users`).pipe(
      map(users => {
        const user = users.find(u => u.email === email);
        if (!user) {
          throw new Error('Invalid email or password');
        }
        return user;
      }),
      tap(user => {
        const token = btoa(`${email}:${Date.now()}`);
        localStorage.setItem('auth_token', token);
        localStorage.setItem('user', JSON.stringify(user));

        this.authState$.next({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });
      }),
      catchError(error => {
        this.setError(error.message || 'Login failed');
        return throwError(() => error);
      })
    );
  }

  register(user: User): Observable<User> {
    this.setLoading(true);

    return this.http.post<User>(`${environment.apiBaseUrl}/api/Users`, user).pipe(
      tap(newUser => {
        const token = btoa(`${user.email}:${Date.now()}`);
        localStorage.setItem('auth_token', token);
        localStorage.setItem('user', JSON.stringify(newUser));

        this.authState$.next({
          user: newUser,
          token,
          isAuthenticated: true,
          isLoading: false,
          error: null
        });
      }),
      catchError(error => {
        this.setError(error.message || 'Registration failed');
        return throwError(() => error);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');

    this.authState$.next({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    });
  }

  getToken(): string | null {
    return this.authState$.value.token;
  }

  isAuthenticated(): boolean {
    return this.authState$.value.isAuthenticated;
  }

  private setLoading(isLoading: boolean): void {
    this.authState$.next({
      ...this.authState$.value,
      isLoading
    });
  }

  private setError(error: string): void {
    this.authState$.next({
      ...this.authState$.value,
      isLoading: false,
      error
    });
  }
}
