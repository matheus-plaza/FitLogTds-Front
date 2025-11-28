import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WorkoutSession } from '../models/session.model';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  getAll(): Observable<WorkoutSession[]> {
    return this.http.get<WorkoutSession[]>(`${this.apiUrl}/sessions`);
  }

  getById(id: number): Observable<WorkoutSession> {
    return this.http.get<WorkoutSession>(`${this.apiUrl}/sessions/${id}`);
  }

  create(session: Partial<WorkoutSession>): Observable<WorkoutSession> {
    return this.http.post<WorkoutSession>(`${this.apiUrl}/sessions`, session);
  }

  update(id: number, session: Partial<WorkoutSession>): Observable<WorkoutSession> {
    return this.http.put<WorkoutSession>(`${this.apiUrl}/sessions/${id}`, session);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/sessions/${id}`);
  }
}

