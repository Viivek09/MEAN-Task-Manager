import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  api = environment.apiBase + '/auth';
  constructor(private http: HttpClient, private router: Router) {}

  signup(data: { name: string; email: string; password: string }): Observable<any> {
    return this.http.post(this.api + '/register', data).pipe(
      tap((res: any) => this.setSession(res))
    );
  }

  login(data: { email: string; password: string }): Observable<any> {
    return this.http.post(this.api + '/login', data).pipe(
      tap((res: any) => this.setSession(res))
    );
  }

  me(): Observable<any> {
    return this.http.get(this.api + '/me');
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put(this.api + '/me', data);
  }

  setSession(res: any) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('user', JSON.stringify(res.user));
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  get token(): string | null {
    return localStorage.getItem('token');
  }

  get isLoggedIn(): boolean {
    return !!this.token;
  }
}
