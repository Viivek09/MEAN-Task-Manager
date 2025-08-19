import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Task } from '../models/task';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {
  api = environment.apiBase + '/tasks';
  constructor(private http: HttpClient) {}

  list(status?: string): Observable<Task[]> {
    const url = status ? this.api + '?status=' + status : this.api;
    return this.http.get<Task[]>(url);
  }

  create(task: Partial<Task>): Observable<Task> {
    return this.http.post<Task>(this.api, task);
  }

  update(id: string, task: Partial<Task>): Observable<Task> {
    return this.http.put<Task>(`${this.api}/${id}`, task);
  }

  remove(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}
